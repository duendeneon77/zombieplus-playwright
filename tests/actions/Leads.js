import {expect} from '@playwright/test'

export class Leads {
    //ante essa classe se chamada LandingPage
    //mas para nao ter de fazer funcionalidades por paginas
    //mudamos a pasta pages para actions. 

    constructor(page){
        this.page = page
    }

    async visit(){
        await this.page.goto('http://localhost:3000');

    }
    async openLoadModal(){
        await this.page.getByRole('button', {name: /Aperte o play/}).click()
        await expect(
            this.page.getByTestId('modal').getByRole('heading')
        ).toHaveText('Fila de espera');
        
    }
    async submitLeadForm(name, email){
        await this.page.locator('#name').fill(name)

        await this.page.getByPlaceholder('Informe seu email').fill(email)

        await this.page.getByTestId('modal')
        .getByText("Quero entrar na fila!").click()
        
    }
    async toastHaveText(message){
        const toast = this.page.locator('.toast')
        await expect(toast).toHaveText(message)
        await expect(toast).not.toBeVisible({timeout:5000})
        
    }

    async alertHaveText(target){
        await expect(this.page.locator(".alert")).toHaveText(target)
    }
}