import { switchToPopup } from "../utilities/popup.js";
import salesOrderTestdata from "../testdata/salesorder.json";
import { selectByValue } from "../utilities/dropdown.js";


export class SalesOrderPage{

constructor(page){

this.page=page

// Sales Order

this.createSalesOrderLink=page.locator('//a[text()="Create Sales Order"]')
this.subject=page.locator('//input[@name="subject"]')


// Lookup

this.opportunityLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
this.contactLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[2]')
this.organizationLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[3]')
this.productLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[4]')


// Address

this.billingAddress=page.locator('//textarea[@name="bill_street"]')
this.billingCity=page.locator('//input[@name="bill_city"]')
this.copyBillingAddress=page.locator('(//input[@name="cpy"])[2]')


// Product

this.quantity=page.locator('//input[@id="qty1"]')


// Save

this.saveButton=page.locator('//input[@accesskey="S"]').nth(0)



// Validation

this.validateSubject=page.locator('//span[@id="dtlview_Subject"]')
this.validateOrganization=page.locator('//span[@id="dtlview_Organization Name"]')
this.validateContact=page.locator('//span[@id="dtlview_Contact Name"]')
this.validateOpportunity=page.locator('//span[@id="dtlview_Potential Name"]')

}


// Create Sales Order

async createSalesOrder(productName,contactName,organizationName,opportunityName){
await this.createSalesOrderLink.click()
await this.subject.fill(productName)
await this.billingAddress.fill(salesOrderTestdata.billingAddress)
await this.billingCity.fill(salesOrderTestdata.billingCity)
await this.copyBillingAddress.check()



// Opportunity popup

let opportunityPopup=await switchToPopup(
this.page,
async()=>{
await this.opportunityLookup.click()
})
await opportunityPopup.locator('//input[@id="search_txt"]').fill(opportunityName)
await opportunityPopup.locator('//input[@name="search"]').click()
await opportunityPopup.getByText(opportunityName,{exact:true}).click()

// Contact popup


let contactPopup=await switchToPopup(
this.page,async()=>{
    await this.contactLookup.click()})


await contactPopup.locator('//input[@id="search_txt"]').fill(contactName)
await selectByValue(contactPopup.locator('//select[@name="search_field"]'),'firstname')
await contactPopup.locator('//input[@name="search"]').click()
await contactPopup.getByText(contactName,{exact:true}).click()


// Organization popup


let organizationPopup=await switchToPopup(
this.page,async()=>{
await this.organizationLookup.click()
})
await organizationPopup.locator('//input[@name="search_text"]').fill(organizationName)
await organizationPopup.locator('//input[@name="search"]').click()
await organizationPopup.getByText(organizationName,{exact:true}).click()


// Product popup


let productPopup=await switchToPopup(
this.page,async()=>{
    await this.productLookup.click()})
await productPopup.locator('//input[@id="search_txt"]').fill(productName)
await productPopup.locator('//input[@name="search"]').click()
await productPopup.getByText(productName,{exact:true}).click()
await this.quantity.fill(salesOrderTestdata.qty)
await this.saveButton.click()
}




// Assertions


async verifySubject(){
return (await this.validateSubject.textContent()).trim()

}


async verifyOrganization(){
return (await this.validateOrganization.textContent()).trim()

}


async verifyContact(){
return (await this.validateContact.textContent()).trim()

}


async verifyOpportunity(){
return (await this.validateOpportunity.textContent()).trim()

}

}