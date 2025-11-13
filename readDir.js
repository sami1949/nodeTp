const { error } = require("console");

const fs = require("fs")


setTimeout(() => {
            fs.readdir("newFolderMadeByMKDIR",(err,data)=>{
                if (err) {
                    console.error("erreur:",err);
                    return;
                }
                console.log("read folder and his content: ");
                data.forEach(element => {
                    console.log(element);
                });
                
            })
}, 2000);