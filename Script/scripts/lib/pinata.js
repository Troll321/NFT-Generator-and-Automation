const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const { PinataSDK } = require("pinata");
const { PINATA_JWT, PINATA_GATEWAYS } = process.env;

const pinata = new PinataSDK({
    pinataJwt: PINATA_JWT,
    pinataGateway: PINATA_GATEWAYS,
});

async function upload(inpStr) {
    try {
        const upload = await pinata.upload.public.base64(Buffer.from(inpStr, "utf-8").toString("base64"));
        return upload;
    } catch (error) {
        console.error(error);
    }
    return null;
}

module.exports = upload;
