import {test} from '@playwright/test'
import orgnisation_Testdata from '../testdata/organisation.json'
import { switchToPopup } from '../utilities/popup'

export class org{
    constructor(page){
        this.page=page
        this.organisation=page.locator('//a[@href="index.php?module=Accounts&action=index"]')
        //plus img
        this.create_orgnisation=page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]')
        this.org_name=page.locator('//input[@name="accountname"]')
      // this.org_name=page.locator('//input[@name="accountname"]')
        this.website=page.locator('//input[@name="website"]')
        // + sign popup(window handling)
        // this.img_popup=page.locator('//img[@src="themes/softed/images/select.gif"]')
        // //this.popup_searchtextbox=page.locator('//input[@id="search_txt"]')
        // this.popup_orgname=page.locator('//a[text()="wipro16"]')
        this.phone=page.locator('//input[@id="phone"]')
        this.email=page.locator('//input[@id="email2"]')
       // this.industry=page.locator('//select[@name="industry"]')
        //this.type=page.locator('//select[@name="accounttype"]')
        this.assignedto=page.locator('(//input[@type="radio"])[1]')

        // billing address
        this.city=page.locator('//input[@id="bill_city"]')
        this.state=page.locator('//input[@id="bill_state"]')
        this.country=page.locator('//input[@id="bill_country"]')

        // copy billing address
        this.copy_address=page.locator('(//input[@name="cpy"])[2]')
        this.validate_headertext=page.locator('//span[@class="dvHeaderText"]')
        //this.save=page.getByRole('button',{name:'Save'}).first()
        this.save=page.locator('(//input[@type="button"])[1]')
    }

    async createorgnisation(organizationName){

   await this.organisation.click()
   await this.create_orgnisation.click()
   await this.org_name.fill(organizationName)
   await this.website.fill(orgnisation_Testdata.website)
    // (+ sign) window  popup
//     let popup=await (this.page,
//         await this.page.locator('//img[@src="themes/softed/images/select.gif"]').click()  
//     )
//    await popup.popup_orgname.click()
//    await popup.close()
   //await popup.locator('//a[text()="wipro7"]').click()
   await this.phone.fill(orgnisation_Testdata.phone)
   await this.email.fill(orgnisation_Testdata.email)
   await this.assignedto.click() 
   await this.city.fill(orgnisation_Testdata.city)
   await this.state.fill(orgnisation_Testdata.state)
   await this.country.fill(orgnisation_Testdata.country)
   await this.save.click()
   await this.validate_headertext.waitFor({ state: "visible" });
   return organizationName
}

 async verify_orgname(){
    return (await this.validate_headertext).textContent()
 }
}


//! note:
//* way is:

//organisation.json-->organisation_Testdata.organisation_name-->organizationName-->
// --createorgnisation(organizationName)-->createOpportunity(opportunityName, organizationName)-->
// --createQuote(..., organizationName, ...)-->Only organizationName should be your JavaScript variable for the actual organization name./
