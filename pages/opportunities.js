import {test,expect} from '@playwright/test'
import leaddata from '../testdata/lead.json'
import opportunityTestdata from '../testdata/opportunity.json'
import { selectByLabel } from '../utilities/dropdown.js'
import { switchToPopup } from '../utilities/popup.js'

export class opportunitiesPage{
    constructor(page){
        this.page=page
        this.opportunitiesModulelink=page.locator('(//a[text()="Opportunities"])[1]'),
        //this.opportunitiesModulelink=page.locator('//a[@href="index.php?module=Potentials&action=index"]')
        this.createOpportunitiesButton=page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]'),
        this.opportunityName=page.locator('//input[@name="potentialname"]'),
        this.relatedto=page.locator('//select[@id="related_to_type"]')
        this.orglookup=page.locator('(//img[@src="themes/softed/images/select.gif"])[1]')
        //popupp fileds
        // this.lookupSearch = page.locator('//input[@name="search_text"]') 
        // this.lookupSearchButton = page.locator('//input[@value="Search"]') 
        // this.lookupSaveButton = page.locator('//input[@value="Save"]')
        //this.popup_organization =page.getByText(organizationName, { exact: true })
      this.saveButton=page.locator('//input[@accesskey="S"]').nth(0),


        //validation on created  opportinity
        this.Opportunity_headertext=page.locator('//span[@class="dvHeaderText"]'),
        this.opportunityNameText=page.locator("[name='potentialname']")
    
    }

    async createOpportunity(opportunityName, organizationName){     //name→ Opportunity name ,organizationName  → Created Organization name
        await this.opportunitiesModulelink.click()
        await this.createOpportunitiesButton.waitFor({ state: "visible" });
        await this.createOpportunitiesButton.click()  
        await this.opportunityName.fill(opportunityName)              // "updated_opportunityName" taken form the spec file 
        await selectByLabel(this.relatedto,opportunityTestdata.Relatedto)
   



// ORGANIZATION POPUP 
 let popup = await switchToPopup( this.page, async () => { 
    await this.orglookup.click() } ) 
 // Popup fields 
 let lookupSearch = popup.locator('//input[@name="search_text"]')
 
 let lookupSearchButton = popup.locator('//input[@name="search"]') 
 // Search organization 
 await lookupSearch.waitFor({ state: 'visible' })
  await lookupSearch.fill(organizationName) 
  await lookupSearchButton.click() 
  // Select created organization 
  let organization = popup.getByText( organizationName, { exact: true } )   
  await organization.waitFor({ state: 'visible' }) 
  await organization.click()
 // opportunity page save button
        await this.saveButton.click()
    
    }
async verifyopportunityName() {
    return (await this.Opportunity_headertext.textContent()).trim()
}
}