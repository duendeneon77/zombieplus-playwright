const {test} = require("../support")

const data = require('../support/fixtures/movies.json')

const {executeSQL} = require('../support/database')

// const {LoginPage}=require('../pages/LoginPage')
// const {Toast}=require('../pages/Components')
// const {MoviesPage}=require('../pages/MoviesPage')

// let loginPage
// let toast
// let moviesPage

// test.beforeEach(({page})=>{
//     loginPage = new LoginPage(page)
//     toast = new Toast(page)
//     moviesPage= new MoviesPage(page)
// })



test('deve poder cadastrar um novo filme', async ({page})=>{
    //devo estar logado

    const movie = data.create

    await executeSQL(`DELETE from movies WHERE title = '${movie.title}';`)

    
    await page.login.do('admin@zombieplus.com', 'pwd123','Admin')
    

    await page.movies.create(movie.title, movie.overview, movie.company, movie.release_year)

    await page.toast.containText('Cadastro realizado com sucesso! ')

    // await page.goto('https://google.com')
    // await page.waitForTimeout(1000)


})

test('não deve cadastrar quando os campos obrigatórios não são preenchidos',async({page})=>{
    
    
    await page.login.do('admin@zombieplus.com', 'pwd123','Admin')
    
    await page.movies.goForm()
    await page.movies.submit()
    await page.movies.alertHaveText(['Por favor, informe o título.',
        'Por favor, informe a sinopse.', 
        'Por favor, informe a empresa distribuidora.',
        'Por favor, informe o ano de lançamento.'])


})