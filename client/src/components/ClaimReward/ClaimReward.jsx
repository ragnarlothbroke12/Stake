import { useState, useContext, useRef } from "react";
import Web3Context from "../../context/Web3Context";

const ClaimReward = ()=>{
     const [transactionStatus, setTransactionStatus] = useState("");
    const { stakingContract } = useContext(Web3Context);

    const claimReward = async()=>{
        try {

            const transaction = await stakingContract.getReward();
            const receipt = await transaction.wait();

            setTransactionStatus("Transaction Is Panding...");

            if(receipt.status === 1){
                setTransactionStatus("Transaction Is Successful");
                setTimeout(()=>{
                    setTransactionStatus("");
                },5000)
            }else {
                setTransactionStatus("Transaction failed. Please try again..");
            }
            
        } catch (error) {

            console.error("Claim Reward Failed ",error.message);
            
        }
    }

    return (
        <>
            {transactionStatus && <div>{transactionStatus}</div>}
            <button onClick={claimReward} type="submit">Claim Reward</button>
        </>
    )
}

export default ClaimReward;