require("chromedriver");
const { Builder, By, Key, until } = require("selenium-webdriver");

(async () => {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // 1. Login
        await driver.get(
            "https://main-sandbox.kedai-sayur.com/security/sign-in"
        );

        let username = await driver.wait(
            until.elementLocated(By.id("login-form_phoneNumberOrEmail")),
            10000
        );
        await username.sendKeys("085771334122");
        let password = await driver.wait(
            until.elementLocated(By.css("input[type='password']")),
            10000
        );
        await password.sendKeys("kps123", Key.RETURN);
        await driver.wait(
            async () => {
                const url = await driver.getCurrentUrl();
                return !url.includes("/security/sign-in");
            },

            10000,
            "Login failed"
        );

        // 2. Go to customer page
        // await driver.get(
        //     "https://main-sandbox.kedai-sayur.com/sales/mitra-bisnis/customer"
        // );
        // await driver.wait(
        //     until.elementLocated(By.css(".ant-table, h1, h2")),
        //     10000
        // );

       // Menu Reports
let reportMenu = await driver.wait(
  until.elementLocated(By.xpath('//<span class="ant-menu-title-content">Reports</span>"]')),
  10000
);
await reportMenu.click();
await driver.sleep(1000); // ⏳ delay 1 detik biar menu terbuka

// Menu Sales
let submenusalesMenu = await driver.wait(
  until.elementLocated(By.xpath('//<span class="ant-menu-title-content">Sales</span>"]')),
  10000
);
await submenusalesMenu.click();
await driver.sleep(1000); // ⏳ delay 1 detik biar submenu muncul

/// Report AWB
let submenuawbMenu = await driver.wait(
  until.elementLocated(By.xpath('//<span class="ant-menu-title-content">AWB</span>"]')),
  10000
);
await submenuawbMenu.click();
await driver.sleep(3000); // ⏳ delay 1 detik sebelum lanjut

// 3. Click Download
let addBtn = await driver.wait(
  until.elementLocated(
    By.xpath("//button[contains(., 'Add New Customer')]")
  ),
  10000
);
await addBtn.click();
await driver.sleep(1500); // ⏳ delay 1,5 detik biar form terbuka sempurna

        // ========== FORM FILLING ==========
        // Customer Name
        let customerNameInput = await driver.wait(
            until.elementLocated(
                By.css("input[placeholder='Input Customer Name']")
            ),
            10000
        );
        await customerNameInput.sendKeys("Mahesa");

        // Terms of Payment -> COD
        let topInput = await driver.wait(
            until.elementLocated(By.css("#basic_topName")),
            10000
        );
        await topInput.click();
        await topInput.sendKeys("COD", Key.RETURN);

        // Company Site -> MITRA GROSIR
        let siteInput = await driver.wait(
            until.elementLocated(By.css("#basic_siteName")),
            10000
        );
        await siteInput.click();
        await siteInput.sendKeys("MITRA GROSIR", Key.RETURN);

        // Customer PIC -> Edyn
        let picInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerPicName")),
            10000
        );
        await picInput.click();
        await picInput.sendKeys("Edyn", Key.RETURN);

        // Province -> DKI Jakarta
        let provinceName = await driver.wait(
            until.elementLocated(By.css("#basic_provinceName")),
            10000
        );
        await provinceName.click();
        await provinceName.sendKeys("DKI Jakarta", Key.RETURN);

        // City -> Jakarta Pusat
        let cityInput = await driver.wait(
            until.elementLocated(By.css("#basic_cityName")),
            10000
        );
        await cityInput.click();
        await cityInput.sendKeys("Jakarta Pusat", Key.RETURN);

        // District -> Menteng
        let districtInput = await driver.wait(
            until.elementLocated(By.css("#basic_districtName")),
            10000
        );
        await districtInput.click();
        await districtInput.sendKeys("Menteng", Key.RETURN);

        // Subdistrict -> Menteng
        let subdistrictInput = await driver.wait(
            until.elementLocated(By.css("#basic_subDistrictName")),
            10000
        );
        await subdistrictInput.click();
        await subdistrictInput.sendKeys("Menteng", Key.RETURN);

        // Postal Code -> 12140
        let postalInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerZip")),
            10000
        );
        await postalInput.sendKeys("12140");

        // Address -> Jl Disini
        let addressInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerAddress")),
            10000
        );
        await addressInput.sendKeys("Jl Disini");
        let npwpInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerNpwp")),
            10000
        );
        await npwpInput.sendKeys("0908767564545");

        let fakturInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerTaxFaktur")),
            10000
        );
        await fakturInput.click();

        // Name NPWP
        let namenpwpInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerNpwpName")),
            10000
        );
        await namenpwpInput.sendKeys("Mahesa Nugraha");

        //NPPKP
         let nppkpInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerNppkp")),
            10000
        );
        await nppkpInput.sendKeys("09821937261237");

        //Province Address
        let provinceInput = await driver.wait(
            until.elementLocated(By.css("#basic_taxProvinceName")),
            10000
        );
        await provinceInput.sendKeys("Provinsi DKI Jakarta", Key.RETURN);
        
        //Postal code
        let postalcodeInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerTaxZip")),
            10000
        );
        await postalcodeInput.sendKeys("82736");

        //Address Legality
          let addresslegalityInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerTaxAddress")),
            10000
        );
        await addresslegalityInput.sendKeys("Jl Kuningan City");

        //Nik Legality
        let niklegalityInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerNik")),
            10000
        );
        await niklegalityInput.sendKeys("978757656457");

        //Name NIK
        let namenikInput = await driver.wait(
            until.elementLocated(By.css("#basic_customerNikName")),
            10000
        );
        await namenikInput.sendKeys("Mahesa Nugraha");

         // Scroll down twice before filling contact info
        await driver.executeScript("window.scrollBy(0, 400);");
        await driver.sleep(800); // biar smooth
        await driver.executeScript("window.scrollBy(0, 400);");
        await driver.sleep(800);

        // Contact Name
        let customerName = await driver.wait(
            until.elementLocated(By.css("#txtCustomerName")),
            10000
        );
        await customerName.sendKeys("Mahesa Nugraha");

        // Contact Phone
        let contactPhone = await driver.wait(
        until.elementLocated(By.css('input[placeholder="Input Phone Number"]')),
         10000
        );
        await contactPhone.sendKeys("08123456789");

        // Fax
        let faxContact = await driver.wait(
        until.elementLocated(By.css('input[placeholder="Input Fax"]')),
         10000
        );
        await faxContact.sendKeys("081289");

        // Email
        let emailContact = await driver.wait(
        until.elementLocated(By.css('input[placeholder="Input Email"]')),
         10000
        );
        await emailContact.sendKeys("mahesa@gmail.com");

        // Scroll down twice before filling contact info
        await driver.executeScript("window.scrollBy(0, 400);");
        await driver.sleep(800); // biar smooth
        await driver.executeScript("window.scrollBy(0, 400);");
        await driver.sleep(800);

        
        console.log("📇 Contact info filled using placeholders!");
        console.log("✅ Form filled completely!");

     // First Save button
let addSave = await driver.wait(
  until.elementLocated(
    By.xpath("(//button[.//span[text()='Save']])[1]")
  ),
  10000
);
await addSave.click();

// Second Save button
let confirmSave = await driver.wait(
  until.elementLocated(
    By.xpath("(//button[.//span[text()='Save']])[2]")
  ),
  10000
);
await confirmSave.click();


        console.log("🚀 Customer submitted successfully!");
        await driver.sleep(5000);
    } finally {
        await driver.quit();




}
})();