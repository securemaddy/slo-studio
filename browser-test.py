"""Optional browser test. Run after building index.html."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect
with sync_playwright() as pw:
    browser = pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}))
    for width in [1366, 390]:
        page = browser.new_page(viewport={'width':width,'height':900})
        errors = []
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(Path('index.html').resolve().as_uri())
        def click(action):
            root = page.locator('dialog[open]') if page.locator('dialog[open]').count() else page
            locator=root.locator(f'[data-action="{action}"]').first
            if not locator.is_visible() and page.locator('.learningMenu').is_visible():
                page.locator('.learningMenu summary').click()
            locator.click(timeout=5000)
        def fits():
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
        fits()
        assert page.locator('#home').is_visible()
        assert not page.locator('#studio').is_visible()
        assert page.locator('.intent').count() == 3
        click('homeLearn')
        assert page.locator('#pizza').is_visible()
        click('pizzaClose')
        click('homeExamples')
        assert page.locator('#dialog .case').count() == 6
        click('case-2')
        assert page.locator('#studio').is_visible()
        click('step-Incident')
        assert page.locator('[data-field="minutes"]').is_visible()
        click('home')
        assert 'Continue practice' in page.locator('#home').inner_text()
        click('homeReturn')
        click('home')
        click('homeDesign')
        click('close')
        assert page.locator('#home').is_visible()
        click('homeLab')
        assert page.locator('#projection').is_visible()
        click('returnDraft')
        click('home')
        click('resumeWork')
        assert '75%' in page.locator('#right').inner_text()
        assert page.locator('#designPath .designSteps button').count() == 8
        click('step-Measurement')
        assert page.locator('[data-field="good"]').is_visible()
        click('step-Target')
        fits()
        click('learn')
        page.wait_for_function("document.getElementById('sliceArt').naturalWidth === 1122")
        assert '97%' in page.locator('#pizzaResult').inner_text()
        click('pizzaZoom')
        assert page.locator('#pizza .poster').get_attribute('aria-pressed') == 'true'
        click('pizzaZoom')
        click('late5')
        assert 'No credit is due' in page.locator('#pizzaResult').inner_text()
        click('late6')
        assert 'Credit due' in page.locator('#pizzaResult').inner_text()
        click('pizzaReset')
        assert page.locator('#lateCount').input_value() == '3'
        click('pizzaCheckout')
        assert '75%' in page.locator('#right').inner_text()
        click('step-Incident')
        click('tail')
        assert '99.89%' in page.locator('#projection').inner_text()
        assert '-10%' in page.locator('#right').inner_text()
        fits()
        click('returnDraft')
        click('page0')
        click('tabMeasurement')
        page.locator('[data-field="mode"]').select_option(label='Continuous time')
        page.locator('[data-field="good"]').fill('Service reachable')
        page.locator('[data-field="mode"]').select_option(label='Events')
        assert 'Successful responses' in page.locator('[data-field="good"]').input_value()
        click('tabAlerts')
        click('backtest')
        click('sampleTest')
        assert 'Minute 4489' in page.locator('#result').inner_text()
        click('close')
        click('page2')
        fits()
        click('export')
        with page.expect_download() as d:
            click('json')
        assert d.value.suggested_filename == 'slo-studio-v2.6.json'
        click('close')
        click('files')
        with page.expect_file_chooser() as c:
            click('import')
        c.value.set_files(d.value.path())
        page.locator('#dialog').wait_for(state='hidden')
        click('tabSLA')
        assert 'Comparison paused' in page.locator('#contractResult').inner_text()
        click('page1')
        page.locator('[data-field="rps"]').fill("0.00001")
        assert 'Insufficient data' in page.locator('#projection').inner_text()
        assert 'Baseline budget' in page.locator('#right').inner_text()
        click('page0')
        click('tabMeasurement')
        page.locator('[data-field="kind"]').select_option(label='Correctness')
        assert page.locator('[data-field="source"]').input_value() == ''
        page.locator('[data-field="kind"]').select_option(label='Availability')
        assert 'Edge request' in page.locator('[data-field="source"]').input_value()
        click('blank')
        def fill(key,value):
            page.locator(f'[data-field="{key}"]').fill(value)
        for k,v in {'service':'Search API','team':'Discovery','journey':'Find products','impact':'Lost sales','deps':'Search index'}.items():
            fill(k,v)
        click('create')
        fill('name','Search success')
        page.locator('[data-field="kind"]').select_option(label='Latency')
        assert page.locator('[data-field="name"]').input_value()=='Search success'
        for k,v in {'good':'Successful calls in 200 ms','total':'All successful calls','source':'Edge logs','proof':'Time to completion in 200 ms','exclude':'Exclude probes','gaps':'Alert on missing logs'}.items():
            fill(k,v)
        click('tabTarget')
        for k in ['volume','used','history','target']:
            assert page.locator(f'[data-field="{k}"]').input_value()==''
        page.locator('[data-field=evidenceMode]').select_option(label='Observed')
        for k,v in {'target':'99','volume':'1000000','used':'100','asOf':'2020-01-01','reference':'Query A','owners':'Discovery','rationale':'Product search speed'}.items():
            fill(k,v)
        assert 'Historical analysis' in page.locator('#datePanel').inner_text()
        page.locator('[data-field=coverage]').select_option(label='Complete')
        click('confirmCounts')
        click('approve')
        assert 'Self-reviewed draft' in page.locator('#signoff').inner_text()
        click('tabPolicy')
        assert 'Simulated policy outcome' in page.locator('#decision').inner_text()
        click('tabMeasurement')
        fill('good','Successful calls in 150 ms')
        click('tabTarget')
        assert page.locator('[data-field="used"]').input_value()==''
        assert 'Draft' in page.locator('#signoff').inner_text()
        fits()
        def dialog_fits():
            assert page.locator('#dialog').evaluate('(d) => d.scrollWidth <= d.clientWidth + 1')
        click('myths')
        assert page.locator('#dialog .myth').count() == 6
        dialog_fits()
        click('quiz')
        for i,k in enumerate([2,1,3,0,1]):
            click(f'answer-{i}-{k}')
            assert page.locator('#dialog .answer').count() == 4
            dialog_fits()
            click('quiz')
        assert '5 / 5' in page.locator('#content').inner_text()
        click('reviewQ-2')
        click('quiz')
        click('examples')
        dialog_fits()
        assert page.locator('#dialog .case').count() == 6
        for i in range(6):
            click(f'case-{i}')
            fits()
            click('math')
            assert 'Budget consumed' in page.locator('#content').inner_text()
            dialog_fits()
            click('close')
            click('page1')
            if i == 4:
                assert 'Insufficient data' in page.locator('#projection').inner_text()
            else:
                click('mathLab')
                assert 'Projected bad' in page.locator('#content').inner_text()
                dialog_fits()
                click('close')
                if i == 2:
                    fill('minutes','15')
                    assert 'Breached' in page.locator('#projection').inner_text()
            if i < 5:
                click('examples')
        click('returnDraft')
        assert 'Search API' in page.locator('#intro').inner_text()
        assert page.locator('[data-field="used"]').input_value()==''
        fits()
        assert not errors,errors
        print(f'PASS regression browser journey {width}px',flush=True)
        page.close()
    for width in [1366,390,320]:
        page=browser.new_page(viewport={'width':width,'height':900})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(Path('index.html').resolve().as_uri())
        assert page.locator('#home .httpExplore').is_visible()
        page.locator('#pages [data-action="page2"]').click()
        assert page.locator('#pages').evaluate('(n)=>n.scrollWidth<=n.clientWidth+1 && [...n.children].every(c=>c.scrollWidth<=c.clientWidth+1)')
        with page.expect_popup() as opened:
            page.locator('#pages [data-action="page2"] + a.explorerNav').click()
        assert page.locator('#pages [data-action="page2"].on').is_visible()
        lab=opened.value
        lab.on('pageerror',lambda e:errors.append(str(e)))
        lab.wait_for_selector('.entry')
        assert lab.locator('.entry').count()==64
        def fit_lab():
            assert lab.evaluate('document.documentElement.scrollWidth <= window.innerWidth'),lab.url
        fit_lab()
        lab.locator('[data-family="4"]').click()
        assert lab.locator('.entry.c5').count()==0
        lab.locator('#q').fill('rate limit')
        lab.locator('.entry[href="#429"]').click()
        lab.wait_for_selector('#detail h1')
        assert 'Too Many Requests' in lab.locator('#detail h1').inner_text()
        fit_lab()
        lab.locator('#detail a[href="#codes"]').click()
        lab.locator('#clear').click()
        lab.locator('#rate').select_option('excluded')
        assert lab.locator('#eligible').inner_text()=='999,100'
        lab.locator('#initial').click()
        assert lab.locator('#bad').inner_text()=='1,200'
        lab.locator('#miss').select_option('good')
        assert lab.locator('#eligible').inner_text()=='1,000,000'
        assert lab.locator('#remaining').inner_text()=='-20.00%'
        lab.locator('#wrong').uncheck()
        assert 'misses 100' in lab.locator('#blind').inner_text()
        lab.locator('#retryCount').press('End')
        lab.locator('#depth').press('End')
        assert lab.locator('#last').inner_text()=='3,125'
        fit_lab()
        lab.locator('#retryReset').click()
        assert lab.locator('#last').inner_text()=='27'
        lab.locator('.jump a[href="#no-response"]').click()
        expect(lab.locator('#no-response h2')).to_be_in_viewport()
        lab.locator('#q').fill('507')
        lab.locator('#q').press('Enter')
        expect(lab.locator('#detail')).to_contain_text('separate user action')
        lab.locator('#detail a[href="#codes"]').click()
        lab.locator('#q').fill('504')
        lab.locator('#q').press('Enter')
        lab.wait_for_selector('#result')
        fit_lab()
        assert '504' in lab.locator('#result').inner_text()
        expect(lab.locator('#timeout-types')).to_contain_text('Connection timeout')
        lab.locator('#success').click()
        assert '200 OK' in lab.locator('#result').inner_text()
        lab.locator('#errors').press('End')
        assert '-100%' in lab.locator('#left').inner_text()
        lab.locator('#quiz button').nth(1).click()
        assert 'Correct' in lab.locator('#answer').inner_text()
        lab.locator('.brand').click()
        lab.wait_for_selector('.entry')
        lab.locator('header nav a[href="../index.html"]').click()
        lab.wait_for_selector('#home .httpExplore')
        assert not errors,errors
        lab.close()
        page.close()
        print('PASS HTTP Explorer', width, flush=True)
    browser.close()

