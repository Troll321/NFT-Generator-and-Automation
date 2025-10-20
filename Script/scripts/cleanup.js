const Path = require("./path.js");
const path = require("path");
const fs = require("fs");

fs.readdir(Path.result, (err, files) => {
    if (err) throw err;
  
    for (const file of files) {
      fs.unlink(path.resolve(Path.result, file), err => {
        if (err) throw err;
      });
    }
});

fs.writeFileSync(Path.combinationJSON, "{}");
fs.writeFileSync(Path.nftIndexJSON, `{ "index": 0 }`);
fs.writeFileSync(Path.blacklistUpdatedJSON, `{ "update": true }`);
