import leadTestdata from '../testdata/lead.json'
import dropdown from '../utilities/dropdown.js'
import home from '../pages/homepage.js'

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
            this.convertSaveButton = page.locator('//input[@name="Save"]')

            // validation part
            this.organizationName = page.locator('//span[@id="dtlview_Organization Name"]'),
            this.firstName = page.locator('//span[@id="dtlview_First Name"]'),
            this.popuphead = page.locator('//img[@src="themes/images/Leads.gif"]/parent::td[@class="genHeaderSmall"]')
    }       
        
     async createLead(){
        await this.leadModule.click()
        await this.createLeadButton.click()
        //await this.salutationtype.selectOption({value:"Mr."})
        await dropdown(this.salutationtype,"Mr.")
        await this.firstName(leadTestdata.firstname)
        await this.lastname(leadTestdata.lastname)
        await this.company(leadTestdata.company)
        await this.mobile(leadTestdata.mobile)
        await dropdown(this.leadsource,'Employee')
        await dropdown(this.industry,'Hospitality')
        await this.email(leadTestdata.email)
        await dropdown(this.leadstatus,'Qualified')
        await dropdown(this.rating,'Active')
        await this.assignedto.check()
        await this.city(leadTestdata.city)
        await this.state(leadTestdata.state)
        await this.country(leadTestdata.country)
        await this.click()

     }
        // convertlead page
        async convertlead(){
        await this.convertLeadButton.click()
        await this.potentialsCheckbox.check()
        await this.organizationCheckbox.check()
        await this.contactCheckbox.check()
        await this.closingdate(leadTestdata.closingdate)
        await this.convertSaveButton.click()
     }
      // verifylead 
       async verifyLeadLName(){
        return await this.lastname.textContent()
        
        }

    // verify company
     async verifyCompanyName(){
      return  await this.company.textContent()
     }
    }
