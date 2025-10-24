import {ethers, Contract} from "ethers";
import stakingAbi from "../ABI/stakingAbi.json"
import stakeTokenAbi from "../ABI/stakeTokenAbi.json"

export const connectWallet = async() => {
    try {
        let [signer, provider, stakingContract, stakeTokenContract, chainId] = [null, null, null, null, null];
        
        if(window.ethereum == null){
            throw new Error("MetaMask not installed");
        }
        
        const accounts = await window.ethereum.request({method: "eth_requestAccounts"});

        let chainIdHex = await window.ethereum.request({method: "eth_chainId"});
        chainId = parseInt(chainIdHex, 16);

        let selectedAccount = accounts[0];

        if(!selectedAccount){
            throw new Error("No account found");
        }

        provider = new ethers.BrowserProvider(window.ethereum);
        signer = await provider.getSigner();

        const stakingContractAddress = "0x95738D96F93Fd03D22E2459BFE2d8eC3f1419F38";
        const stakeTokenContractAddress = "0xa361bdf055242bf62a4fe1c55798632bb839a4cb";

        stakingContract = new Contract(stakingContractAddress, stakingAbi, signer);
        stakeTokenContract = new Contract(stakeTokenContractAddress, stakeTokenAbi, signer);
        
        return {provider, selectedAccount,stakeTokenContract, stakingContract, chainId};

    } catch (error) {
        console.log(error);
        throw error;
    }
}
