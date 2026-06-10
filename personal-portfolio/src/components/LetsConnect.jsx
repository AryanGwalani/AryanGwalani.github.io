import styles from "../style";
import { arrowUp } from "../assets";
import { callToAction } from "../constants";

const LetsConnect = () => {
  return (
    <div
      className={`${styles.flexCenter} w-[140px] h-[140px] rounded-full bg-[#3D2B1F] p-[2px] cursor-pointer hover:bg-[#5C4033] transition-colors duration-200`}
      onClick={() => window.open(callToAction)}
    >
      <div
        className={`${styles.flexCenter} flex-col bg-primary w-[100%] h-[100%] rounded-full`}
      >
        <div className={`${styles.flexStart} flex-row`}>
          <p className="font-poppins font-medium text-[18px] leading-[23px]">
            <span className="text-gradient">Let's</span>
          </p>
          <img src={arrowUp} alt="arrowUp" className="w-[23px] h-[23px] brightness-0" />
        </div>
        <div className={`${styles.flexStart} flex-row`}>
          <p className="font-poppins font-medium text-[18px] leading-[23px]">
            <span className="text-gradient">Connect</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LetsConnect;
