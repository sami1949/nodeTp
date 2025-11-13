//console.log(process.env.NODE_ENV);

//const { log } = require('console');
const fs = require('fs').promises
//console.log('1, demarage de la lecture asynchrone...');
//
//const data = fs.readFileSync("app.txt", 'utf8',(err,data)=>{
//    if (err) {
//        console.error('Erreur lors de la lecture du fichier :', err);
//        return;
//    }
//
//    console.log('2. Contenu du fichier :',data)
//    console.log('3, Lecture terminee',)
//})
//
//console.log("4. Fin d'exercice");


// const fs = require('fs');
// const path = require('path');

// const data = fs.readFile("app2.txt",'utf8',(err,data2)=>{
//     console.log(data2);
// });
// const data2 = fs.readFile("app.txt",'utf8',(err,data2)=>{
//     console.log(data2);
// });
// console.log(data ,data2);

//import { promises } from "fs";

async function lireFichier() {
    console.log('1, premierement');
    const data1 = await fs.readFile("app.txt",'utf-8')
    const data2 = await fs.readFile("app2.txt",'utf-8')

    return {data1,data2}
}

lireFichier().then(({data1,data2})=>{
    console.log('2, contenu du fichier 1', data1);
    console.log('3, contenu du fichier 3', data2);
})


// async function lire() {
//     const [data,data2] = await Promise.all([
//         data=fs.readFile("app.txt",'utf-8)
//         data2=fs.readFile("app2.txt",'utf-8)
//     ])
    
// }

