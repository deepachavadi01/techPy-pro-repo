import { expect,test } from "@playwright/test"
import { Randomnumber } from "../utilities/randomnumber.js"
import opportunityTestdata from '../testdata/opportunity.json'
import leaddata from '../testdata/lead.json'
import logindata from '../testdata/login.json'
import orgnisation_Testdata from '../testdata/organisation.json'
import {opportunitiesPage} from '../pages/opportunities.js'
import { org } from "../pages/organisation.js"
import { LoginPage } from "../pages/login.js"
import { logoutpage } from "../pages/logout.js"

test("opportunity",async ({page}) => {
    let login=new LoginPage(page)
    await login.launch()
    await login.logindetail()
    
 //! imp: don't have to use Randomnumber() for the Opportunity name unless  specifically want every Opportunity name to be unique.
    //Testdata
    let  randomnumber = await Randomnumber() 
    let  organizationName  = orgnisation_Testdata.organisation_name + randomnumber 
    let  opportunityName = leaddata.opportunity + randomnumber 
 

    //create org
    let  organisation = new org(page) 
    await organisation.createorgnisation(organizationName )

    // org assertion
   // await expect(organisation.validate_headertext).toContainText(organizationName ) 
    let actualOrganizationName = await organisation.verify_orgname() 
    console.log("Organization Name:", actualOrganizationName) 
    await expect(actualOrganizationName).toContain(organizationName)

    //create opportunity
    let  opportunity = new opportunitiesPage(page) 
    await opportunity.createOpportunity(opportunityName, organizationName ) 

  //verify opprtunity
    await expect(opportunity.Opportunity_headertext).toBeVisible() 
    let actualOpportunityName = await opportunity.verifyopportunityName() 
    console.log("Opportunity Name:", actualOpportunityName) 
    await expect(actualOpportunityName).toContain(opportunityName)
    //await expect(opportunity.Opportunity_headertext).toContainText(opportunityName) 
    

    let  logout = new logoutpage(page) 
    await logout.signout()   
   
})

//* note
//* Flow
      
// "mahindra" + Randomnumber -->mahindra527 --> Create Organization -->return Orga_name -->
// ... createdOrgName --> Create Opportunity --> Related To = Organizations --> Open popup--> 
// ....Search mahindra527 --> Select mahindra527-->Popup Save-->Opportunity Save-->Assertions-->Logout