import { expect,test } from "@playwright/test";

import logindata from '../testdata/login.json'
import orgnisation_Testdata from '../testdata/organisation.json'
import { org } from "../pages/organisation.js";
import { LoginPage } from "../pages/login.js";
import { logoutpage } from "../pages/logout.js";
import { Randomnumber } from "../utilities/randomnumber.js";

test("Oraganisation",async ({page}) => {
    let login=new LoginPage(page)
    await login.launch()
    await login.logindetail()
     
    let randomnumber=await Randomnumber()
    let organizationName =orgnisation_Testdata.organisation_name+randomnumber

    let organisation=new org(page)
    await organisation.createorgnisation(organizationName )

    // Ensure the current page is ready
    await expect(organisation.validate_headertext).toBeVisible();

    //verify org name
   // expect (await organisation.verify_orgname()).toContain(organizationName)

    //print org name

let actualOrganizationName =await organisation.verify_orgname()
console.log("Created Organization Name :",actualOrganizationName)
expect(actualOrganizationName).toContain(organizationName)
 
})