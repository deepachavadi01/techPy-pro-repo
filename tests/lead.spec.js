import {expect, test} from '@playwright/test'

import leaddata from '../testdata/lead.json'
import logindata from '../testdata/login.json'

import { Randomnumber } from '../utilities/randomnumber.js'
import dropdown from '../utilities/dropdown.js'
import { printOptions } from '../utilities/dropdown.js'
import { switchToPopup } from '../utilities/popup.js'
import { LoginPage } from '../pages/login.js'
import { logoutpage } from '../pages/logout.js'
import { Leadpage } from '../pages/lead.js'
import { log } from 'node:console'

test('Lead',async ({page}) => {
    let login=new LoginPage(page)
    await login.launch()
    await login.logindetail()

    let RandomNumber=await Randomnumber()
    let leadName=leaddata.lastname+RandomNumber

    
    let lead=new Leadpage(page)
    await lead.createLead(leadName)

   // lastname validation
    expect (await lead.verifyLead_LastName()).toContain(leadName)

  // firstname validation
    expect(await lead.verifyLead_FirstName()).toContain(leaddata.firstname)

  // company name validation
    expect(await lead.verifyLead_CompanyName()).toContain(leaddata.company)

    // headerText validation
    expect(await lead.VerifyheaderText_Leadpage()).toContain(leadName)
    
    //calling convertlead() and verifying
    await lead.convertlead()
   // expect(await lead.verifyLead_FirstName()).toContain(leaddata.firstname)
    await expect(lead.firstName_validation).toHaveText(leaddata.firstname)
    await expect(lead.lastName_validation).toHaveText(leaddata.lastname)
    await expect(lead.company_validation).toHaveText(leaddata.company)



   let FName= await lead.verifyLead_FirstName()
   console.log("firstName is:",FName);

   let LName=await lead.verifyLead_LastName()
   console.log("lastname is:",LName);

   let LdName=await lead.verifyLead_CompanyName()
   console.log("Lead Company name is:",LdName);

   let LeadHeaderText= await lead.VerifyheaderText_Leadpage()
   console.log("Laed Headed Text is:",LeadHeaderText)

   let sourceoptions=await lead.getLeadSourceOptions()
   console.log(sourceoptions)
   
   //to get all options from dropdown
   console.log("Leadsource")
   await printOptions(lead.salutationtype)

   console.log("Industry")
   await printOptions(lead.industry)

   console.log("Leadstatus")
   await printOptions(lead.leadstatus)

   let logout=new logoutpage(page)
    await logout.signout()

})
