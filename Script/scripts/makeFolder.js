const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

Path.sections.forEach((section)=>{
    const sectionPath = path.resolve(Path.assets, section);
    if (!fs.existsSync(sectionPath)) {
        fs.mkdirSync(sectionPath);
    }
})