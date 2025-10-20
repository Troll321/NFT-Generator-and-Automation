const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

Path.sections.forEach((section)=>{
    fs.readdir(path.resolve(Path.assets, section), (err, files) => {
        if (err) throw err;
      
        for (const file of files) {
          fs.unlink(path.resolve(Path.assets, section, file), err => {
            if (err) throw err;
          });
        }
    });
})

if (process.argv[2] == "true") {
    Path.sections.forEach((section)=>{
        fs.rmdirSync(path.resolve(Path.assets, section));
    })
}

const out = {};
const out2 = {};
Path.sections.forEach((section)=>{
    out[section] = 0;
    out2[section] = null;
});

fs.writeFileSync(Path.assetsIndexJSON, JSON.stringify(out, null, 2));
fs.writeFileSync(Path.updatedAssetsJSON, JSON.stringify(out2, null, 2));