import {test,expect} from '@playwright/test'
import {Randomnumber} from '../utilities/randomnumber.js'

import productTestData from '../testdata/product.json'
import orgnisation_Testdata from '../testdata/organisation.json'
import leaddata from '../testdata/lead.json'
import logindata from '../testdata/login.json'
import contactTestdata from '../testdata/contact.json'

import { LoginPage } from '../pages/login.js'
import { productPage } from '../pages/product.js'
import { logoutpage } from '../pages/logout.js'
import { ContactPage } from '../pages/contact.js'
import { org } from '../pages/organisation.js'
import { opportunitiesPage } from '../pages/opportunities.js'


test("Products",async ({page}) => {
    let login=new LoginPage(page)
    await login.launch()
    await login.logindetail()

    // let RandomNumber=await Randomnumber()
    // let ProdName=RandomNumber+productTestData.productname

        //* Random number
    let RandomNumber = await Randomnumber()

    let ProdName = RandomNumber + productTestData.productname
    // let ContactFirstName = contactTestdata.firstname + RandomNumber
    // let organizationName  = orgnisation_Testdata.organisation_name + RandomNumber //! changed OrgName to  organizationName 
    // let OpportunityName = leaddata.opportunity + RandomNumber 

// // CREATE ORGANIZATION

//     let organisation = new org(page)
//     await organisation.createorgnisation(organizationName)
//     let actualOrganizationName  = await organisation.verify_orgname()
//     console.log("Organization Name:", actualOrganizationName)
//     expect(actualOrganizationName).toContain(organizationName)



//     // CREATE CONTACT

//     let Contacts = new ContactPage(page)
//     await Contacts.createContact(ContactFirstName)
//     let actualContactName = await Contacts.verifycontact_fname()
//     console.log("Contact First Name:", actualContactName)
//     expect(actualContactName).toContain(ContactFirstName)



//     // CREATE OPPORTUNITY

//     let Opportunity1 = new opportunitiesPage(page)
//     await Opportunity1.createOpportunity(OpportunityName,organizationName)  //OrgName add this here
//     let actualOpportunityName = await Opportunity1.opportunityNameText.inputValue()
//     console.log("Opportunity Name:", actualOpportunityName)
//     expect(actualOpportunityName).toContain(OpportunityName)



//     // CREATE PRODUCT

//     let Product = new productPage(page)
//     await Product.createProdPage(ProdName)


//     // Product assertion
//     let actualProdname = await Product.verifyProdName()
//     console.log("Product Name:", actualProdname)
//     expect(actualProdname).toContain(ProdName)



//     // CREATE QUOTE
//     await Product.createQuote(ProdName,ContactFirstName,organizationName, OpportunityName)



//     // QUOTE ASSERTION

//     // Quote Subject
//     let actualQuoteSubject = await Product.verifyQuoteSubject()
//     console.log("Quote Subject:", actualQuoteSubject)
//     expect(actualQuoteSubject).toContain(ProdName)


//     // Quote Organization
//     let actualQuoteOrganization = await Product.verifyQuoteOrganization()
//     console.log("Quote Organization:", actualQuoteOrganization)
//     expect(actualQuoteOrganization).toContain(organizationName)


//     // Quote Opportunity
//     let actualQuoteOpportunity = await Product.verifyQuoteOpportunity()
//     console.log("Quote Opportunity:", actualQuoteOpportunity)
//     expect(actualQuoteOpportunity).toContain(OpportunityName)
// ///! not working

//     // Quote Contact
//     let actualQuoteContact = await Product.verifyQuoteContact()
//     console.log("Quote Contact:", actualQuoteContact)
//     expect(actualQuoteContact).toContain(ContactFirstName)




    
        let Product = new productPage(page)
       await Product.createProdPage(ProdName)
    
    
        // Product assertion
        let actualProdname = await Product.verifyProdName()
        console.log("Product Name:", actualProdname)
        expect(actualProdname).toContain(ProdName)
    
        //verify header text
        let actualHeaderText=await Product.verifyHeaderText()
        console.log("Header Text is:",actualHeaderText);
        expect(actualHeaderText).toContain(ProdName)
        
        
    let logout = new logoutpage(page)
    await logout.signout()

})