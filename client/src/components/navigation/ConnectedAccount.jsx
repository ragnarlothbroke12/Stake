import { useContext } from "react";
import Web3Context from "../../context/Web3Context.jsx";

const ConnectedAccount = () => {
    
        const {selectedAccount} = useContext(Web3Context);
        return (
            <div>
                {selectedAccount ? (
                    <span>Connected: {selectedAccount}</span>
                ) : (
                    <span>No Account Connected</span>
                )}
            </div>
        );
        
}
export default ConnectedAccount;