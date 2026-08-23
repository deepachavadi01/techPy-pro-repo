import {test} from '@playwright/test'
import { selectByIndex,selectByLabel,selectByValue } from '../utilities/dropdown'
import productTestData from '../testdata/product.json'
import { switchToPopup } from '../utilities/popup'


export class productPage{
    constructor(page){
        this.page=page
       // this.producttab=page.locator('//a[text()="Products"]')
       this.producttab=page.getByRole('link',{name:"Products"})
        this.plussign=page.getByAltText('Create Product...')
        this.ProdNameinputbox=page.locator('//input[@name="productname"]')

        //stock info
        this.Qtyinstock=page.locator('//input[@id="qtyinstock"]')
        this.Qtyunit=page.locator('//input[@id="qty_per_unit"]')
        this.uploadfile=page.locator('#my_file_element')
        this.savebutton=page.locator('//input[@accesskey="S"]').nth(0)

        // created product name/validation page
        this.validateHeadreText=page.locator('//span[@id="dtlview_Product Name"]')
        this.validateProname=page.locator('//td[@class="dvtCellInfo" and  @id="mouseArea_Product Name"]')

        // //create quote
        // this.createquotelink=page.locator('//a[text()="Create Quote"]')
        // this.subject=page.locator('//input[@name="subject"]')
        // this.orgLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
        // //address info/billing address
        // this.billing_address=page.locator('//textarea[@name="bill_street"]')
        // this.billing_city=page.locator('//input[@name="bill_city"]')
        // this.billindaddressRadio=page.locator('(//input[@name="cpy"])[2]')
        // this.quoteSaveButton = page.locator('//input[@accesskey="S"]').nth(0)
        // // oppotunity popup page
        // this.opportunityLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
        // this.opportunityPopup_search=this.page.locator('//input[@id="search_txt"]')
        // this.opportunityPopup_searchButton=page.locator('//input[@name="search"]')
        // //contact name popup
        // this.contactLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[2]')
        // this.contactPopup_search=page.locator('//input[@id="search_txt"]')
        // this.contactPopup_SearchBy = page.locator('//select[@name="search_field"]')
        // this.contactPopup_serachbutton=page.locator('//input[@name="search"]')
        // // orgnisation popup
        // this.orgLookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[3]')
        // this.orgPopup_search=page.locator('//input[@name="search_text"]')
        // this.orgpopup_serachbutton=page.locator('//input[@name="search"]')
        // //Items details
        // this.Itemname=page.locator('//input[@id="productName1"]')
        // // ave button
        // this.savebut=page.getByRole('button',{name:"Save "})

        //   // Quote verification locators
        // this.validateQuoteSubject = page.locator('//span[@id="dtlview_Subject"]')
        // this.validateQuoteOrganization =page.locator('//span[@id="dtlview_Organization Name"]')
        // this.validateQuoteOpportunity =page.locator('//span[@id="dtlview_Potential Name"]')
        // this.validateQuoteContact = page.locator('//span[@id="dtlview_Contact Name"]')
        
    }
    async createProdPage(ProdName){
       await this.producttab.click()
       await this.plussign.click()
       await this.ProdNameinputbox.fill(ProdName)
        
        await this.Qtyinstock.fill(productTestData.qtyinstock)
        await this.uploadfile.setInputFiles(productTestData.path)
        await this.savebutton.click()
    }

    async verifyProdName(){
        //await this.validateProName.waitFor({state:'visible'})
        return (await this.validateProname.textContent()).trim()
    }
    async verifyHeaderText(){
        return await this.validateHeadreText.textContent()
    }
    
//     //* Quote 
//    async createQuote(ProdName,ContactFName,organizationName,OpportunityName){
//     await this.createquotelink.click()
//     await this.subject.fill(ProdName)
//     //await this.org_plussign.click()
//     await this.billing_address.fill(productTestData.billingAddress)
//     await this.billing_city.fill(productTestData.billingCity)

//    //* opportunity opopup
//     let opportunityPopup = await switchToPopup(this.page, async () => {
//     await this.opportunityLookup.click()
//    })
//    await this.opportunityPopup.opportunityPopup_search.fill(ProdName)
//    await this.opportunityPopup.opportunityPopup_searchButton.click()

//    //* contact popup
//     let contactPopup = await switchToPopup(this.page, async () => {
//     await this.contactLookup.click()
//    })
//    await this.contactPopup.click()
//    await this.contactPopup.contactPopup_search.fill(ContactFName)
//    await this.selectByValue(contactSearchBy, 'firstname')
//    await this.contactPopup.contactPopup_serachbutton.click()
   
//    // organisation name popup
//     let orgPopup = await switchToPopup(this.page, async () => {
//     await this.orgLookup.click()
//     })
//    await this.orgPopup.orgPopup_search.fill(Orga_name)
//    await this.orgPopup.orgpopup_serachbutton.click()

//    await this.Itemname.fill(ProdName)

//    await this.savebut.click()
// }


//  // quote verification locators
//   async verifyQuoteSubject() {
//     this.validateQuoteSubject.fill(productTestData.quoteSubject)
//     return (await this.validateQuoteSubject.textContent()).trim()
// }

// async verifyQuoteOrganization() {
//     return (await this.validateQuoteOrganization.textContent()).trim()
// }

// async verifyQuoteOpportunity() {
//     return (await this.validateQuoteOpportunity.textContent()).trim()
// }

// async verifyQuoteContact() {
//     return (await this.validateQuoteContact.textContent()).trim()
// }

// async verifyQuoteProduct() {
//     return (await this.validateQuoteProduct.textContent()).trim()
// }

}


































































































































































































































