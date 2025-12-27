import "@fhevm/hardhat-plugin";
import "@nomicfoundation/hardhat-chai-matchers";
import "@nomicfoundation/hardhat-ethers";
import "@nomicfoundation/hardhat-verify";
import "@typechain/hardhat";
import "hardhat-deploy";
import "hardhat-gas-reporter";
import type { HardhatUserConfig } from "hardhat/config";
import "solidity-coverage";

import * as dotenv from "dotenv";
dotenv.config();

import "./tasks/accounts";
import "./tasks/cipher-drive";

const MNEMONIC: string = process.env.MNEMONIC ?? "";
const RPC_URL: string = process.env.RPC_URL ?? "";
const INFURA_API_KEY: string = process.env.INFURA_API_KEY ?? "";
const PRIVATE_KEY: string = process.env.PRIVATE_KEY ?? "";
const ETHERSCAN_API_KEY: string = process.env.ETHERSCAN_API_KEY ?? "";

if (
  process.env.HARDHAT_NETWORK === "sepolia" ||
  (process.argv.includes("--network") && process.argv.includes("sepolia"))
) {
  if (!INFURA_API_KEY && !RPC_URL) {
    console.warn("⚠️  WARNING: Neither INFURA_API_KEY nor RPC_URL is set. Using public RPC endpoint.");
    console.warn("   For better reliability, set INFURA_API_KEY or RPC_URL in your .env file or hardhat vars.");
  }
  if (!PRIVATE_KEY && !MNEMONIC) {
    console.warn(
      "⚠️  WARNING: Neither PRIVATE_KEY nor MNEMONIC is set. Deployment will fail without a deployer account.",
    );
    console.warn("   Set PRIVATE_KEY using: npx hardhat vars set PRIVATE_KEY");
    console.warn("   Or set MNEMONIC using: npx hardhat vars set MNEMONIC");
  }
}

const config: HardhatUserConfig = {
  defaultNetwork: "hardhat",
  namedAccounts: {
    deployer: 0,
  },
  etherscan: {
    apiKey: {
      sepolia: ETHERSCAN_API_KEY,
    },
  },
  gasReporter: {
    currency: "USD",
    enabled: process.env.REPORT_GAS ? true : false,
    excludeContracts: [],
  },
  networks: {
    hardhat: {
      accounts: {
        mnemonic: MNEMONIC,
      },
      chainId: 31337,
    },
    anvil: {
      accounts: {
        mnemonic: MNEMONIC,
        path: "m/44'/60'/0'/0/",
        count: 10,
      },
      chainId: 31337,
      url: "http://localhost:8545",
    },
    sepolia: {
      ...(PRIVATE_KEY
        ? { accounts: [PRIVATE_KEY] }
        : {
            accounts: {
              mnemonic: MNEMONIC,
              path: "m/44'/60'/0'/0/",
              count: 10,
            },
          }),
      chainId: 11155111,
      url: INFURA_API_KEY
        ? `https://sepolia.infura.io/v3/${INFURA_API_KEY}`
        : RPC_URL || "https://ethereum-sepolia-rpc.publicnode.com",
    },
  },
  paths: {
    artifacts: "./artifacts",
    cache: "./cache",
    sources: "./contracts",
    tests: "./test",
  },
  solidity: {
    version: "0.8.27",
    settings: {
      metadata: {
        bytecodeHash: "none",
      },
      optimizer: {
        enabled: true,
        runs: 800,
      },
      evmVersion: "cancun",
    },
  },
  typechain: {
    outDir: "types",
    target: "ethers-v6",
  },
};

export default config;
