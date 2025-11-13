const { error } = require("console"); 
const fs = require("fs").promises 
async function name() { 
    await fs.mkdir("newFolderMadeByMKDIR2",(err)=>{ 
        if (err) { console.error("erreur:",err); 
            return; 
        } 
        console.log("Create folder succesfully: "); 
    }) 
    await fs.rmdir("newFolderMadeByMKDIR2") 
    console.log("Folder deleted succesfully"); 
} 
setTimeout(() => { name() }, 2000);