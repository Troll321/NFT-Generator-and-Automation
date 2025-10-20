const Path = require("./path.js");
const path = require("path");
const fs = require("fs");
const getArt = require("./generate.js");

const needsUpdateArr = [];
const combinationJSON = {};
combinationJSON.combination = JSON.parse(fs.readFileSync(Path.combinationJSON.combination).toString("utf-8"));

const updatedAssetsJSON = JSON.parse(fs.readFileSync(Path.updatedAssetsJSON).toString("utf-8"));
const cmdJSON = JSON.parse(process.argv[3]);

Path.sections.forEach((section, index)=>{
    var updatedArr;
    // Validation
    if (process.argv[2] == "true") {
        updatedArr = updatedAssetsJSON[section]
    } else if (process.argv[2] == "false"){
        updatedArr = cmdJSON[index];
    }
    if (!updatedArr) {
        return ;
    }

    // Update if combination matches assets id
    updatedArr.forEach((assetsId)=>{
        Object.keys(combinationJSON.combination).forEach(index => {
            const value = combinationJSON.combination[index];
            if (value[index] == assetsId) {
                needsUpdateArr.push(index);
                delete combinationJSON.combination[index];
            }
        })
    })
})

combinationJSON.combination = JSON.parse(fs.readFileSync(Path.combinationJSON.combination).toString("utf-8"));

needsUpdateArr.forEach((index)=>{
    const outObj = getArt("manual", combinationJSON.combination[index], index);
    fs.writeFileSync(path.join(Path.result, `${index}.svg`), outObj.img);
    fs.writeFileSync(path.join(Path.result, `${index}.json`), JSON.stringify(outObj.json, null, 2));
});

const out = {};
Path.sections.forEach((section)=>{
    out[section] = null;
});

fs.writeFileSync(Path.updatedAssetsJSON, JSON.stringify(out, null, 2));