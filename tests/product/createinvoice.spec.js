import { test, expect } from '@playwright/test'

import { Randomnumber } from '../../utilities/randomnumber.js'

import { LoginPage } from '../../pages/login.js'
import { logoutpage } from '../../pages/logout.js'
import { org } from '../../pages/organisation.js'
import { ContactPage } from '../../pages/contact.js'
import { opportunitiesPage } from '../../pages/opportunities.js'
import { productPage } from '../../pages/product.js'
//import { InvoicePage } from '../../pages/invoice.js'

import contactTestdata from '../../testdata/contact.json'
import productTestData from '../../testdata/product.json'
import organisationTestData from '../../testdata/organisation.json'
import leadTestdata from '../../testdata/lead.json'

test("Create Invoice", async ({ page }) => {

    // Login
    let login = new LoginPage(page)
    await login.launch()
    await login.logindetail()

    // Random Data
    let randomNumber = await Randomnumber()

    let organizationName = organisationTestData.organisation_name + randomNumber
    let contactFirstName = contactTestdata.firstname + randomNumber
    let opportunityName = leadTestdata.opportunity + randomNumber
    let productName = productTestData.productname + randomNumber


    // CREATE ORGANIZATION
    let organisation = new org(page)
    await organisation.createorgnisation(organizationName)
    expect(await organisation.verify_orgname()).toContain(organizationName)

    
    // CREATE CONTACT
    let contact = new ContactPage(page)
    await contact.createContact(contactFirstName)
    expect(await contact.verifycontact_fname()).toContain(contactFirstName)

    
    // CREATE OPPORTUNITY
    let opportunity = new opportunitiesPage(page)
    await opportunity.createOpportunity(opportunityName,organizationName)
    expect(await opportunity.verifyopportunityName()).toContain(opportunityName)


    // CREATE PRODUCT
    let product = new productPage(page)
    await product.createProdPage(productName)
    expect(await product.verifyProdName()).toContain(productName)

    
    // CREATE INVOICE
    let invoice = new InvoicePage(page)
    await invoice.createInvoice(productName,contactFirstName,organizationName,opportunityName)

    
    // INVOICE VALIDATION
    expect(await invoice.verifySubject()).toContain(productName)
    expect(await invoice.verifyOrganization()).toContain(organizationName)
    expect(await invoice.verifyContact()).toContain(contactFirstName)
    expect(await invoice.verifyOpportunity()).toContain(opportunityName)
    console.log("Invoice Created Successfully")

    
    // LOGOUT
    let logout = new logoutpage(page)
    await logout.signout()
})