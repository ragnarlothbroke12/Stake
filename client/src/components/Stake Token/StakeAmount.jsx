import { ethers } from "ethers";
import { useState, useContext, useRef } from "react";
import Web3Context from "../../context/Web3Context";
import StakingContext from "../../context/StakingContext";

const StakeAmount = () => {
  const [transactionStatus, setTransactionStatus] = useState("");
  const { stakingContract } = useContext(Web3Context);
  const {isReload,setIsReload} = useContext(StakingContext);
  const stakeAmountRef = useRef();

  const stakeToken = async (e) => {
    e.preventDefault();
    const amount = stakeAmountRef.current.value.trim();

    if (isNaN(amount) || amount <= 0) {
      console.error("Please enter a valid positive number");
      return;
    }
    const amountTOStake = ethers.parseUnits(amount, 18).toString();
    try {
      const transaction = await stakingContract.stake(amountTOStake);
      setTransactionStatus("Transaction is panding...");

      const receipt = await transaction.wait();

      if (receipt.status == 1) {
        setTransactionStatus("Transaction is Successful");
        setIsReload(!isReload);
        setTimeout(() => {
          setTransactionStatus("");
        }, 5000);
        stakeAmountRef.current.value = "";
      } else {
        setTransactionStatus("Transaction Failed.");
      }
    } catch (error) {
      console.error("Staking failed :", error.message);
    }
  };

  return (
    <div>
      {transactionStatus && <div> {transactionStatus}</div>}
      <form onSubmit={stakeToken}>
        <label>Amount To Stake:</label>
        <input type="text" ref={stakeAmountRef}></input>
        <button onClick={stakeToken} type="submit">
          Stake
        </button>
      </form>
    </div>
  );
};
export default StakeAmount;
