const http = require("http")
const fs = require("fs")
const cors = require("cors")



const { json, buffer } = require("stream/consumers")
const port = 3000
const server = http.createServer((req,res)=>{
    if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.writeHead(200);
    res.end();
    return;
    }

    // Permettre les requêtes depuis le navigateur
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    // res.end("http://localhost/"+port+req.url+" "+req.method)
    // console.log("http://localhost/"+port+req.url+" "+req.method);
    
    if (req.url === '/') {
        res.writeHead(200, {"Content-type":'text/plain'})
        res.end("Hello world")
    }

    const user = {nom:"Dupont", prenom:"Jean"}
    if (req.url === "/api/server") {
        res.statusCode = 200
        res.setHeader('Content-type',"application/json")
        res.end(JSON.stringify(user))
    }
    

    if (req.url === "/home") {
        fs.readFile("views/index.html","utf-8",(error,data)=>{
            if (error) {
                res.statusCode = 500
                res.end("Erreur interne du serveur")
                return;
            }
            res.statusCode = 200
            res.setHeader("Content-type",'text/html')
            res.end(data)
        })
    }

    if (req.url === "/submit" && req.method === "POST") {
        let body = []
        req.on("data",(chunk)=>{
            body.push(chunk)
        }).on("end",()=>{
            body = Buffer.concat(body).toString()
            console.log('Corps de la requete :',body);
            res.statusCode = 200
            res.end("Donnee recues")
            
        })
    }
})

server.listen(port,()=>{
    console.log("Serveur demarer sur le port http://localhost:"+port);
})




