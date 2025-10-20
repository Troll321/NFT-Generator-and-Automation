const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

const files = fs.readdirSync(Path.result);
var globalOut = "";
for (let l = 0; l < (files.length >> 1); l++) {
    try {
        const json = fs.readFileSync(path.resolve(Path.result, (l + ".json"))).toString("utf-8");
        const svg = fs.readFileSync(path.resolve(Path.result, (l + ".svg"))).toString("utf-8");

        var out = 
        `<div id="${l}" class="container" >
            <h1>Index ${l}</h1>
            ${svg}
            <pre>${json}</pre>
            <br>
            <button id="BButton${l}" class="blacklistButton" onclick="blacklist(${l})">Blacklist</button>
            <br>
            <a href="#listContainer">Back to start</a>
        </div>\n`;

        globalOut += out;
    } catch (err) {
        console.log(l, " is blacklisted")
    }
}

fs.writeFileSync(Path.displayHTML, 
    fs.readFileSync(Path.templateHTML).toString("utf-8").replace("<!-- TEMPLATE BODY -->", globalOut)
);