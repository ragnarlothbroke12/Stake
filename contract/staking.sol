// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

contract Staking is ReentrancyGuard {

    IERC20 public s_StakingToken;
    IERC20 public s_RewardToken;

    uint256 public constant REWARD_RATE = 10; // tokens per second (example)
    uint256 public totalStakedToken;
    uint256 public rewardPerTokenStored;
    uint256 public lastUpdateTime;

    mapping(address => uint256) public stakedBalance;
    mapping(address => uint256) public rewards;
    mapping(address => uint256) public userRewardPerTokenPaid;

    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event RewardPaid(address indexed user, uint256 reward);

    constructor(address stakingToken, address rewardToken) {
        require(stakingToken != address(0), "Invalid staking token");
        require(rewardToken != address(0), "Invalid reward token");
        s_StakingToken = IERC20(stakingToken);
        s_RewardToken = IERC20(rewardToken);
        lastUpdateTime = block.timestamp;
    }

    // ----------------------
    // VIEW FUNCTIONS
    // ----------------------
    function rewardPerToken() public view returns (uint256) {
        if (totalStakedToken == 0) {
            return rewardPerTokenStored;
        }
        uint256 timePassed = block.timestamp - lastUpdateTime;
        uint256 reward = (timePassed * REWARD_RATE * 1e18) / totalStakedToken;
        return rewardPerTokenStored + reward;
    }

    function earned(address account) public view returns (uint256) {
        uint256 calculatedReward = 
            ((stakedBalance[account] * (rewardPerToken() - userRewardPerTokenPaid[account])) / 1e18)
            + rewards[account];
        return calculatedReward;
    }

    // ----------------------
    // STAKING FUNCTIONS
    // ----------------------
    function stake(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Amount must be greater than zero");
        totalStakedToken += amount;
        stakedBalance[msg.sender] += amount;
        emit Staked(msg.sender, amount);
        bool success = s_StakingToken.transferFrom(msg.sender, address(this), amount);
        require(success, "Stake transfer failed");
    }

    function withdraw(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "Amount must be greater than zero");
        require(stakedBalance[msg.sender] >= amount, "Insufficient staked balance");
        totalStakedToken -= amount;
        stakedBalance[msg.sender] -= amount;
        emit Withdrawn(msg.sender, amount);
        bool success = s_StakingToken.transfer(msg.sender, amount);
        require(success, "Withdraw transfer failed");
    }

    function getReward() external nonReentrant updateReward(msg.sender) {
        uint256 reward = rewards[msg.sender];
        require(reward > 0, "No rewards to claim");
        rewards[msg.sender] = 0;
        emit RewardPaid(msg.sender, reward);
        bool success = s_RewardToken.transfer(msg.sender, reward);
        require(success, "Reward transfer failed");
    }

    // ----------------------
    // MODIFIER
    // ----------------------
    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateTime = block.timestamp;
        rewards[account] = earned(account);
        userRewardPerTokenPaid[account] = rewardPerTokenStored;
        _;
    }
}


// rewardToken :-0xff0E6074dc14f903F6BAB00529bF82e4B2B17c84
// stackedToken :- 0xa361bdf055242bf62a4fe1c55798632bb839a4cb
// staking :- 0x95738D96F93Fd03D22E2459BFE2d8eC3f1419F38
