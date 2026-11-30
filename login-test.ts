  import { Builder, By, until } from 'selenium-webdriver';
  import assert from 'node:assert';

  async function runLoginTest() {
    
    const driver = await new Builder().forBrowser('MicrosoftEdge').build();

    try {
      await driver.get('https://www.saucedemo.com/');

      await driver.findElement(By.id('user-name')).sendKeys('standard_user');
      await driver.findElement(By.id('password')).sendKeys('secret_sauce');
      await driver.findElement(By.id('login-button')).click();

      await driver.wait(until.urlContains('inventory.html'), 5000);
      
      const headerText = await driver.findElement(By.className('title')).getText();
      assert.strictEqual(headerText, 'Products', 'Judul halaman tidak sesuai');

      console.log('TEST PASSED: Berhasil login dan masuk ke halaman Products.');
      
      await driver.sleep(3000);

    } catch (error) {
      console.error('TEST FAILED:', error);
    } finally {
      await driver.quit();
    }
  }

  runLoginTest();