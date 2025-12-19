const PrivateKeyProvider = require("@truffle/hdwallet-provider");
const privateKey = "8f2a55949038a9610f50fb23b5883af3b4ecb3c3bb792cbcefbd1542c692be63";
const privateKeyProvider = new PrivateKeyProvider(
  privateKey,
  "http://localhost:8545",
);

module.exports = {
  // See <http://truffleframework.com/docs/advanced/configuration>
  // for more about customizing your Truffle configuration!
  networks: {
    besuWallet: {
      provider: privateKeyProvider,
      network_id: 1337,
    },
  },
  compilers: {
    solc: {
      version: "0.8.20", // Ensure the Solidity compiler version matches your contracts
    },
  },
};