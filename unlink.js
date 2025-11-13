const { error } = require("console");
const fs = require("fs")

setTimeout(()=>{
    fs.writeFile("app900.log","Je vais etre supprimer", (err)=>{
        if (err) throw err;
        console.log("Fichier temporaire creer rename.txt");

        setTimeout(() => {
            fs.unlink("app_to_rename.log",(err)=>{ // work only one time because it's delete the file
                if (err) {
                    console.error("erreur:",err);
                    return;
                }
                console.log("Fichier supprimer avec success");
                
            })
        }, 500);
    })
},4000)