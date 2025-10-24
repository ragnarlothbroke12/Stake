import { ethers } from "ethers";
import { useState, useContext, useRef } from "react";
import Web3Context from "../../context/Web3Context";
import StakingContext from "../../context/StakingContext";

const WithdrawStakeAmount = () => {
  const [transactionStatus, setTransactionStatus] = useState("");
  const { stakingContract } = useContext(Web3Context);
  const {isReload, setIsReload} = useContext(StakingContext);
  const withdrawStakeAmountRef = useRef();

  const withdrawStakeToken = async (e) => {
    e.preventDefault();
    const amount = withdrawStakeAmountRef.current.value.trim();

    if (isNaN(amount) || amount <= 0) {
      console.error("Please enter a valid positive number");
      return;
    }
    const amountToWithdraw = ethers.parseUnits(amount, 18).toString();
    try {
      const transaction = await stakingContract.withdraw(amountToWithdraw);
      setTransactionStatus("Transaction is panding...");
      setIsReload(!isReload)
      const receipt = await transaction.wait();

      if (receipt.status == 1) {
        setTransactionStatus("Transaction is Successful");
        setTimeout(() => {
          setTransactionStatus("");
        }, 5000);
        withdrawStakeAmountRef.current.value = "";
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
      <form onSubmit={withdrawStakeToken}>
        <label>Amount To Withdraw:</label>
        <input type="text" ref={withdrawStakeAmountRef}></input>
        <button onClick={withdrawStakeToken} type="submit">
          Withdraw Stake Token
        </button>
      </form>
    </div>
  );
};
export default WithdrawStakeAmount;

