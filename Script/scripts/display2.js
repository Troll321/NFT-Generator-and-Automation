const Path = require("./path.js");
const path = require("path");
const fs = require("fs");
const getArt = require("./generate.js");

const combinationJSON = JSON.parse(fs.readFileSync(Path.combinationJSON).toString("utf-8"));
const blacklistJSON = JSON.parse(fs.readFileSync(Path.blacklistJSON).toString("utf-8"));
const { update } = JSON.parse(fs.readFileSync(Path.blacklistUpdatedJSON).toString("utf-8"));

if (update) {
    var globalOut = "";
    Object.keys(blacklistJSON).forEach(index => {
        const combination = combinationJSON[index];
        const outObj = getArt("manual", combination, index);

        var out = 
        `<div id="${index}" class="container" >
            <h1>Index ${index}</h1>
            ${outObj.img}
            <pre>${JSON.stringify(outObj.json, null, 2)}</pre>
            <br>
            <button id="BButton${index}" class="blacklistButton" onclick="blacklist(${index})">UnBlacklist</button>
            <br>
            <a href="#listContainer">Back to start</a>
        </div>\n`;

        globalOut += out;
    });

    fs.writeFileSync(Path.display2HTML, 
        fs.readFileSync(Path.template2HTML).toString("utf-8").replace("<!-- TEMPLATE BODY -->", globalOut)
    );
}