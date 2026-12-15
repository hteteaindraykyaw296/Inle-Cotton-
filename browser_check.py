"""Run against Vite preview with Python Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os
import shutil
from urllib.parse import urlparse
import csv

base = os.getenv('PREVIEW_URL', 'http://localhost:4173').rstrip('/')
prefix = urlparse(base).path
with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv('CHROME_BIN') or shutil.which('chromium'))
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_default_timeout(15000)

    def visit(route):
        response = page.goto(base + route.rstrip('/') + '/')
        assert response.ok, response.url
        page.wait_for_selector('h1')
        assert 'Page unavailable' not in page.title()
        assert page.locator('header img').evaluate('e=>e.naturalWidth') == 480

    visit('/')
    links = set(page.locator('header a').evaluate_all('els=>els.map(e=>e.pathname)'))
    assert len(links) == 22
    titles = set()
    for path in sorted(links):
        assert path.startswith(prefix + '/'), path
        visit(path[len(prefix):])
        page.reload()
        page.wait_for_selector('h1')
        titles.add(page.title())
        assert page.locator('header a[aria-current]').count()==1
        for href in page.locator('a').evaluate_all('els=>els.map(e=>e.getAttribute("href"))'):
            if href.startswith('/') and not href.startswith((prefix+'/assets/', prefix+'/documentary/', prefix+'/Cotton-Nexus-Research-Brief.pdf')):
                assert urlparse(href).path in links, href
    assert len(titles) == 22
    for alias in ('water','thermal','chemicals','cost'):
        visit('/'+alias)
        page.reload()
        page.wait_for_selector('.schematic')
    visit('/findings')
    initial=page.evaluate('localStorage.cotton2')
    for button in page.locator('.choices button').all():
        button.click()
        assert page.locator('.trial .delta').count()==10
        slider=page.locator('.trial input').first
        previous=page.inner_text('.trial .result')
        slider.press('ArrowRight')
        assert previous!=page.inner_text('.trial .result')
        page.locator('.trial button').click()
        assert previous==page.inner_text('.trial .result')
    page.get_by_role('button',name='Dosing basis',exact=True).click()
    assert '30 → 30' in page.locator('.delta').nth(5).inner_text()
    page.locator('.trial select').select_option(index=1)
    assert '30 → 20' in page.locator('.delta').nth(5).inner_text()
    assert initial==page.evaluate('localStorage.cotton2')
    for width in [320,375,390,768,1024,1366,1440,1920]:
        page.set_viewport_size({'width':width,'height':850})
        visit('/')
        page.evaluate('document.fonts.ready')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), width
        assert page.evaluate('Array.from(document.images).every(i => i.naturalWidth > 0)')
        if width < 1121:
            page.click('#menu')
        for item in page.locator('nav summary').all():
            item.click()
            assert page.locator('nav details[open]').count()==1
            for a in page.locator('nav details[open] a').all():
                assert a.is_visible()
        page.click('nav a[href$="/references/"]')
        assert urlparse(page.url).path==prefix+'/references/'
    visit('/')
    page.locator('.pilot input').fill('10')
    assert page.locator('#examples strong').first.inner_text() == '10'
    for path in ['/','/process-engineering']:
        visit(path)
        for button in page.locator('.flow button').all():
            button.click()
            assert button.get_attribute('aria-pressed')=='true'
            assert page.locator('#unit a').get_attribute('href') in links
    print('Routes, menu groups, context links, slider and process units passed')
    for route, field, val, count in [('water','ratio','18',4),('energy','initial','20',2),('dye','dose','5',3),('economics','cotton','1550',5)]:
        visit('/simulation/'+route)
        assert page.locator('.plots svg').count()==count
        old = page.inner_text('.schematic')
        plots = page.inner_text('#plots')
        page.fill('[name='+field+']',val)
        assert page.inner_text('.schematic') != old
        assert page.inner_text('#plots') != plots
        page.locator('.editPlot').first.click()
        assert page.evaluate('document.activeElement.tagName')=='INPUT'
    visit('/simulation')
    level=page.locator('#live-bath [data-level]').get_attribute('style')
    page.fill('[name=mass]','0')
    assert page.is_disabled('#save')
    page.fill('[name=mass]','2')
    assert level!=page.locator('#live-bath [data-level]').get_attribute('style')
    assert '2 kg' in page.locator('#plant .flow button').first.inner_text()
    page.locator('#plant .flow button').nth(2).click()
    assert page.locator('#plant #unit a').get_attribute('href').endswith('/simulation/energy/')
    assert page.is_disabled('[name=evap]')
    page.select_option('[name=boundary]','Specified')
    page.fill('[name=evap]','1')
    page.fill('[name=retained]','2')
    page.fill('[name=reuse]','10')
    assert '24' in page.inner_text('#output')
    for item in page.locator('aside details summary').all()[1:]:
        item.click()
    page.select_option('[name=source]','Custom fuel')
    page.select_option('[name=mode]','% OWF')
    page.fill('[name=yieldPct]','80')
    page.click('main>details summary')
    page.select_option('#currency','USD')
    page.fill('#rate','2000')
    assert 'USD/kg' in page.inner_text('#output')
    page.click('#save')
    for k in ['csv','report']:
        with page.expect_download() as saved:
            page.click('#'+k)
        data=Path(saved.value.path()).read_text()
        assert 'B vs A' in data and 'Saleable' in data
        if k=='csv':
            assert all(len(row)==4 for row in csv.reader(data.splitlines()))
    visit('/analysis')
    assert page.locator('.plots svg').count()==14
    assert page.locator('#plots td').count()==36
    old=page.inner_text('#plots')
    page.fill('[name=ratio]','12')
    assert old!=page.inner_text('#plots')
    page.click('#save')
    page.reload()
    assert page.input_value('[name=ratio]')=='12'
    page.select_option('#side','A')
    assert page.input_value('[name=mass]')=='2'
    visit('/simulation')
    page.click('#reset')
    assert page.input_value('[name=mass]')=='1'
    page.select_option('#side','C')
    assert page.input_value('[name=mode]')=='% OWF'
    page.fill('[name=ratio]','11')
    page.reload()
    page.select_option('#side','C')
    assert page.input_value('[name=ratio]')=='11'
    page.select_option('#destination','B')
    page.click('#duplicate')
    assert page.input_value('#side')=='B'
    assert page.input_value('[name=ratio]')=='11'
    page.click('#undo')
    assert page.input_value('[name=ratio]')=='10'
    page.fill('[name=ratio]','')
    assert page.is_disabled('#csv')
    page.click('#undo')
    assert page.input_value('[name=ratio]')=='10'
    before=page.evaluate('localStorage.cotton2')
    visit('/simulation/guided')
    page.locator('[data-step="1"]').first.press('Enter')
    page.fill('#experiment input','10')
    assert '33.3%' in page.inner_text('#experiment')
    for step in range(2,5):
        page.get_by_role('button',name='Next').click()
    assert 'industrial adoption' in page.inner_text('main')
    page.get_by_role('button',name='Restart').click()
    assert page.evaluate('localStorage.cotton2')==before
    visit('/trade-offs')
    page.select_option('#experiment select','3% OWF')
    assert 'C · Fixed OWF' in page.inner_text('#experiment')
    page.select_option('#temperature select','85')
    assert '1.4950 kWh' in page.inner_text('.marked')
    visit('/evidence')
    page.fill('#query','liquor ratio')
    assert page.locator('#records tbody tr').count()==1
    with page.expect_download() as saved:
        page.click('#exportRegister')
    assert len(list(csv.reader(Path(saved.value.path()).read_text().splitlines())))==2
    visit('/references')
    assert page.locator('[data-film]').count()==3
    assert page.locator('a[href*="commons.wikimedia.org"]').count()
    with page.expect_download() as saved:
        page.locator('main a[download][href$=".pdf"]').first.click()
    assert Path(saved.value.path()).read_bytes().startswith(b'%PDF-')
    visit('/overview')
    assert page.locator('main img').first.evaluate('img=>img.naturalWidth>0')
    assert page.locator('.tour section').count() == 6
    for width in (320, 768, 1440):
        page.set_viewport_size({'width':width, 'height':850})
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    for index in range(6):
        page.locator('.index-links a').nth(index).click()
        assert page.url.endswith('#chapter-' + str(index + 1))
        page.locator('.turn a:last-child').nth(index).click()
        assert page.url.endswith('#chapter-' + str((index + 1) % 6 + 1))
    page.locator('#operations button').nth(2).click()
    assert '/simulation/energy/' in page.locator('#unit a').get_attribute('href')
    page.locator('.tour summary').nth(1).click()
    assert page.locator('.tour .katex').first.is_visible()
    saved_scenarios = page.evaluate('JSON.stringify(localStorage)')
    page.locator('#sample-bath input').fill('12')
    assert '12 L/kg' in page.locator('#sample-bath output').inner_text()
    page.locator('#sample-bath select').select_option(index=1)
    assert 'Fixed OWF' in page.locator('#sample-bath').inner_text()
    assert saved_scenarios == page.evaluate('JSON.stringify(localStorage)')
    page.get_by_text('Market analysis →', exact=True).click()
    page.wait_for_selector('#market')
    page.locator('header').get_by_text('Back to Overview', exact=True).click()
    page.wait_for_selector('.tour')
    print('Overview navigation, process links, equations and isolated demo passed')
    print('Independent C, duplication, undo, reset, autosave, guided isolation, trade-offs, evidence and PDF passed')
    assert not errors, errors
    print('Model inputs, live diagrams, graphs, storage, comparison and exports passed')
    browser.close()
