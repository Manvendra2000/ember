const hre = require("hardhat");

async function main() {
  console.log("Deploying EVVM contracts...");

  const SoulboundAppreciation = await hre.ethers.getContractFactory(
    "SoulboundAppreciation"
  );
  const soulbound = await SoulboundAppreciation.deploy();
  await soulbound.waitForDeployment();
  const soulboundAddress = await soulbound.getAddress();
  console.log("SoulboundAppreciation deployed to:", soulboundAddress);

  const EVVMCore = await hre.ethers.getContractFactory("EVVMCore");
  const evvmCore = await EVVMCore.deploy(soulboundAddress);
  await evvmCore.waitForDeployment();
  const evvmCoreAddress = await evvmCore.getAddress();
  console.log("EVVMCore deployed to:", evvmCoreAddress);

  const tx = await soulbound.setMinter(evvmCoreAddress, true);
  await tx.wait();
  console.log("EVVMCore set as minter");

  const deploymentAddresses = {
    soulboundAppreciation: soulboundAddress,
    evvmCore: evvmCoreAddress,
    network: hre.network.name,
    timestamp: new Date().toISOString(),
  };

  const fs = require("fs");
  fs.writeFileSync(
    "./deployment.json",
    JSON.stringify(deploymentAddresses, null, 2)
  );
  console.log("Deployment addresses saved to deployment.json");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
