// ignition/modules/HalfRoundedGuy.js
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

module.exports = buildModule("HalfRoundedGuyModule", (m) => {
    const halfRoundedGuy = m.contract("Half_Rounded_Guy");
    return { halfRoundedGuy };
});
