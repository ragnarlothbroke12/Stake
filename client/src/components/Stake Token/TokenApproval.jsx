import { ethers } from "ethers";
import { useState, useContext, useRef } from "react";
import Web3Context from "../../context/Web3Context";

const TokenApproval = () => {
  const [transactionStatus, setTransactionStatus] = useState("");
  const { stakeTokenContract, stakingContract } = useContext(Web3Context);
  const approvedTokenRef = useRef();

  const approveToken = async (e) => {
    e.preventDefault();
    const amount = approvedTokenRef.current.value.trim();

    if (isNaN(amount) || amount <= 0) {
      console.error("Please enter a valid positive number");
      return;
    }
    const amountTOSend = ethers.parseUnits(amount, 18).toString();
    try {
      const transaction = await stakeTokenContract.approve(
        stakingContract.target,
        amountTOSend
      );
      setTransactionStatus("Transaction is panding...");

      const receipt = await transaction.wait();

      if (receipt.status == 1) {
        setTransactionStatus("Transaction is Successful");
        setTimeout(() => {
          setTransactionStatus("");
        }, 5000);
        approvedTokenRef.current.value = "";
      } else {
        setTransactionStatus("Transaction Failed.");
      }
    } catch (error) {
      console.error("Token Approval failed :", error.message);
    }
  };

  return (
    <div>
      {transactionStatus && <div> {transactionStatus}</div>}
      <form onSubmit={approveToken}>
        <label>Token Approval</label>
        <input type="text" ref={approvedTokenRef}></input>
        <button onClick={approveToken} type="submit">
          Token Approve
        </button>
      </form>
    </div>
  );
};
export default TokenApproval;
