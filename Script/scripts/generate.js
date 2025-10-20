const Path = require("./path.js");
const path = require("path");
const fs = require("fs");
const upload = require("./lib/pinata.js");

const sections = Path.sections,
    svgTemplate = `<svg width="479" height="530" viewBox="0 0 479 530" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    templateJSON = fs.readFileSync(Path.templateJSON).toString("utf-8");

async function getArt(method) {
    const jsonOut = JSON.parse(templateJSON);
    var imgOut = svgTemplate + "\n",
        strOut = "";

    // Get each section
    for (let l = 0; l < sections.length; l++) {
        const section = sections[l],
            files = fs.readdirSync(path.resolve(Path.assets, section)),
            // Get random assets
            layersInt = method == "random" ? Math.floor(Math.random() * files.length) : arguments[1][l],
            [id, name] = files[layersInt].split(" "),
            index = parseInt(id.split("--")[1]);
        var img = fs.readFileSync(path.resolve(Path.assets, section, files[layersInt])).toString("utf-8");

        // IMG Manipulation
        img = img.split(">");
        img.shift();
        img = img.join(">").split("</svg>").join("");

        // Output
        imgOut += img + "\n";
        jsonOut.attributes.push({ trait_type: section, value: name.split(".svg").join("") + " " + index });
        strOut += index;
    }

    imgOut += "\n</svg>";
    if (method == "random") {
        jsonOut.name = `HRG ${arguments[1]}`;
    } else if (method == "manual") {
        jsonOut.name = `HRG ${arguments[2]}`;
    }

    const uploadMetadata = await upload(imgOut);
    jsonOut.image += uploadMetadata.cid;

    return { img: imgOut, json: jsonOut, str: strOut };
}

function outToFile(nftJSON, json, outObj, fileindex) {
    json[fileindex] = outObj.str;
    fs.writeFileSync(path.join(Path.result, `${fileindex}.svg`), outObj.img);
    fs.writeFileSync(path.join(Path.result, `${fileindex}.json`), JSON.stringify(outObj.json, null, 2));
    fs.writeFileSync(Path.combinationJSON, JSON.stringify(json, null, 2));
    nftJSON.index++;
}

async function makeNFT(method) {
    const nftJSON = JSON.parse(fs.readFileSync(Path.nftIndexJSON).toString("utf-8"));
    if (method == "random") {
        for (let l = 0; l < arguments[1]; l++) {
            const fileindex = nftJSON.index;
            var outObj = await getArt(method, fileindex),
                json = JSON.parse(fs.readFileSync(Path.combinationJSON).toString("utf-8"));

            // Check Duplicates
            while (Object.values(json).includes(outObj.str)) {
                outObj = await getArt(method, fileindex);
            }

            outToFile(nftJSON, json, outObj, fileindex);
        }
    } else if (method == "manual") {
        const isFile = arguments[1],
            _data = arguments[2],
            emptyFile = arguments[3];

        if (isFile == "true") {
            var filePath = Path.manualInputJSON;

            // Loop over combination
            const array = JSON.parse(fs.readFileSync(filePath).toString("utf-8"));
            for (let l = 0; l < array.length; l++) {
                if (array[l].length != Path.sections.length) {
                    console.log(array[l], " This combination should have " + Path.sections.length + " arguments");
                    continue;
                }

                const fileindex = nftJSON.index;
                var outObj = await getArt(method, array[l], fileindex),
                    json = JSON.parse(fs.readFileSync(Path.combinationJSON).toString("utf-8"));

                // Check Duplicates
                if (Object.values(json).includes(outObj.str)) {
                    console.log(array[l], " This combination already taken");
                    continue;
                }

                outToFile(nftJSON, json, outObj, fileindex);
                fs.writeFileSync(Path.manualInputJSON, "[[]]");
            }

            if (emptyFile == "true") {
                fs.writeFileSync(filePath, "[[]]");
            }
        } else if (isFile == "false") {
            const data = JSON.parse(_data);

            // Loop over combination
            for (let l = 0; l < data.length; l++) {
                if (data[l].length != Path.sections.length) {
                    console.log(data[l], " This combination minimal has " + Path.sections.length + " arguments");
                    continue;
                }

                const fileindex = nftJSON.index;
                var outObj = await getArt(method, data[l], fileindex),
                    json = JSON.parse(fs.readFileSync(Path.combinationJSON).toString("utf-8"));

                // Check Duplicates
                if (Object.values(json).includes(outObj.str)) {
                    console.log(data[l], " This combination already taken");
                    continue;
                }

                outToFile(nftJSON, json, outObj, fileindex);
            }
        }
    }
    fs.writeFileSync(Path.nftIndexJSON, JSON.stringify(nftJSON, null, 2));
}

makeNFT(process.argv[2], process.argv[3], process.argv[4], process.argv[5]).then(() => {
    console.log("Process Complete!");
});

module.exports = getArt;
