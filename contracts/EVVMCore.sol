// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "./SoulboundAppreciation.sol";

contract EVVMCore is Ownable, ReentrancyGuard {
    SoulboundAppreciation public soulboundNFT;
    
    uint256 public constant DAILY_TOKEN_AMOUNT = 1;
    uint256 public constant BURN_PERIOD = 1 days;
    
    mapping(address => uint256) public lastMintTime;
    mapping(address => uint256) public dailyBalance;
    mapping(address => uint256) public totalBurned;
    mapping(address => uint256) public totalSent;
    
    struct AppreciationRecord {
        address sender;
        address recipient;
        uint256 tokenId;
        string message;
        uint256 timestamp;
    }
    
    mapping(address => AppreciationRecord[]) public receivedAppreciations;
    mapping(address => AppreciationRecord[]) public sentAppreciations;
    
    event DailyTokenMinted(address indexed user, uint256 timestamp);
    event AppreciationSent(
        address indexed sender,
        address indexed recipient,
        uint256 indexed tokenId,
        string message,
        uint256 timestamp
    );
    event TokenBurned(address indexed user, uint256 amount, uint256 timestamp);
    event SoulboundNFTMinted(
        address indexed recipient,
        uint256 indexed tokenId,
        address indexed sender
    );
    
    constructor(address _soulboundNFT) {
        soulboundNFT = SoulboundAppreciation(_soulboundNFT);
    }
    
    function claimDailyToken() external nonReentrant {
        require(
            block.timestamp >= lastMintTime[msg.sender] + BURN_PERIOD,
            "Token already claimed today"
        );
        
        lastMintTime[msg.sender] = block.timestamp;
        dailyBalance[msg.sender] = DAILY_TOKEN_AMOUNT;
        
        emit DailyTokenMinted(msg.sender, block.timestamp);
    }
    
    function sendAppreciation(
        address recipient,
        string calldata message
    ) external nonReentrant {
        require(recipient != address(0), "Invalid recipient");
        require(recipient != msg.sender, "Cannot send to yourself");
        require(dailyBalance[msg.sender] > 0, "No token available");
        require(bytes(message).length > 0, "Message cannot be empty");
        require(bytes(message).length <= 280, "Message too long");
        
        require(
            block.timestamp < lastMintTime[msg.sender] + BURN_PERIOD,
            "Token has expired"
        );
        
        dailyBalance[msg.sender] = 0;
        
        uint256 tokenId = soulboundNFT.mintAppreciation(
            recipient,
            msg.sender,
            message
        );
        
        AppreciationRecord memory record = AppreciationRecord({
            sender: msg.sender,
            recipient: recipient,
            tokenId: tokenId,
            message: message,
            timestamp: block.timestamp
        });
        
        receivedAppreciations[recipient].push(record);
        sentAppreciations[msg.sender].push(record);
        totalSent[msg.sender]++;
        
        emit AppreciationSent(msg.sender, recipient, tokenId, message, block.timestamp);
        emit SoulboundNFTMinted(recipient, tokenId, msg.sender);
    }
    
    function burnExpiredToken(address user) external onlyOwner {
        require(
            block.timestamp >= lastMintTime[user] + BURN_PERIOD,
            "Token not yet expired"
        );
        require(dailyBalance[user] > 0, "No token to burn");
        
        uint256 amount = dailyBalance[user];
        dailyBalance[user] = 0;
        totalBurned[user]++;
        
        emit TokenBurned(user, amount, block.timestamp);
    }
    
    function getReceivedAppreciations(address user)
        external
        view
        returns (AppreciationRecord[] memory)
    {
        return receivedAppreciations[user];
    }
    
    function getSentAppreciations(address user)
        external
        view
        returns (AppreciationRecord[] memory)
    {
        return sentAppreciations[user];
    }
    
    function getReceivedAppreciationCount(address user)
        external
        view
        returns (uint256)
    {
        return receivedAppreciations[user].length;
    }
    
    function getSentAppreciationCount(address user)
        external
        view
        returns (uint256)
    {
        return sentAppreciations[user].length;
    }
    
    function hasClaimedToday(address user) external view returns (bool) {
        return block.timestamp < lastMintTime[user] + BURN_PERIOD;
    }
    
    function getTimeUntilBurn(address user) external view returns (uint256) {
        uint256 burnTime = lastMintTime[user] + BURN_PERIOD;
        if (block.timestamp >= burnTime) {
            return 0;
        }
        return burnTime - block.timestamp;
    }
    
    function getDailyBalance(address user) external view returns (uint256) {
        return dailyBalance[user];
    }
}