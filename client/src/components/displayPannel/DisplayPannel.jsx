import StakedAmount from "./StakedAmount";
import RewardRate from "./RewardRate";
import EarnedReward from "./EarnedReward";

const DisplayPannel = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StakedAmount />
      <EarnedReward />
      <RewardRate />
    </div>
  );
};

export default DisplayPannel;
