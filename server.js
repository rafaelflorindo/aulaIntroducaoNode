const express = require ("express")
const app = new express()
const path = require ("path")

app.get('/', function(req,res){
    //res.send("Olá")
    res.sendFile(path.join(__dirname, "paginas", '/index.html'))
})

app.get('/veiculos', function(req,res){
    //res.send("Lista de Veículos")
    res.sendFile(path.join(__dirname, "paginas",  '/veiculos.html'))
})

app.get('/sobre', function(req,res){
    res.sendFile(path.join(__dirname, "paginas",  '/sobre.html'))
})

app.get('/veiculo/:id', function(req,res){
    const id = req.params.id
    //res.send("Você está vendos o veículo de ID: " + id);

    if (id == 1) {
        res.send("Onix 2020");
    } else if (id == 2) {
        res.send("HB20 2022");
    } else if (id == 3) {
        res.send("Corolla 2023");
    } else {
        res.send("Veículo não encontrado");
    }
});

app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000. http://localhost:3000")
});