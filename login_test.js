const {Builder, By, until} = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

async function loginTest() {
  // Setup Chrome agar muncul (tidak headless)
  let options = new chrome.Options();
  options.addArguments("--start-maximized");   // buka fullscreen
 
  // Buat instance Chrome
  let driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  try {
    // 1. Buka halaman login
    await driver.get('https://main-sandbox.kedai-sayur.com/security/sign-in');

    // 2. Tunggu field username tersedia lalu isi
    let usernameField = await driver.wait(
      until.elementLocated(By.xpath('//input[@type="text"]')),
      5000
    );
    await usernameField.sendKeys('085771334122');

    // 3. Tunggu field password tersedia lalu isi
    let passwordField = await driver.wait(
      until.elementLocated(By.xpath('//input[@type="password"]')),
      5000
    );
    await passwordField.sendKeys('kps123');

    // 4. Klik tombol submit
    let submitButton = await driver.wait(
      until.elementLocated(By.css('button[type="submit"], input[type="submit"]')),
      5000
    );
    await submitButton.click();

    // 5. Tunggu redirect ke dashboard (URL mengandung "/dashboard")
    await driver.wait(until.urlContains('/dashboard'), 10000);

    console.log("✅ Login berhasil, sudah masuk ke dashboard!");
  } catch (err) {
    console.error("❌ Test gagal:", err);
  } finally {
    // jangan langsung quit, kasih waktu biar kelihatan
    await driver.sleep(5000);
    await driver.quit();
  }
}

loginTest();
