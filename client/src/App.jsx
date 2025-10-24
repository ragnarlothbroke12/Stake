// App.jsx
import React from "react";
import { StakingProvider } from "./context/StakingContext";
import Wallet from "./components/wallet/Wallet";
import TokenApproval from "./components/Stake Token/TokenApproval";
import StakeAmount from "./components/Stake Token/StakeAmount";
import WithdrawStakeAmount from "./components/Withdraw/Withdraw"
import ClaimReward from "./components/ClaimReward/ClaimReward";
import DisplayPannel from "./components/displayPannel/DisplayPannel";

import "./App.css";

function App() {
  return (
    <Wallet>
      <div className="app-container">
        <header className="app-header">
          <h1>Stake Dashboard</h1>
        </header>

        <main className="dashboard">
          <StakingProvider>
            <div className="display-section">
              <DisplayPannel />
            </div>

            <div className="stake-actions">
              <StakeAmount />
              <WithdrawStakeAmount />
            </div>
          </StakingProvider>

          <div className="token-actions">
            <TokenApproval />
            <ClaimReward />
          </div>
        </main>
      </div>
    </Wallet>
  );
}

export default App;
