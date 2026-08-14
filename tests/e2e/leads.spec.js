const { test, expect } =require('../support') ;

const {faker} = require('@faker-js/faker')

test('deve cadastrar um lead na fila de espera', async ({ page }) => {
  
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()
  
  await page.landing.visit()

  await page.landing.openLoadModal()


  await page.landing.submitLeadForm(leadName, leadEmail)

  const message = "Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!"
  await page.toast.containText(message)

  //VISIT
  // await page.goto('http://localhost:3000');

  //await page.click('//button[text()="Aperte o play... se tiver coragem"]')
  //ou:
  //await page.getByRole('button', {name: "Aperte o play... se tiver coragem"}).click()
  //ou


  //OPEN LEAD MODAL
  // await page.getByRole('button', {name: /Aperte o play/}).click()
  //trocando o "" por // voce pode escolher uma parte relevante do que esta escrito
  //ao inves de tudooo o que está escrito. 
//   await expect(
//   page.getByTestId('modal').getByRole('heading')
// ).toHaveText('Fila de espera');
  //"ai em cima diz: 
  // espero que o tituto do elemento modal tenha o texto fila de espera"
  //o heading serve pra achar do h1 até o h6 por exemplo :) 


  //SUBMIT LEAD FORM
  // await page.locator('#name').fill('Fernando Papito')
  //ou
  //await page.locator('input[placeholder="Seu nome completo"]').fill('Fernando Papito')
  //ou 
  //await page.getByPlaceholder('Seu nome completo').fill('Fernando Papito')
  // await page.getByPlaceholder('Informe seu email').fill('papito@yahoo.com')

  // await page.getByTestId('modal')
  // .getByText("Quero entrar na fila!").click()
  //playwright, busque o modal e pegue o elemento que tem o texto quero entrar na fila
  
  // await page.getByText('Seus dados conosco').click()
  // const content = await page.content()
  // console.log(content)
  
  //TOAST HAVE TEXT
  // const message = "Agradecemos por compartilhar seus dados conosco. Em breve, nossa equipe entrará em contato!"
  // await expect(page.locator(".toast")).toHaveText(message)

  // await expect(page.locator('.toast')).toBeHidden({timeout:5000})
  //isso faz com que o elemento tenha de ter estado visivel por até cinco segundos no maximo. 


  // await page.waitForTimeout(5000)
});

test('não deve cadastrar um lead quando o e-mail ja existe', async ({ page, request}) => {
  
  const leadName = faker.person.fullName()
  const leadEmail = faker.internet.email()
  
  const newLead = await request.post('http://localhost:3333/leads', {
    data:{
      name: leadName,
      email: leadEmail
    }
  })

  expect(newLead.ok()).toBeTruthy()
  //o newLead é o resultado que pegamos do devTools
  //que se trata do endpoint ao fazer o post no site 
  //zombieplus, e o expect .ok é o resultado da requisição
  //eu poderia só ter duplicado: 
  // await landingPage.visit()
  // await landingPage.openLoadModal()
  // await landingPage.submitLeadForm(leadName, leadEmail)
  //mas assim fica mais robusto.
  await page.landing.visit()
  await page.landing.openLoadModal()
  await page.landing.submitLeadForm(leadName, leadEmail)

  
  const message = "O endereço de e-mail fornecido já está registrado em nossa fila de espera."
  await page.toast.containText(message)
})

test('não deve cadastrar quando o email é incorreto', async ({ page }) => {
  
  await page.landing.visit()

  await page.landing.openLoadModal()

  await page.landing.submitLeadForm("Fernando Papito", "email incorreto")

  
  await page.landing.alertHaveText('Email incorreto')


});


test('não deve cadastrar com nome nao preenchido', async ({ page }) => {
  
  
  await page.landing.visit()

  await page.landing.openLoadModal()

  await page.landing.submitLeadForm("", "papito@yahoo.com")

  
  await page.landing.alertHaveText('Campo obrigatório')


});

test('não deve cadastrar com email nao preenchido', async ({ page }) => {
  
  await page.landing.visit()

  await page.landing.openLoadModal()

  await page.landing.submitLeadForm("Fernando Papito", "")

  
  await page.landing.alertHaveText('Campo obrigatório')


});
test('não deve cadastrar quando nenhum dos campos é preenchido', async ({ page }) => {
  
  await page.landing.visit()

  await page.landing.openLoadModal()

  await page.landing.submitLeadForm("", "")

  await page.landing.alertHaveText(["Campo obrigatório", "Campo obrigatório"])
  
});


