export const handleChainChange = async(setState)=>{
    const chainIdHex = await window.ethereum.request({ method: 'eth_chainId' });

    const chainId = parseInt(chainIdHex, 16);
    console.log("chain id is :",chainId);
    
    setState((prevState) => ({
        ...prevState,
        chainId,
    }));
}