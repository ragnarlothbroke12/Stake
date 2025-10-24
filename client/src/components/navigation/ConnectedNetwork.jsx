import { useContext } from "react";
import Web3Context from "../../context/Web3Context.jsx";

const ConnectedNetwork = () => {

    const {chainId} = useContext(Web3Context);

    return (
        <div>
            {chainId ? (
                <span>Connected Network ID: {chainId}</span>
            ) : (
                <span>No Network Connected</span>
            )} 
        </div>
    );
}
export default ConnectedNetwork;