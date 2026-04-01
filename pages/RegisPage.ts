import { Page, expect, Locator } from '@playwright/test'

export class RegistrPage {
  private readonly page: Page;
  private readonly Myinfineon: Locator;
  

  private readonly Accept: Locator;

  constructor(page: Page) {
    this.page = page;
    
    this.Myinfineon = page.getByText("Log in to myInfineon");
    this.Accept = page.getByText('Accept');
  }

  async CookieAccept(){


    await this.Accept.click()
  }
  async MyifxClick() {
    await this.Myinfineon.click()
  }


}