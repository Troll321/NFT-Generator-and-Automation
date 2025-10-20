const Path = require("./scripts/path.js");
const path = require("path");
const fs = require("fs");
const { exec, execSync } = require("child_process");
const express = require("express");
const app = express();

const base = path.resolve(__dirname, "scripts");

app.use(express.static(".."));
app.get("/", (req, res) => {
    const { update } = JSON.parse(fs.readFileSync(path.resolve(base, Path.blacklistUpdatedJSON)).toString("utf-8"));
    if (update) {
        execSync("cmd.exe /c node display.js", { cwd: base });
    }
    res.sendFile(path.resolve(base, Path.displayHTML));
    exec("cmd.exe /c " + path.resolve(base, Path.display2Bat) + " ", { cwd: base });
});

app.get("/preview_blacklist", (req, res) => {
    execSync("cmd.exe /c " + path.resolve(base, Path.display2Bat) + " ", { cwd: base });

    res.sendFile(path.resolve(base, Path.display2HTML));

    const blacklistUpdatedJSON = JSON.parse(fs.readFileSync(path.resolve(base, Path.blacklistUpdatedJSON)).toString("utf-8"));
    blacklistUpdatedJSON.update = false;
    fs.writeFileSync(path.resolve(base, Path.blacklistUpdatedJSON), JSON.stringify(blacklistUpdatedJSON, null, 2));
});

app.get("/api/blacklist", (req, res) => {
    const idArray = req.query.id.split(",");
    const blacklistJSON = JSON.parse(fs.readFileSync(path.resolve(base, Path.blacklistJSON)).toString("utf-8"));
    const blacklistUpdatedJSON = JSON.parse(fs.readFileSync(path.resolve(base, Path.blacklistUpdatedJSON)).toString("utf-8"));

    idArray.forEach((index) => {
        blacklistUpdatedJSON.update = true;
        blacklistJSON[index] = true;
        fs.unlinkSync(path.resolve(base, Path.result, `${index}.json`));
        fs.unlinkSync(path.resolve(base, Path.result, `${index}.svg`));
    });
    fs.writeFileSync(path.resolve(base, Path.blacklistJSON), JSON.stringify(blacklistJSON, null, 2));
    fs.writeFileSync(path.resolve(base, Path.blacklistUpdatedJSON), JSON.stringify(blacklistUpdatedJSON, null, 2));

    res.sendStatus(200);
});

app.get("/api/restore", (req, res) => {
    exec("cmd.exe /c " + path.resolve(base, Path.restoreBat) + ' "' + req.query.data + '"', { cwd: base });
    const blacklistUpdatedJSON = JSON.parse(fs.readFileSync(path.resolve(base, Path.blacklistUpdatedJSON)).toString("utf-8"));
    blacklistUpdatedJSON.update = true;
    fs.writeFileSync(path.resolve(base, Path.blacklistUpdatedJSON), JSON.stringify(blacklistUpdatedJSON, null, 2));

    res.sendStatus(200);
});

app.listen(3000);
