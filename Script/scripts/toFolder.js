const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

const files = fs.readdirSync(Path.assets);
const sections = Path.sections;

for (let l = 0; l < files.length; l++) {
    const name = files[l];

    // Check if svg files
    if (/\.svg/.test(name)) {

        // Classification
        sections.forEach((section) => {
            if (new RegExp(section, "i").test(name)) {
                fs.renameSync(path.resolve(Path.assets, name), path.resolve(Path.assets, section, name));
            }
        });
    }
}