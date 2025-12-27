import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  const deployedCipherDrive = await deploy("CipherDrive", {
    from: deployer,
    log: true,
  });

  console.log(`CipherDrive contract: `, deployedCipherDrive.address);
};
export default func;
func.id = "deploy_cipher_drive";
func.tags = ["CipherDrive"];
