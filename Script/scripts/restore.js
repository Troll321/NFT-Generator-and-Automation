const Path = require("./path.js");
const path = require("path");
const fs = require("fs");
const getArt = require("./generate");

// restore all
// restore [index array]
var argument = process.argv[2];

const combinationJSON = JSON.parse(fs.readFileSync(Path.combinationJSON).toString("utf-8"));
const blacklistJSON = JSON.parse(fs.readFileSync(Path.blacklistJSON).toString("utf-8"));

// Handle restore
try {
    if (argument == "all") {
        Object.keys(blacklistJSON).forEach((index) => {
            const combination = combinationJSON[index];
            const outObj = getArt("manual", combination, index);
            fs.writeFileSync(path.join(Path.result, `${index}.svg`), outObj.img);
            fs.writeFileSync(path.join(Path.result, `${index}.json`), JSON.stringify(outObj.json, null, 2));

            delete blacklistJSON[index];
        });
    } else {
        argument = JSON.parse(argument);
        if (Array.isArray(argument)) {
            argument.forEach((index) => {
                const combination = combinationJSON[index];
                const outObj = getArt("manual", combination, index);
                fs.writeFileSync(path.join(Path.result, `${index}.svg`), outObj.img);
                fs.writeFileSync(path.join(Path.result, `${index}.json`), JSON.stringify(outObj.json, null, 2));

                delete blacklistJSON[index];
            });
        } else {
            throw "Invalid input";
        }
    }
    fs.writeFileSync(Path.blacklistJSON, JSON.stringify(blacklistJSON, null, 2));
} catch (err) {
    console.error(err);
}
