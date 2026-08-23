import {expect,test} from '@playwright/test'

import { LoginPage } from '../pages/login.js'
import contactTestdata from '../testdata/contact.json'
import { Randomnumber } from '../utilities/randomnumber.js'
import { ContactPage } from '../pages/contact.js'
import { logoutpage } from '../pages/logout.js'

test("Contacts",async ({page}) => {
    let login=new LoginPage(page)
    await login.launch()
    await login.logindetail()

    let RandomNumber=await Randomnumber()
    let ContactFName=contactTestdata.firstname+RandomNumber

    
    let contacts=new ContactPage(page)
    await contacts.createContact(ContactFName)
 
    //verify contact first name
    expect (await contacts.verifycontact_fname()).toContain(ContactFName) //not working

    // verify header text
    //expect (await contacts.verifyPage_Heading()).toContain(ContactFName)

    // Print Contact First Name

let actualFirstName =await contacts.verifycontact_fname()
console.log("Created Contact First Name :",actualFirstName)
expect(actualFirstName).toContain(ContactFName)



    let logout1=new logoutpage(page)
    await logout1.signout()
})


