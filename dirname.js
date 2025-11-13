import fs from "fs/promises";
import { fileURLToPath } from "url";
import path, { dirname } from "path";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

try {
    const dirPath = path.join(__dirname, 'app.txt')
    //const data = await fs.readFile(dirPath, 'utf-8')
    //console.log(data);
    console.log(dirPath);
    
    
} catch (error) {
    console.error('Erreur de lecture du fichier:', error);
}