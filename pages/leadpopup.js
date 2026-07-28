
async leadpopup(){
        
        const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        this.convertLeadButton = page.locator('//a[text()="Convert Lead"]')
     ])

await popup.waitForLoadState();
this.convertLeadButton = page.locator('//a[text()="Convert Lead"]')
            this.potentialsCheckbox = page.locator('//input[@value="Potentials"]')
            this.organizationCheckbox = page.locator('//input[@value="Accounts"]')
            this.contactCheckbox = page.locator('//input[@value="Contacts"]'),
            this.leadCheckbox = page.locator('//input[@value="Leads"]')
            this.closingdate = page.locator('//input[@name="closingdate"]')
            this.saveButton = page.locator('//input[@name="Save"]')
            this.convertSaveButton = page.locator('//input[@name="Save"]')

console.log(await popup.title());
console.log(popup.url())
    }