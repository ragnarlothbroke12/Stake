import { useState, useEffect, useContext } from "react";
import Web3Context from "../../context/Web3Context";
import { ethers } from "ethers";

const EarnedReward = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const [earnedAmount, setEarnedAmount] = useState("0");

  useEffect(() => {
    const fetchEarnedReward = async () => {
      try {
        const amountEarnedWei = await stakingContract.earned(selectedAccount);
        const amountEarnedEth = ethers.formatUnits(amountEarnedWei.toString(), 18);
        const roundedReward = parseFloat(amountEarnedEth).toFixed(3);
        setEarnedAmount(roundedReward);
      } catch (error) {
        console.log("Fetching Error", error);
      }
    };
    const interval = setInterval(() => {
      stakingContract && fetchEarnedReward();
    }, 20000);
    return () => clearInterval(interval);
  }, [stakingContract, selectedAccount]);

  return (
    <div className="bg-gray-800/60 border border-cyan-500/30 rounded-xl p-5 shadow-md hover:shadow-cyan-500/40 transition-all duration-300">
      <h3 className="text-xl font-semibold text-cyan-400 mb-2">💎 Earned Reward</h3>
      <p className="text-3xl font-bold text-white tracking-wide">
        {earnedAmount} <span className="text-cyan-400 text-lg">Tokens</span>
      </p>
      <p className="text-sm text-gray-400 mt-1">Auto-updating every 20s</p>
    </div>
  );
};

export default EarnedReward;
