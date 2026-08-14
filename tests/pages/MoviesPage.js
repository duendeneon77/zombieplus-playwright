const { expect } = require('@playwright/test')

export class MoviesPage{

    constructor(page
    ){
        this.page = page
    }

    async isLogedIn(){
            await this.page.waitForLoadState('networkidle')
            //isso aqui faz com que ele espere até que todo o trafego
            //de rede finalizar após eu fazer o login. 
            //ou seja, só passa pro próximo step até 
            //todo o trafego de rede terminar
            await expect(this.page).toHaveURL(/.*admin/)
            //expressao acima /.*admin/ dentro do // verifica
            //  se dentro da url tem o admin
        }


    async create(title, overview,company,release_year){
        await this.page.locator('a[href$="register"]').click()
        await this.page.getByLabel('Titulo do filme').fill(title)
        await this.page.getByLabel('Sinopse').fill(overview)
        await this.page.locator('#select_company_id .react-select__indicator').click()
        // const html = await this.page.content()
        // console.log(html)
        await this.page.locator('.react-select__option').filter({hasText: company}).click()
        
        await this.page.locator('#select_year .react-select__indicator').click()
        
        await this.page.locator('.react-select__option').filter({hasText: release_year}).click()

        await this.page.getByRole('button', {name: 'Cadastrar'}).click()



    }
}