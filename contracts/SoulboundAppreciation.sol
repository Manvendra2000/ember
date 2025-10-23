// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract SoulboundAppreciation is ERC721, Ownable {
    using Counters for Counters.Counter;
    
    Counters.Counter private tokenIdCounter;
    
    struct AppreciationMetadata {
        address sender;
        string message;
        uint256 timestamp;
    }
    
    mapping(uint256 => AppreciationMetadata) public appreciationMetadata;
    mapping(address => bool) public minters;
    
    event AppreciationMinted(
        uint256 indexed tokenId,
        address indexed recipient,
        address indexed sender,
        string message
    );
    
    constructor() ERC721("EVVM Appreciation", "EVVM") {}
    
    modifier onlyMinter() {
        require(minters[msg.sender], "Not authorized to mint");
        _;
    }
    
    function setMinter(address _minter, bool _status) external onlyOwner {
        minters[_minter] = _status;
    }
    
    function mintAppreciation(
        address recipient,
        address sender,
        string calldata message
    ) external onlyMinter returns (uint256) {
        uint256 tokenId = tokenIdCounter.current();
        tokenIdCounter.increment();
        
        _safeMint(recipient, tokenId);
        
        appreciationMetadata[tokenId] = AppreciationMetadata({
            sender: sender,
            message: message,
            timestamp: block.timestamp
        });
        
        emit AppreciationMinted(tokenId, recipient, sender, message);
        
        return tokenId;
    }
    
    function getAppreciationMetadata(uint256 tokenId)
        external
        view
        returns (AppreciationMetadata memory)
    {
        require(_exists(tokenId), "Token does not exist");
        return appreciationMetadata[tokenId];
    }
    
    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 tokenId,
        uint256 batchSize
    ) internal override {
        require(
            from == address(0) || to == address(0),
            "Soulbound: Token cannot be transferred"
        );
        super._beforeTokenTransfer(from, to, tokenId, batchSize);
    }
    
    function _burn(uint256 tokenId) internal override {
        revert("Soulbound: Token cannot be burned");
    }
    
    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
