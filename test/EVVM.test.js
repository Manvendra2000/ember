const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EVVM Contracts", function () {
  let soulbound, evvmCore;
  let owner, user1, user2;

  beforeEach(async function () {
    [owner, user1, user2] = await ethers.getSigners();

    const SoulboundAppreciation = await ethers.getContractFactory(
      "SoulboundAppreciation"
    );
    soulbound = await SoulboundAppreciation.deploy();
    await soulbound.deployed();

    const EVVMCore = await ethers.getContractFactory("EVVMCore");
    evvmCore = await EVVMCore.deploy(soulbound.address);
    await evvmCore.deployed();

    await soulbound.setMinter(evvmCore.address, true);
  });

  describe("Daily Token Minting", function () {
    it("Should allow user to claim daily token", async function () {
      await evvmCore.connect(user1).claimDailyToken();
      const balance = await evvmCore.dailyBalance(user1.address);
      expect(balance).to.equal(1);
    });

    it("Should prevent claiming twice in same day", async function () {
      await evvmCore.connect(user1).claimDailyToken();
      await expect(
        evvmCore.connect(user1).claimDailyToken()
      ).to.be.revertedWith("Token already claimed today");
    });
  });

  describe("Sending Appreciation", function () {
    beforeEach(async function () {
      await evvmCore.connect(user1).claimDailyToken();
    });

    it("Should send appreciation and mint NFT", async function () {
      const message = "You are awesome!";
      await evvmCore
        .connect(user1)
        .sendAppreciation(user2.address, message);

      const balance = await soulbound.balanceOf(user2.address);
      expect(balance).to.equal(1);
    });

    it("Should burn ephemeral token after sending", async function () {
      await evvmCore
        .connect(user1)
        .sendAppreciation(user2.address, "Great work!");

      const balance = await evvmCore.dailyBalance(user1.address);
      expect(balance).to.equal(0);
    });

    it("Should prevent sending without token", async function () {
      await expect(
        evvmCore
          .connect(user2)
          .sendAppreciation(user1.address, "Hello!")
      ).to.be.revertedWith("No token available");
    });
  });

  describe("Soulbound NFT", function () {
    beforeEach(async function () {
      await evvmCore.connect(user1).claimDailyToken();
      await evvmCore
        .connect(user1)
        .sendAppreciation(user2.address, "You rock!");
    });

    it("Should prevent NFT transfer", async function () {
      const tokenId = 0;
      await expect(
        soulbound
          .connect(user2)
          .transferFrom(user2.address, user1.address, tokenId)
      ).to.be.revertedWith("Soulbound: Token cannot be transferred");
    });
  });
});
