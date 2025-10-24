import { useState, useEffect, Children, use } from "react";
import { connectWallet } from "../../utils/connectWallet";
import Web3Context from "../../context/Web3Context.jsx";
import Button from "../button/Button.jsx";
import { handleAccountChange } from "../../utils/handleAccountChange.jsx";
import { handleChainChange } from "../../utils/handleChainChange.jsx";

const Wallet = ({children}) => {
  const [state, setState] = useState({
    provider: null,
    account: null,
    stakingContract: null,
    stakeTokenContract: null,
    chainId: null,
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    window.ethereum.on("accountsChanged", () => handleAccountChange(setState));
    window.ethereum.on("chainChanged", () => handleChainChange(setState));

    return () => {
      window.ethereum.removeListener("accountsChanged", () => handleAccountChange(setState));
      window.ethereum.removeListener("chainChanged", () => handleChainChange(setState));
    };
}, []);


  const handleWallet = async () => {
    try {
      setIsLoading(true);
      const {
        provider,
        selectedAccount,
        stakingContract,
        stakeTokenContract,
        chainId,
      } = await connectWallet();
      console.log(
        "Provider:",
        provider,
        "SelectedAccount: ",
        selectedAccount,
        "stakingContract: ",
        stakingContract,
        "stakeTokenContract :",
        stakeTokenContract,
        "ChainId :",
        chainId
      );

      setState({
        provider,
        selectedAccount,
        stakingContract,
        stakeTokenContract,
        chainId,
      });
    } catch (error) {
      console.log("Error connecting wallet:", error.message);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div>
        <Web3Context.Provider value={state}>
            {children}
        </Web3Context.Provider>
        {isLoading && <p>Loading...</p>}
        <button onClick={handleWallet}>Connect wallet</button>
    </div>
  )
};
export default Wallet;

