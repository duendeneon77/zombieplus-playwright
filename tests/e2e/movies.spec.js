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

    await page.login.visit()
    await page.login.submit('admin@zombieplus.com', 'pwd123')
    await page.movies.isLogedIn()

    await page.movies.create(movie.title, movie.overview, movie.company, movie.release_year)

    await page.toast.containText('Cadastro realizado com sucesso! ')



})