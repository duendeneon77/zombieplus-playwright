const { expect } = require('@playwright/test')

export class Login{

    constructor(page){
        this.page = page
    }

    async do(email,password,username){
        await this.visit()
        await this.submit(email,password)
        await this.isLogedIn(username)
    }

    async visit(){
        await this.page.goto('http://localhost:3000/admin/login')
        const loginForm = this.page.locator('.login-form')
        await expect(loginForm).toBeVisible()
    }

    async submit(email,password){
        await this.page.getByPlaceholder('E-mail').fill(email)
        await this.page.getByPlaceholder('Senha').fill(password)
        await this.page.getByText('Entrar').click()
    }

    
    async alertHaveText(text){
        const alert = this.page.locator('span[class$=alert]')
        //no caso acima o $ faz com que seja buscado os 
        //dois spans com classes que terminam com o texto alert
        await expect(alert).toHaveText(text)
    }

        async isLogedIn(username){
            // await this.page.waitForLoadState('networkidle')
            // //isso aqui faz com que ele espere até que todo o trafego
            // //de rede finalizar após eu fazer o login. 
            // //ou seja, só passa pro próximo step até 
            // //todo o trafego de rede terminar
            // await expect(this.page).toHaveURL(/.*admin/)
            // //expressao acima /.*admin/ dentro do // verifica
            // //  se dentro da url tem o admin
            const loggedUser = this.page.locator('.logged-user')
            await expect(loggedUser).toHaveText(`Olá, ${username}`)
        }


    
}