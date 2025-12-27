# CipherDrive Smart Contract

A privacy-preserving decentralized file metadata storage smart contract built with Fully Homomorphic Encryption (FHE)
technology, enabling secure storage and management of encrypted file records on-chain without revealing sensitive
information.

## Overview

CipherDrive is a cutting-edge smart contract that combines Fully Homomorphic Encryption (FHE) with blockchain technology
to provide unparalleled privacy for file metadata management. Unlike traditional storage solutions where metadata is
visible on-chain, this contract ensures that even the file hash and encryption keys remain completely confidential
through advanced cryptographic techniques.

The contract demonstrates a novel multi-layer encryption architecture where encrypted metadata is stored on-chain using
Zama's FHEVM (Fully Homomorphic Encryption Virtual Machine) protocol.

## The Problem We Solve

### Current Challenges in Decentralized Storage

1. **Metadata Leakage**: Traditional blockchain storage solutions expose file hashes, timestamps, and ownership data
   publicly on-chain, compromising user privacy
2. **Access Control Limitations**: Conventional encryption requires decryption keys to be shared or stored insecurely
3. **Privacy vs. Verifiability Trade-off**: Users must choose between keeping data private or making it verifiable
   on-chain
4. **Centralized Key Management**: Most solutions rely on centralized key servers or complex multi-party computation

### Our Solution

CipherDrive addresses these challenges through:

- **Triple-Layer Encryption**: Files are hashed locally, encrypted with a random key, and that key is encrypted using
  FHE
- **Zero-Knowledge Storage**: Only encrypted ciphertexts are stored on-chain; plaintext data never leaves the client
- **Decentralized Privacy**: No central authority can access user data; privacy is enforced cryptographically
- **Selective Disclosure**: Users control exactly when and how to decrypt their data
- **Blockchain Verification**: All operations are verifiable on-chain while maintaining complete privacy

## Key Features

### Core Contract Features

1. **FHE-Protected Keys**: Encryption keys are protected by Fully Homomorphic Encryption, enabling computation on
   encrypted data
2. **On-Chain Privacy**: Smart contract stores only encrypted metadata, preserving user privacy
3. **Selective Decryption**: Users can decrypt their data anytime using their wallet signature
4. **Immutable Audit Trail**: All storage operations are recorded on-chain for transparency
5. **Gas Efficient**: Optimized smart contract design minimizes transaction costs

### Security Features

- **Encrypted Metadata**: Even file hashes are encrypted using AES-GCM
- **Hidden Access Patterns**: FHE ensures that even the encryption keys remain confidential
- **Access Control**: FHE permissions ensure only authorized parties can decrypt
- **Input Validation**: Comprehensive validation for all contract functions
- **Non-Repudiation**: All operations are signed with Ethereum wallets

## Technology Stack

### Smart Contract Development

- **Solidity ^0.8.24**: Latest Solidity version with improved security features
- **FHEVM by Zama**: Fully Homomorphic Encryption for Ethereum
  - `@fhevm/solidity ^0.10.0`: FHE primitives for Solidity
  - `@zama-fhe/oracle-solidity ^0.1.0`: Oracle integration for FHE operations
- **Hardhat ^2.26.0**: Ethereum development environment
  - `hardhat-deploy ^0.11.45`: Deployment management
  - `hardhat-gas-reporter ^2.3.0`: Gas usage analytics
  - `@nomicfoundation/hardhat-verify ^2.1.0`: Contract verification on Etherscan
  - `@fhevm/hardhat-plugin ^0.3.0-1`: FHEVM integration for Hardhat
- **TypeChain ^8.3.2**: TypeScript bindings for smart contracts
- **Ethers.js ^6.15.0**: Ethereum library for contract interactions

### Development Tools

- **TypeScript ~5.8.3**: Type-safe JavaScript development
- **TypeScript ESLint ^8.37.0**: Code quality and consistency
- **Prettier ^3.6.2**: Code formatting
- **Solhint ^6.0.0**: Solidity linting
- **Mocha ^11.7.1**: Test framework
- **Chai ^4.5.0**: Assertion library
- **Solidity Coverage ^0.8.16**: Test coverage reporting

## Project Structure

```
cipher-drive/
├── contracts/                      # Smart contracts
│   └── CipherDrive.sol           # Main storage contract with FHE
├── deploy/                         # Deployment scripts
│   └── deploy.ts                  # Hardhat-deploy configuration
├── tasks/                          # Custom Hardhat tasks
│   ├── accounts.ts                 # Account management utilities
│   └── cipher-drive.ts           # CipherDrive contract tasks
├── test/                           # Contract tests
│   └── CipherDrive.ts             # Comprehensive test suite
├── deployments/                   # Deployed contract artifacts
│   └── sepolia/                   # Sepolia testnet deployments
│       └── CipherDrive.json       # Deployment info
├── types/                          # TypeChain generated types
├── artifacts/                      # Compiled contract artifacts
├── cache/                          # Hardhat cache
├── hardhat.config.ts              # Hardhat configuration
├── package.json                    # Dependencies
├── tsconfig.json                   # TypeScript configuration
└── README.md                       # This file
```

## Installation and Setup

### Prerequisites

- **Node.js**: v20.0.0 or higher (required for latest features)
- **npm**: v7.0.0 or higher
- **Git**: For cloning the repository
- **Sepolia ETH**: For deploying and testing on Sepolia testnet (optional)

### Step-by-Step Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/your-username/cipher-drive.git
cd cipher-drive
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Wallet mnemonic for deployments (DO NOT commit this!)
MNEMONIC="your twelve word mnemonic phrase here"

# Optional: Private key (alternative to mnemonic)
PRIVATE_KEY="your_private_key_here"

# Infura API key for network access
INFURA_API_KEY="your_infura_api_key"

# Optional: Custom RPC URL
RPC_URL="https://your-rpc-url.com"

# Etherscan API key for contract verification
ETHERSCAN_API_KEY="your_etherscan_api_key"
```

Alternatively, use Hardhat's secure variable storage:

```bash
npx hardhat vars set MNEMONIC
npx hardhat vars set INFURA_API_KEY
npx hardhat vars set ETHERSCAN_API_KEY
```

#### 4. Compile Smart Contracts

```bash
npm run compile
```

This will:

- Compile Solidity contracts
- Generate TypeChain TypeScript bindings
- Create artifacts in `./artifacts` directory

#### 5. Run Contract Tests

```bash
npm test
```

Expected output: All tests should pass with gas reports.

## Smart Contract Documentation

### CipherDrive.sol

#### State Variables

```solidity
uint256 private _nextId = 1;                           // Auto-incrementing file ID
mapping(uint256 => FileRecord) private _files;         // ID to file metadata
mapping(address => uint256[]) private _fileIdsByOwner; // Owner to file IDs
```

#### Data Structures

**FileRecord** (Internal Storage):

```solidity
struct FileRecord {
  string filename; // Plaintext filename for UX
  bytes encryptedHash; // AES-GCM encrypted IPFS hash
  eaddress encryptedAccount; // FHE-encrypted random address
  address owner; // File owner's Ethereum address
  uint256 createdAt; // Block timestamp of storage
}
```

**FileView** (External View):

```solidity
struct FileView {
  uint256 id; // Unique identifier
  string filename; // Plaintext filename
  bytes encryptedHash; // Encrypted hash payload
  bytes32 encryptedAccount; // FHE handle as bytes32
  address owner; // Owner address
  uint256 createdAt; // Timestamp
}
```

#### Core Functions

**storeFile()**

- **Access**: Public
- **Parameters**:
  - `filename`: User-facing name (plaintext)
  - `encryptedHash`: AES-GCM ciphertext of IPFS hash
  - `encryptedAccountHandle`: FHE-encrypted random address
  - `encryptedAccountProof`: Zama proof for FHE import
- **Returns**: Unique file ID
- **Emits**: `FileStored(id, owner, filename)`
- **Gas**: ~150,000 - 200,000

**getFile()**

- **Access**: Public view
- **Parameters**: File ID
- **Returns**: FileView struct
- **Reverts**: `FileNotFound()` if ID doesn't exist

**getFiles()**

- **Access**: Public view
- **Parameters**: Account address
- **Returns**: Array of all FileView records for that account
- **Note**: No pagination (consider adding for production)

#### Security Features

1. **Input Validation**:
   - Filename cannot be empty
   - Encrypted hash cannot be empty
   - FHE proof must be valid

2. **Access Control**:
   - Only owner can decrypt (enforced by `FHE.allow()`)
   - Decryption requires valid signature

3. **Data Privacy**:
   - Sensitive data never stored in plaintext
   - FHE operations are verifiable on-chain

#### Gas Optimization

- Uses `calldata` for input parameters
- Minimal storage writes
- Efficient mapping structures
- No loops in write operations (except in array push)

## Hardhat Configuration

### Networks

The project is configured for the following networks:

- **hardhat**: Local development network (default)
- **anvil**: Local Anvil network
- **sepolia**: Sepolia testnet

### Available Scripts

```bash
# Compile contracts
npm run compile

# Run tests
npm test

# Run tests with coverage
npm run coverage

# Run tests on Sepolia
npm run test:sepolia

# Lint Solidity code
npm run lint:sol

# Lint TypeScript code
npm run lint:ts

# Format code
npm run prettier:write

# Check code formatting
npm run prettier:check

# Start local Hardhat node
npm run chain

# Deploy to localhost
npm run deploy:localhost

# Deploy to Sepolia
npm run deploy:sepolia

# Verify contract on Etherscan
npm run verify:sepolia
```

## Hardhat Tasks

### Account Management

```bash
# List all accounts
npx hardhat accounts

# Get account balance
npx hardhat accounts --account <index>
```

### CipherDrive Contract Tasks

```bash
# Get deployed contract address
npx hardhat storage:address

# Store encrypted file metadata
npx hardhat storage:store \
  --filename "document.pdf" \
  --hash "0x..." \
  --address "0x..." \
  --contract "0x..." # optional

# List files for an address
npx hardhat storage:list \
  --owner "0x..." # optional, defaults to signer[0]
  --contract "0x..." # optional
```

## Testing

### Test Coverage

The test suite covers:

1. **Basic Storage Operations**
   - ✅ Storing encrypted metadata
   - ✅ Emitting correct events
   - ✅ Retrieving single file
   - ✅ Retrieving all user files

2. **Edge Cases**
   - ✅ Empty filename rejection
   - ✅ Empty hash rejection
   - ✅ Non-existent file query
   - ✅ Multiple files per user
   - ✅ User isolation (Alice can't see Bob's files)

3. **FHE Operations**
   - ✅ Encrypting addresses
   - ✅ FHE proof validation
   - ✅ Permission grants

### Running Tests

```bash
# Run all tests
npm test

# Run with gas reporting
npm test

# Run with coverage
npm run coverage

# Run on Sepolia (integration test)
npm run test:sepolia
```

### Test Output Example

```
  CipherDrive
    ✓ stores encrypted metadata for the caller (185ms)
    ✓ lists all files for an owner (234ms)
    ✓ reverts when filename or hash is empty (98ms)
    ✓ reverts when requesting an unknown file (45ms)

  4 passing (1.2s)
```

## Deployment

### Local Deployment

For development and testing:

```bash
# Terminal 1: Start local FHEVM node
npm run chain

# Terminal 2: Deploy contracts
npm run deploy:localhost
```

The contract will be deployed to `http://localhost:8545` and the address will be saved in
`deployments/localhost/CipherDrive.json`.

### Sepolia Testnet Deployment

#### Prerequisites

1. Get Sepolia ETH from a faucet:
   - [Alchemy Sepolia Faucet](https://sepoliafaucet.com/)
   - [Infura Sepolia Faucet](https://www.infura.io/faucet/sepolia)

2. Configure environment variables (see Installation section)

#### Deploy

```bash
npm run deploy:sepolia
```

The deployment information will be saved in `deployments/sepolia/CipherDrive.json`.

#### Verify Contract

```bash
npm run verify:sepolia
```

Or manually:

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS>
```

## Development Workflow

### 1. Make Changes to Contract

Edit `contracts/CipherDrive.sol`:

```solidity
// Add your new function
function newFunction() external {
  // Implementation
}
```

### 2. Compile

```bash
npm run compile
```

This will automatically generate TypeChain types.

### 3. Write Tests

Add tests in `test/CipherDrive.ts`:

```typescript
it("should do something", async function () {
  // Test implementation
});
```

### 4. Run Tests

```bash
npm test
```

### 5. Lint and Format

```bash
npm run lint
npm run prettier:write
```

### 6. Deploy Locally

```bash
npm run chain  # Terminal 1
npm run deploy:localhost  # Terminal 2
```

### 7. Test with Hardhat Tasks

```bash
npx hardhat storage:address
npx hardhat storage:list
```

## Security Considerations

### Threat Model Protection

- **Blockchain Observer**: Cannot see file hashes or encryption keys (all encrypted)
- **Malicious Relayer**: Cannot access data without user signature; all operations are verifiable
- **Contract Compromise**: Encrypted data remains secure; keys are FHE-protected
- **Network Eavesdropper**: All sensitive data is encrypted end-to-end
- **Unauthorized Access**: Only the owner can decrypt their files (enforced by FHE permissions)

### Security Guarantees

1. **Confidentiality**: File hashes are encrypted with AES-256-GCM
2. **Integrity**: GCM provides authenticated encryption; tampering is detected
3. **Access Control**: FHE permissions ensure only authorized parties can decrypt
4. **Non-Repudiation**: All operations are signed with Ethereum wallets
5. **Forward Secrecy**: Each file uses a unique random encryption key

### Best Practices

- Always test contracts thoroughly before deployment
- Use Hardhat's gas reporter to optimize gas costs
- Run coverage reports to ensure comprehensive testing
- Verify contracts on Etherscan for transparency
- Keep private keys and mnemonics secure (never commit to git)

## Troubleshooting

### Common Issues

**Issue**: `Module '"../types"' has no exported member 'CipherDrive'`

**Solution**: Run `npm run compile` to generate TypeChain types.

**Issue**: `FHEVM is not initialized`

**Solution**: Make sure you're using the FHEVM-enabled Hardhat network. For local testing, use `npm run chain`.

**Issue**: Tests fail on Sepolia

**Solution**: FHEVM tests require a mock environment. Use `npm test` for local testing with the mock FHEVM.

**Issue**: Deployment fails with "insufficient funds"

**Solution**: Ensure your deployer account has sufficient ETH for gas fees.

## Contributing

We welcome contributions from the community! Here's how you can help:

### Ways to Contribute

1. **Bug Reports**: Open an issue with detailed reproduction steps
2. **Feature Requests**: Suggest new features or improvements
3. **Code Contributions**: Submit pull requests for bug fixes or features
4. **Documentation**: Improve README, add tutorials, or write guides
5. **Testing**: Add test cases or report test failures
6. **Security**: Responsible disclosure of security issues

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Make** your changes and add tests
4. **Test** thoroughly: `npm test && npm run lint`
5. **Commit** with clear messages: `git commit -m 'Add amazing feature'`
6. **Push** to your fork: `git push origin feature/amazing-feature`
7. **Open** a Pull Request with a detailed description

### Code Standards

- **TypeScript**: Strict mode enabled, no `any` types
- **Solidity**: Follow best practices, use latest version
- **Testing**: Maintain >90% coverage
- **Comments**: Document complex logic and public APIs
- **Style**: Use Prettier for formatting, ESLint for linting

## License

This project is licensed under the **BSD-3-Clause-Clear License**.

See the [LICENSE](LICENSE) file for full legal text.

## Acknowledgments

### Technology Partners

- **Zama**: For pioneering Fully Homomorphic Encryption for Ethereum
- **Ethereum Foundation**: For blockchain infrastructure
- **Infura**: For reliable node access

### Open Source Projects

This project builds upon:

- [FHEVM by Zama](https://github.com/zama-ai/fhevm)
- [Hardhat](https://hardhat.org/)
- [Ethers.js](https://docs.ethers.org/)

### Community

Special thanks to all contributors, testers, and users who make this project possible.

## Support and Contact

### Getting Help

- **Documentation**: This README and inline code comments
- **GitHub Issues**: [Report bugs or request features](https://github.com/your-username/cipher-drive/issues)
- **Discussions**: [Community forum](https://github.com/your-username/cipher-drive/discussions)

### Useful Links

- **Zama Documentation**: https://docs.zama.ai/fhevm
- **FHEVM Hardhat Plugin**: https://docs.zama.ai/protocol/solidity-guides/development-guide/hardhat
- **Ethereum Development**: https://ethereum.org/developers
- **Sepolia Faucet**: https://sepoliafaucet.com/

---

**Built with privacy-first principles using cutting-edge Fully Homomorphic Encryption technology.**

_Empowering users to own their data through cryptography, not trust._
