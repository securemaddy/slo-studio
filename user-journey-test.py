"""First-time user and practitioner acceptance tests. Synthetic inputs only."""
from pathlib import Path
import json
import os
import re
import traceback
from playwright.sync_api import sync_playwright, expect

OUTPUT=Path("validation-screens")
OUTPUT.mkdir(exist_ok=True)
URL=Path("index.html").resolve().as_uri()
failures=[]

def action(page,key):
    locator=page.locator(f'[data-action="{key}"]:visible').first
    if locator.count()==0 and page.locator('.learningMenu').is_visible():
        page.locator('.learningMenu summary').click()
    locator.click(timeout=5000)

def fill(page,key,value):
    page.locator(f'[data-field="{key}"]:visible').fill(str(value))

def select(page,key,value):
    page.locator(f'[data-field="{key}"]:visible').select_option(label=value)

def screenshot(page,name):
    page.screenshot(path=str(OUTPUT/(name+'.png')),full_page=True)

def fit(page,where):
    dims=page.evaluate("({width:innerWidth,doc:document.documentElement.scrollWidth})")
    assert dims['doc']<=dims['width']+1,f"{where}: page scrolls horizontally {dims}"
    for dialog in page.locator('dialog[open]').all():
        assert dialog.evaluate("(d)=>d.scrollWidth<=d.clientWidth+1"),f"{where}: dialog scrolls horizontally"

def learner(page,width):
    suffix=str(width)
    expect(page.get_by_role("heading",name="What would you like to do?")).to_be_visible()
    assert page.locator('.intent').count()==3
    fit(page,'home')
    screenshot(page,'home-'+suffix)
    page.get_by_role("button",name="Learn with pizza",exact=True).click()
    expect(page.locator('#pizzaResult')).to_contain_text('97%')
    action(page,'late2')
    expect(page.locator('#pizzaResult')).to_contain_text('Exactly at limit')
    action(page,'late3')
    expect(page.locator('#pizzaResult')).to_contain_text('No credit')
    action(page,'late6')
    expect(page.locator('#pizzaResult')).to_contain_text('Credit due')
    fit(page,'pizza')
    screenshot(page,'pizza-'+suffix)
    action(page,'pizzaCheckout')
    expect(page.locator('#right')).to_contain_text('75%')
    expect(page.locator('#designPath [aria-current=step]')).to_contain_text('SLO & budget')
    action(page,'returnDraft')
    action(page,'home')
    page.get_by_role("button",name="Browse service examples",exact=True).click()
    assert page.locator('#dialog .case').count()==6
    fit(page,'examples')
    action(page,'case-0')
    expect(page.locator('#right')).to_contain_text('75%')
    screenshot(page,'designer-'+suffix)
    action(page,'math')
    expect(page.locator('#content')).to_contain_text('99.975%')
    expect(page.locator('#content')).to_contain_text('Budget consumed')
    fit(page,'worked calculation')
    action(page,'close')
    action(page,'step-Incident')
    action(page,'tail')
    expect(page.locator('#right')).to_contain_text('-10%')
    fill(page,'detect',1)
    fill(page,'mitigate',7)
    expect(page.locator('#right')).to_contain_text('5%')
    fit(page,'incident')
    screenshot(page,'incident-'+suffix)
    action(page,'returnDraft')
    action(page,'home')
    page.get_by_role("button",name="Take the quiz",exact=True).click()
    for i,answer in enumerate([2,1,3,0,1]):
        action(page,f'answer-{i}-{answer}')
        assert page.locator('#dialog .answer').count()==4
        fit(page,'quiz answer')
        action(page,'quiz')
    expect(page.locator('#content')).to_contain_text('5 / 5')
    screenshot(page,'quiz-'+suffix)
    action(page,'close')

def practitioner(page,width):
    suffix=str(width)
    page.get_by_role("button",name="Design a service",exact=True).click()
    expect(page.locator('#dialog')).to_be_visible()
    screenshot(page,'new-service-'+suffix)
    for k,v in {'service':'Inventory API','team':'Commerce','journey':'Check stock on the product page','deps':'Inventory datastore; read-through cache','impact':'Shoppers cannot establish stock availability'}.items():
        fill(page,k,v)
    action(page,'create')
    expect(page.locator('#intro')).to_contain_text('Inventory API')
    expect(page.locator('#designPath [aria-current="step"]')).to_contain_text('Define SLI')
    for k,v in {'name':'Stock availability','good':'Successful valid stock lookups, including valid out-of-stock responses','total':'All valid stock lookups including timeouts and overload rejections','source':'Edge request log joined with response status','proof':'Count successful responses at the edge by request ID','exclude':'Exclude test and malformed requests; count each attempt once','gaps':'Check independent request counts and flag missing telemetry as unknown'}.items():
        fill(page,k,v)
    fit(page,'measurement')
    action(page,'step-Target')
    expect(page.locator('[data-field="target"]:visible')).to_have_value('')
    for k,v in {'target':'99.9','volume':'1000000','used':'250','history':'99.94, 99.91, 99.97','asOf':'2026-12-29','rationale':'Protect successful stock lookups during peaks; review monthly'}.items():
        fill(page,k,v)
    expect(page.locator('#right')).to_contain_text('99.975%')
    expect(page.locator('#right')).to_contain_text('75%')
    fit(page,'target')
    action(page,'step-SLA')
    fill(page,'sla','99.8')
    fill(page,'contract','Same 30-day rolling UTC window; identical service scope, exclusions and edge events')
    select(page,'alignment','Same scope and window')
    fill(page,'terms','Illustrative service-credit review by service owner')
    expect(page.locator('#contractResult')).to_contain_text('Meets')
    action(page,'step-Alerts')
    action(page,'backtest')
    action(page,'sampleTest')
    expect(page.locator('#result')).to_contain_text('Minute 4489')
    action(page,'close')
    action(page,'step-Policy')
    expect(page.locator('#decision')).to_contain_text('Simulated policy outcome')
    action(page,'step-Incident')
    action(page,'demo')
    fit(page,'lab')
    action(page,'step-Review')
    expect(page.locator('#workspace')).to_contain_text('Stock availability')
    fit(page,'review')
    screenshot(page,'review-'+suffix)
    action(page,'export')
    with page.expect_download() as d:
        action(page,'json')
    data=json.loads(Path(d.value.path()).read_text(encoding='utf-8'))
    assert data['service']=='Inventory API'
    assert data['items'][0]['target']=='99.9'
    assert data['items'][0]['used']=='250'
    action(page,'close')
    action(page,'home')
    action(page,'homeLab')
    action(page,'returnDraft')
    expect(page.locator('#intro')).to_contain_text('Inventory API')
    action(page,'home')
    expect(page.locator('#home')).to_contain_text('Resume my design')
    page.reload()
    expect(page.locator('#home')).to_contain_text('Inventory API')
    action(page,'resumeWork')
    action(page,'step-Target')
    expect(page.locator('[data-field="used"]:visible')).to_have_value('250')
    fit(page,'resume')
    action(page,'home')
    action(page,'homeDesign')
    fill(page,'service','Replacement API')
    action(page,'create')
    expect(page.locator('#dialog')).to_have_accessible_name('Replace existing draft?')
    fit(page,'replace confirmation')
    with page.expect_download() as backup:
        action(page,'backupDraft')
    assert json.loads(Path(backup.value.path()).read_text())['service']=='Inventory API'
    action(page,'backToService')
    expect(page.locator('[data-field=service]')).to_have_value('Replacement API')
    action(page,'close')
    expect(page.locator('#home')).to_contain_text('Inventory API')
    action(page,'homeDesign')
    fill(page,'service','Replacement API')
    action(page,'create')
    action(page,'replaceService')
    expect(page.locator('#intro')).to_contain_text('Replacement API')
    action(page,'step-Target')
    expect(page.locator('.dataGuide')).to_contain_text('Illustrative')
    expect(page.locator('[data-field=volume]')).to_have_value('')
    fit(page,'replacement')

def guided(page,width):
    action(page,'homeAssistant')
    expect(page.locator('#dialog')).to_contain_text('Describe your API')
    action(page,'wizard-next')
    expect(page.locator('#wizardError')).to_contain_text('Enter the service name')
    for k,v in {'service':'Orders API','journey':'Submit an order','team':'Commerce'}.items(): fill(page,k,v)
    fit(page,'guide service')
    action(page,'wizard-next')
    for k,v in {'eligible':'All valid submissions including timeouts','success':'return a durable acknowledgement','failures':'Timeouts, errors and overload'}.items(): fill(page,k,v)
    action(page,'wizard-next')
    select(page,'measurement','Application or gateway logs')
    for k,v in {'location':'Ingress','verification':'Match to order records','exclude':'Exclude test traffic','gaps':'Compare independent counts'}.items(): fill(page,k,v)
    action(page,'wizard-next')
    action(page,'wizard-data-Illustrative')
    action(page,'wizard-example')
    fill(page,'target','99.9')
    fit(page,'guide evidence')
    action(page,'wizard-next')
    expect(page.locator('#dialog')).to_contain_text('At limit')
    fit(page,'guide preview')
    screenshot(page,'guided-preview-'+str(width))
    action(page,'wizard-open')
    expect(page.locator('#intro')).to_contain_text('Orders API')
    expect(page.locator('#right')).to_contain_text('At limit')
    select(page,'evidenceMode','Observed')
    fill(page,'volume','100000')
    fill(page,'used','100')
    fill(page,'asOf','2020-01-01')
    fill(page,'reference','Ingress query')
    select(page,'coverage','Incomplete')
    expect(page.locator('#right')).to_contain_text('Unknown data')
    select(page,'coverage','Complete')
    expect(page.locator('#right')).to_contain_text('At limit')
    action(page,'confirmCounts')
    expect(page.locator('#verification')).to_contain_text('Self-confirmed')
    fit(page,'guide observed evidence')

with sync_playwright() as p:
    browser=p.chromium.launch(**({'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}))
    for width in [1366,390,320]:
        for name,journey in [('learner',learner),('practitioner',practitioner),('guided',guided)]:
            ctx=browser.new_context(viewport={'width':width,'height':900},accept_downloads=True)
            page=ctx.new_page()
            errors=[]
            page.on('pageerror',lambda err:errors.append(str(err)))
            try:
                page.goto(URL)
                journey(page,width)
                assert not errors,errors
                print(f'PASS {name} {width}px',flush=True)
            except Exception as exc:
                print(f'FAIL {name} {width}px: {exc}',flush=True)
                traceback.print_exc()
                screenshot(page,f'failure-{name}-{width}')
                failures.append(f'{name} {width}px')
            finally:
                ctx.close()
    live=browser.new_page(viewport={'width':1366,'height':900})
    try:
        response=live.goto('https://securemaddy.github.io/slo-studio/',wait_until='domcontentloaded',timeout=20000)
        print(f'LIVE HTTP {response.status if response else "unknown"}; title={live.title()}',flush=True)
        expect(live.get_by_role('heading',name='What would you like to do?')).to_be_visible(timeout=10000)
        fit(live,'deployed home')
        screenshot(live,'deployed-home')
        print('PASS deployed Home smoke check',flush=True)
        nav_link=live.locator('#pages [data-action="page2"] + a.explorerNav')
        if nav_link.count():
            expect(nav_link).to_be_visible()
            with live.expect_popup() as popup:
                nav_link.click()
            explorer=popup.value
            expect(explorer.locator('.entry')).to_have_count(64)
            explorer.close()
            print('LIVE HTTP Explorer navigation verified',flush=True)
        if live.locator('#home .httpExplore').count():
            for path,selector in [('http/', '.entry'),('http/504.html','#result')]:
                response=live.goto('https://securemaddy.github.io/slo-studio/'+path,timeout=20000)
                assert response.status==200
                live.wait_for_selector(selector,timeout=8000)
                if path=='http/':
                    assert live.locator('.entry').count()==64
                    if live.locator('#retryCount').count():
                        expect(live.locator('#last')).to_have_text('27')
                        live.locator('#miss').select_option('good')
                        expect(live.locator('#remaining')).to_have_text('-20.00%')
                        print('LIVE HTTP Explorer v1.1 labs verified',flush=True)
                else:
                    if live.locator('#timeout-types').count():
                        print('LIVE 504 timer guide verified',flush=True)
                    live.locator('#success').click()
                    expect(live.locator('#result')).to_contain_text('200 OK')
                print('PASS deployed HTTP Explorer '+path,flush=True)
        else:
            print('Explorer link not deployed yet',flush=True)
    except Exception as exc:
        print(f'LIVE CHECK UNVERIFIED: {exc}',flush=True)
    browser.close()
if failures:
    raise AssertionError('User journeys failed: '+', '.join(failures))

