import { useState, useEffect, useContext } from "react";
import Web3Context from "../../context/Web3Context";
import { ethers } from "ethers";

const RewardRate = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const [rewardRate, setRewardRate] = useState("0");

  useEffect(() => {
    const fetchRewardRate = async () => {
      try {
        const rewardRateWei = await stakingContract.REWARD_RATE();
        const rewardRateEth = ethers.formatUnits(rewardRateWei.toString(), 18);
        setRewardRate(parseFloat(rewardRateEth).toFixed(5));
      } catch (error) {
        console.log("Fetching Error", error);
      }
    };
    stakingContract && fetchRewardRate();
  }, [stakingContract, selectedAccount]);

  return (
    <div className="bg-gray-800/60 border border-indigo-500/30 rounded-xl p-5 shadow-md hover:shadow-indigo-500/40 transition-all duration-300">
      <h3 className="text-xl font-semibold text-indigo-400 mb-2">⚡ Reward Rate</h3>
      <p className="text-3xl font-bold text-white tracking-wide">
        {rewardRate} <span className="text-indigo-400 text-lg">tokens/sec</span>
      </p>
      <p className="text-sm text-gray-400 mt-1">Constant reward emission rate</p>
    </div>
  );
};

export default RewardRate;
