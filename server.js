const express = require("express")
const app = new express()
const path = require("path")

/*
- importações de novas dependências
- importações de compontes
*/

/*
ROTAS DE API
- GET
- POST
- DELETE
- PUT
*/
/*
req = requisição 
res = resposta
*/
app.get('/', function (req, res) {
    //res.send("Olá, seja bem-vindo!!!")
    res.sendFile(path.join(__dirname, 'paginas', '/index.html'))
})

app.get('/veiculos', function (req, res) {
    //res.send("Veículos Cadastrados")
    res.sendFile(path.join(__dirname, "paginas", '/veiculos.html'))
})

app.get('/veiculo/:id', function (req, res) {
    const id = Number(req.params.id)
    //res.send("Veículo marcado: " + id)
    //res.send("Veículo selecionado: " + req.params.id)

    /*
    if (id === 1)
        res.send("Onix - 2020")
    else if (id === 2)
        res.send("HB20 - 2022")
    else if (id === 3)
        res.send("Corolla - 2023")
    else if (id === 4)
        res.send("Creta - 2020")
    else
        res.send(`Não foi encontrado o veículo com o código ${id}`)
    */

    switch (id) {
        case 1:
            res.send("Onix - 2020")
            break;
        case 2:
            res.send("HB20 - 2022")
            break;
        case 3:
            res.send("Corolla - 2023")
            break;
        case 4:
            res.send("Creta - 2020")
            break;
        default:
            res.send(`Não foi encontrado o veículo com o código ${id}`)
            break;
    }
})

app.get('/sobre', function (req, res) {
    res.sendFile(path.join(__dirname, "paginas", '/sobre.html'))
})

app.listen('3000', function () {
    console.log("Servidor rodando na porta 3000: http://localhost:3000")
})