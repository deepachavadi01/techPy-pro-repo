import invoiceTestData from "../testdata/invoice.json"
import { switchToPopup } from "../utilities/popup.js"
import { selectByValue } from "../utilities/dropdown.js"


export class InvoicePage {

    constructor(page) {

        this.page = page

        // Product Details Page
        this.createInvoiceLink = page.locator('//a[text()="Create Invoice"]')

        // Invoice Details
        this.subject = page.locator('//input[@name="subject"]')

        // Lookups
        this.opportunityLookup = page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
        this.contactLookup = page.locator('(//img[@src="themes/softed/images/select.gif"])[2]')
        this.organizationLookup = page.locator('(//img[@src="themes/softed/images/select.gif"])[3]')
        this.productLookup = page.locator('(//img[@src="themes/softed/images/select.gif"])[4]')

        // Billing Address
        this.billingAddress = page.locator('//textarea[@name="bill_street"]')
        this.billingCity = page.locator('//input[@name="bill_city"]')
        this.copyBillingAddress = page.locator('(//input[@name="cpy"])[2]')

        // Item Details
        this.qty = page.locator('#qty1')

        // Save
        this.saveButton = page.locator('//input[@accesskey="S"]').first()

        // Validation
        this.validateSubject = page.locator('//span[@id="dtlview_Subject"]')
        this.validateOrganization = page.locator('//span[@id="dtlview_Account Name"]')
        this.validateContact = page.locator('//span[@id="dtlview_Contact Name"]')
        this.validateOpportunity = page.locator('//span[@id="dtlview_Potential Name"]')
    }

    async createInvoice(productName, contactName, organizationName, opportunityName) {

        await this.createInvoiceLink.click()

        await this.subject.fill(productName)

        await this.billingAddress.fill(invoiceTestData.billingAddress)
        await this.billingCity.fill(invoiceTestData.billingCity)
        await this.copyBillingAddress.check()

        // Opportunity Popup
        let oppPopup = await switchToPopup(this.page, async () => {
            await this.opportunityLookup.click()
        });

        await oppPopup.locator('//input[@id="search_txt"]').fill(opportunityName)
        await oppPopup.locator('//input[@name="search"]').click()
        await oppPopup.getByText(opportunityName, { exact: true }).click()

        // Contact Popup
        let contactPopup = await switchToPopup(this.page, async () => {
            await this.contactLookup.click()
        });

        await contactPopup.locator('//input[@id="search_txt"]').fill(contactName)

        await selectByValue(contactPopup.locator('//select[@name="search_field"]'),
            "firstname")

        await contactPopup.locator('//input[@name="search"]').click()
        await contactPopup.getByText(contactName, { exact: true }).click()

        // Organization Popup
        let orgPopup = await switchToPopup(this.page, async () => {
            await this.organizationLookup.click()
        });

        await orgPopup.locator('//input[@name="search_text"]').fill(organizationName)
        await orgPopup.locator('//input[@name="search"]').click()
        await orgPopup.getByText(organizationName, { exact: true }).click()

        // Product Popup
        let productPopup = await switchToPopup(this.page, async () => {
            await this.productLookup.click()
        });

        await productPopup.locator('//input[@id="search_txt"]').fill(productName)
        await productPopup.locator('//input[@name="search"]').click()
        await productPopup.getByText(productName, { exact: true }).click()

        // Quantity
        await this.qty.fill(invoiceTestData.qty)

        // Save
        await this.saveButton.click()
    }

    async verifySubject() {
        return (await this.validateSubject.textContent()).trim()
    }

    async verifyOrganization() {
        return (await this.validateOrganization.textContent()).trim()
    }

    async verifyContact() {
        return (await this.validateContact.textContent()).trim()
    }

    async verifyOpportunity() {
        return (await this.validateOpportunity.textContent()).trim()
    }
}