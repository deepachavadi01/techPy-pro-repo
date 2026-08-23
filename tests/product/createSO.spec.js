import {test,expect} from '@playwright/test'


import { LoginPage } from '../../pages/login.js'
import { logoutpage } from '../../pages/logout.js'

import { org } from '../../pages/organisation.js'
import { ContactPage } from '../../pages/contact.js'
import { opportunitiesPage } from '../../pages/opportunities.js'
import { productPage } from '../../pages/product.js'
import { SalesOrderPage } from '../../pages/SO.js'


import { Randomnumber } from '../../utilities/randomnumber.js'


import organisation_Testdata from '../../testdata/organisation.json'
import contactTestdata from '../../testdata/contact.json'
import productTestData from '../../testdata/product.json'
import leaddata from '../../testdata/lead.json'



test("Create Sales Order",async({page})=>{

// LOGIN

let login=new LoginPage(page)
await login.launch()
await login.logindetail()


// RANDOM DATA

let randomNumber=await Randomnumber()
let organizationName=organisation_Testdata.organisation_name+randomNumber
let contactName=contactTestdata.firstname+randomNumber
let opportunityName=leaddata.opportunity+randomNumber
let productName=randomNumber+productTestData.productname


// CREATE ORGANIZATION

let organisation=new org(page)
await organisation.createorgnisation(organizationName)
expect(await organisation.verify_orgname()).toContain(organizationName)



// CREATE CONTACT

let contact=new ContactPage(page)
await contact.createContact(contactName)
expect(await contact.verifycontact_fname()).toContain(contactName)


// CREATE OPPORTUNITY

let opportunity=new opportunitiesPage(page)
await opportunity.createOpportunity(opportunityName,organizationName)
expect(await opportunity.verifyopportunityName()).toContain(opportunityName)


// CREATE PRODUCT

let product=new productPage(page)
await product.createProdPage(productName)
expect(await product.verifyProdName()).toContain(productName)

// CREATE SALES ORDER

let salesOrder=new SalesOrderPage(page)
await salesOrder.createSalesOrder(productName,contactName,organizationName,opportunityName)


// SALES ORDER ASSERTION
expect(await salesOrder.verifySubject()).toContain(productName)
expect(await salesOrder.verifyOrganization()).toContain(organizationName)
expect(await salesOrder.verifyContact()).toContain(contactName)
expect(await salesOrder.verifyOpportunity()).toContain(opportunityName)


// LOGOUT

let logout=new logoutpage(page)
await logout.signout()
})