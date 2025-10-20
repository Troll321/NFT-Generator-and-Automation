// Make Sure Contracts is already uploaded
const Path = require("./path");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

const fs = require("fs");
const { ethers } = require("ethers");
const upload = require("./lib/pinata");
const { assert } = require("console");
const { ALCHEMY_API_URL, CONTRACT_ADDRESS, PRIVATE_KEY } = process.env;
const provider = new ethers.JsonRpcProvider(ALCHEMY_API_URL);
const signer = new ethers.Wallet(PRIVATE_KEY, provider);
const contract = new ethers.Contract(CONTRACT_ADDRESS, require(path.resolve(Path.contracts, "mynft.sol", "Half_Rounded_Guy.json")).abi, signer);

async function mintNFT(jsonData) {
    try {
        const tx = await contract.awardItem(signer.address, `ipfs://${(await upload(JSON.stringify(jsonData))).cid}`);

        console.log("Transaction hash:", tx.hash);
        console.log("Waiting for confirmation...");

        // Wait for transaction to be mined
        const receipt = await tx.wait();

        console.log("Transaction confirmed in block:", receipt.blockNumber);
        console.log("Gas used:", receipt.gasUsed.toString());
    } catch (err) {
        console.error(err);
    }
}

const dir = fs.readdirSync(path.resolve(Path.result));
assert(dir.length % 2 == 0);

for (let i = 0; i < dir.length; i += 2) {
    const filename = dir[i];
    const jsonContent = require(path.resolve(Path.result, filename));
    console.log("Processing #" + (i / 2 + 1));
    mintNFT(jsonContent);
}
