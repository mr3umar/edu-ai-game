"""Run after building and serving terrain when static geometry, albedos or sun change.
Rebuild afterwards to package the compressed indirect lighting with the scene.
"""
import base64, gzip, pathlib
from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.goto('http://127.0.0.1:3000/reading/discovery-island/terrain/?bake')
    page.wait_for_function('window.coveBake != null')
    b64=page.evaluate("""() => {
      let data = '';
      for(let i=0;i<coveBake.length;i+=8192) data+=String.fromCharCode(...coveBake.subarray(i,i+8192));
      return btoa(data)
    }""")
    volume=base64.b64decode(b64)
    print('Baked',len(volume)//4,'samples')
    pathlib.Path(__file__).with_name('indirect.gz').write_bytes(gzip.compress(bytes(min(255, (v+4)//8*8) for v in volume),mtime=0))
    browser.close()
