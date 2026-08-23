import {test} from '@playwright/test'
import contactTestdata from '../testdata/contact.json'
import { switchToPopup } from '../utilities/popup.js'
import { selectByIndex,selectByLabel,selectByValue } from '../utilities/dropdown.js'

export class ContactPage{
    constructor(page){
        this.page=page,
        this.contactLink=page.locator('//a[@href="index.php?module=Contacts&action=index"]')
        this.createContactButton=page.locator('//img[@title="Create Contact..."]')
        //this.salutationType=page.locator('//select[@name="salutationtype"]')
        this.firstName=page.locator('//input[@name="firstname"]')
        this.lastName=page.locator('//input[@name="lastname"]')
        this.saveButton=page.locator('//input[@title="Save [Alt+S]"]').nth(0)

        //* created conatact page validation
        //this.contactInfo=page.locator('//span[@class="dvHeaderText"]'),

        this.organizationNameIcon=page.locator('//td[text()="Organization Name 			"]/parent::tr/descendant::img')//
        this.organizationNameIcon=page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
      // this.qspiderLink=`[//a[text()="qspider"]`
        //this.saveButton=page.locator('//input[@accesskey="S"]')
        this.validate_fName=page.locator('//span[@id="dtlview_First Name"]')
        this.validate_pageHeading=page.locator('//span[@class="dvHeaderText"]')
        // this.contactLink=page.locator('//a[text()="Contacts"]'),
        // this.createContactButton=page.locator('//img[@alt="Create Contact..."]')
    }
    async  createContact(ContactFName){
    await this.contactLink.click();
    await this.createContactButton.click();
    //await this.salutationType.selectOption({value:salutationtype});  // normal way wwithout json
    //await selectByLabel(this.salutationtype, contactTestdata.salutationtype)
    await this.firstName.fill(ContactFName)
    await this.lastName.fill(contactTestdata.lastname)
    await this.saveButton.nth(0).click()
    
    
    // let popup =await switchToPopup(this.page,()=>{
    //      this.organizationNameIcon.click()
    //     })
    //     //await popup.locator(this.qspiderLink).click();
    //     await this.saveButton.nth(0).click();

}
async verifycontact_fname(){
    return (await this.validate_fName.textContent()).trim()
}

async verifyPage_Heading(){
    return await this.validate_pageHeading.textContent()
}

}
