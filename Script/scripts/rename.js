const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

const sections = Path.sections,
json = JSON.parse(fs.readFileSync(Path.assetsIndexJSON).toString("utf-8"));

for (let l = 0; l < sections.length; l++) {
    const section = sections[l];
    const files = fs.readdirSync(path.resolve(Path.assets, section));

    // Rename each file
    files.forEach((filename)=>{
        // If already named
        if (/--/i.test(filename) && /#/i.test(filename)) {
            return ;
        }

        // Rename
        const index = json[section];
        const name = filename.split(" ")[1];
        const nF = "#" + section + "--" + index + " " + name;
        fs.renameSync(path.resolve(Path.assets, section, filename), path.resolve(Path.assets, section, nF))
        json[section]++;
    });
}
fs.writeFileSync(Path.assetsIndexJSON, JSON.stringify(json, null, 2));