import leadTestdata from '../testdata/lead.json'
import dropdown from '../utilities/dropdown.js'
import home from '../pages/homepage.js'
import { selectByIndex,selectByLabel,selectByValue } from '../utilities/dropdown.js'
import { switchToPopup } from '../utilities/popup.js'

export class Leadpage{
    constructor(page){
        this.page=page
            //* lead module details page
            this.leadModule = page.locator('//a[text()="Leads"][1]')
            this.createLeadButton = page.getByAltText('Create Lead...')
            this.salutationtype = page.locator('//select[@name="salutationtype"]')
            this.firstname = page.locator('//input[@name="firstname"]')
            this.lastname = page.locator('//input[@name="lastname"]')
            this.company = page.locator('//input[@name="company"]')
            this.mobile = page.locator('#mobile')
            this.leadsource=page.locator('//select[@name="leadsource"]')
            this.industry=page.locator('//select[@name="industry"]')
            this.email = page.locator('#email')
            this.leadstatus=page.locator('//select[@name="leadstatus"]')
            this.rating=page.locator('//select[@name="rating"]')
            this.assignedto=page.locator('(//input[@type="radio"])[1]')
            this.city=page.locator('//input[@id="city"]')
            this.state=page.locator('//input[@id="state"]')
            this.country=page.locator('//input[@id="country"]')
            
            this.save = page.locator('//input[@accesskey="S"]').nth(0)

            //* leads page
            this.convertLeadButton = page.locator('//a[text()="Convert Lead"]')
            //opprtunity check box
            this.potentialsCheckbox = page.locator('//input[@value="Potentials"]')
            this.organizationCheckbox = page.locator('//input[@value="Accounts"]')
            this.contactCheckbox = page.locator('//input[@value="Contacts"]'),
            //this.leadCheckbox = page.locator('//input[@value="Leads"]')
            this.closingdate = page.locator('//input[@name="closingdate"]')
            //this.saveButton = page.locator('//input[@name="Save"]')
            //this.convertSaveButton = page.locator('//input[@name="Save"]')

            // validation part of created leadpage
            
            this.firstName_validation = page.locator('//span[@id="dtlview_First Name"]')
            this.lastName_validation= page.locator('//span[@id="dtlview_Last Name"]')
            this.headertext_validation= page.locator('//span[@class="dvHeaderText"]')
            this.company_validation=page.locator('//span[@id="dtlview_Company"]')
            //this.popuphead = page.locator('//img[@src="themes/images/Leads.gif"]/parent::td[@class="genHeaderSmall"]')

            // popup

            // this.popup_organizationName = page.locator('//span[@id="dtlview_Organization Name"]')
            // //on popup -- oppetunity
            // this.oportunitycheckbox=page.locator('//input[@value="Potentials"]')
            // this.oportunity_name=page.locator('//input[@id="potentialname"]')
            // this.closingDate=page.locator('//input[@name="closingdate"]')
            // this.salesstage=page.locator('//select[@name="sales_stage"]')
            // this.popup_LastName=page.locator('(//input[@name="lastname"])[1]')
            // this.popup_savebutton=page.locator('(//input[@type="submit"])[1]')
    }       
        
     async createLead(leadName){
        await this.leadModule.click()
        await this.createLeadButton.click()
        //await this.salutationtype.selectOption({value:"Mr."})
        await selectByLabel(this.salutationtype, leadTestdata.salutationtype)
        await this.firstname.fill(leadTestdata.firstname)
        //await this.lastname.fill(leadTestdata.lastname)
        await this.lastname.fill(leadName)
        await this.company.fill(leadTestdata.company)
        await this.mobile.fill(leadTestdata.mobile)
        // await dropdown(this.leadsource,'Employee')
        // await dropdown(this.industry,'Hospitality')
         await selectByLabel(this.leadsource, leadTestdata.leadsource)
        await selectByLabel(this.industry, leadTestdata.industry)
        await this.email.fill(leadTestdata.email)
        // await dropdown(this.leadstatus,'Qualified')
        // await dropdown(this.rating,'Active')
        await selectByLabel(this.leadstatus, 'Qualified')
        await selectByLabel(this.rating, 'Active')
        await this.assignedto.check()
        await this.city.fill(leadTestdata.city)
        await this.state.fill(leadTestdata.state)
        await this.country.fill(leadTestdata.country)
        await this.save.click()
        // console.log("Lead Name:", leadName);
        // console.log("Textbox Value:", await this.lastname.inputValue())

     }
        //* convertlead page
        async convertlead(){
      
        //popup
        let popup=await switchToPopup(this.page,async()=>{
            await this.convertLeadButton.click()                       //actual popup opening element
        })
           this.popup_organizationName = page.locator('//span[@id="dtlview_Organization Name"]')
            //on popup -- oppetunity
            this.oportunitycheckbox=page.locator('//input[@value="Potentials"]')
            this.oportunity_name=page.locator('//input[@id="potentialname"]')
            this.closingDate=page.locator('//input[@name="closingdate"]')
            this.salesstage=page.locator('//select[@name="sales_stage"]')
            this.popup_LastName=page.locator('(//input[@name="lastname"])[1]')
            this.popup_savebutton=page.locator('(//input[@type="submit"])[1]')

     //await this.convertLeadButton.click()  
     //await this.potentialsCheckbox.check()  
     await popup.popup_organizationName.waitFor({state:'visible'})
      //await popup.popup_organizationName(leadTestdata.company)
      await popup.oportunitycheckbox.check()
      await popup.oportunity_name(leadTestdata.opportunity)
      await popup.closingDate(leadTestdata.closingdate)
      await popup.selectByLabel(this.leadstatus, 'Needs Analysis')          //sales stage
      await popup.popup_LastName(leadTestdata.lastname)
      await popup.popup_savebutton.click()
    
     }



      // verifylead     
       async verifyLead_FirstName(){
        return (await this.firstName_validation.textContent()).trim()
        
        }


     // Verify lastname
     async verifyLead_LastName(){
        return (await this.lastName_validation.textContent()).trim()
     }

    // verify company
     async verifyLead_CompanyName(){
      return  (await this.company_validation.textContent()).trim()
     }

     async VerifyheaderText_Leadpage(){
        return await this.headertext_validation.textContent()
     }
      
     // can do it for all other dropdowns in same way
      async getLeadSourceOptions(){
        return await this.leadsource.locator('option').allTextContents()     
     }

    
    }
