import  fs from "fs/promises";
const date = new Date() ;

async function log(message) {
    try {
        console.log('Mon message');
        await fs.appendFile("app.log",message)
    } catch (error) {
        console.error('erreur', error);
    }
}

log(`${date.toLocaleString()} \n`).then(()=>{
    console.log('Mon message est bien ajouter');
})