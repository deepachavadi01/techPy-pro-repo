export class home{
    constructor(page){
        this.Leadlink=page.locator('(//a[text()="Leads"])[1]')
        this.Organisationlink=page.locator('//a[text()="Organizations"]')
        this.Contactslink=page.locator('//a[text()="Contacts"]')
        this.Opportunitieslink=page.locator('//a[text()="Opportunities"]')
        this.Productlink=page.locator('//a[text()="Products"]')
        this.Documenntlinks=page.locator('//a[text()="Documents"]')
        this.TroubleTicketslink=page.locator('//a[text()="Trouble Tickets"]')
    }
}