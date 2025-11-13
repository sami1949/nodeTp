const { error } = require('console');

const fs = require('fs')
fs.writeFile("app.log",'Contenu du fichier90',(err)=>{
    if (err) throw err;
        console.log("Fichier creer: app.log");
        fs.rename("app.log","app_to_rename.log", (err)=>{
            if (err) {
                console.error("Erreur lors du renommage:", err);
                return;
            }
            console.log("Fichier renomme: app.log -> app_to_rename.log");
        });
})