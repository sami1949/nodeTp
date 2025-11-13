const fs = require("fs").promises

async function makeDir() {
    try {
        await fs.mkdir("newFolderMadeByMKDIR")
        console.log("new Folder");
    } catch (error) {
        if (error.code == "EEXIST" /* OR USING THIS error.errno == -4075 */) {
            console.log("folder already exist:");
        }else{
            console.error("error",error);
        }
    }
}
setTimeout(() => 
    makeDir()
, 2000);