import { useState, useEffect, useContext } from "react";
import Web3Context from "../../context/Web3Context";
import StakingContext from "../../context/StakingContext";
import { ethers } from "ethers";

const StakedAmount = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const { isReload } = useContext(StakingContext);
  const [stakedAmount, setStakedAmount] = useState("0");

  useEffect(() => {
    const fetchStakedBalance = async () => {
      try {
        const amountStakedWei = await stakingContract.stakedBalance(selectedAccount);
        const amountStakedEth = ethers.formatUnits(amountStakedWei.toString(), 18);
        setStakedAmount(parseFloat(amountStakedEth).toFixed(2));
      } catch (error) {
        console.log("Fetching Error", error);
      }
    };
    stakingContract && fetchStakedBalance();
  }, [stakingContract, selectedAccount, isReload]);

  return (
    <div className="bg-gray-800/60 border border-green-500/30 rounded-xl p-5 shadow-md hover:shadow-green-500/40 transition-all duration-300">
      <h3 className="text-xl font-semibold text-green-400 mb-2">📊 Staked Balance</h3>
      <p className="text-3xl font-bold text-white tracking-wide">
        {stakedAmount} <span className="text-green-400 text-lg">Tokens</span>
      </p>
      <p className="text-sm text-gray-400 mt-1">Your total staked amount</p>
    </div>
  );
};

export default StakedAmount;
