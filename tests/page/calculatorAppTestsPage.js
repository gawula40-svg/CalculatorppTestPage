
export class calculateAppTestPage {
  constructor(page) {
    this.page = page;
    this.inputField = page.locator('#number');
    this.calculateButton = page.locator('#calculateAppTestPage');
    this.resultDiv = page.locator('#resultDiv');
    this.links = page.locator('a');
  }

  async navigate() {
    await this.page.goto('http://qainterview.pythonanywhere.com');
  }

  async enterNumber(number) {
    await this.inputField.fill(number);
  }

  async calculate() {
    await this.calculateButton.click();
  }

  async getResult() {
    return await this.resultDiv.textContent();
  }

  async clickLink(index) {
    await this.links.nth(index).click();
  }
}