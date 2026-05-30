const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

describe('Pruebas Selenium - Tienda', () => {
    let driver;

    beforeAll(async () => {
        const options = new chrome.Options();
        driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();
    }, 30000);

    afterAll(async () => {
        await driver.quit();
    });

    test('Debe cargar la página de productos', async () => {
        await driver.get('http://localhost:3000');
        await driver.wait(until.elementLocated(By.tagName('body')), 5000);
        const title = await driver.getTitle();
        console.log('Título:', title);
    }, 20000);

    test('Debe mostrar la lista de productos', async () => {
        await driver.get('http://localhost:3000');
        await driver.wait(until.elementLocated(By.tagName('body')), 5000);
        const body = await driver.findElement(By.tagName('body'));
        const text = await body.getText();
        expect(text.length).toBeGreaterThan(0);
    }, 20000);
});