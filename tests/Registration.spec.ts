import { test } from '../utils/hooks';
import { RegistrPage } from '../pages/RegisPage'
/* 
const jsonPath = 'testdata/logindata.json'
const data = DataProvider.getTestDataFromJson(jsonPath)
 */

  test('User registers', async ({ page }) => {
    let registrPage = new RegistrPage(page);
    registrPage.CookieAccept()
    registrPage.MyifxClick()
    await page.waitForTimeout(5000)
  })
