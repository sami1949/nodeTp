const fs = require("fs")

setTimeout(() => {
    fs.writeFile("sami.txt","Content for copying",(err)=>{
        if (err) throw err;
        console.log('file created with success');
        fs.copyFile("sami.txt","samiCopy.txt",(err)=>{
            if (err) {
                console.error("erreur",err);
                return;
            }
            console.log("file copied with success sami.txt -> samiCopy.txt");
        })
    })
}, 2000);