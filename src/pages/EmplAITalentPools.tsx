import { FunctionComponent, useCallback } from "react";
import TopNav from "../components/TopNav";
import { useNavigate } from "react-router-dom";
import PoolCards from "../components/PoolCards";

const EmplAITalentPools = () => {
  const navigate = useNavigate();

  const onDarkContainerClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onDarkClick = useCallback(() => {
    navigate("/emplai-job-position-management");
  }, [navigate]);

  const onDarkContainerClick1 = useCallback(() => {
    navigate("/emplai-candidates-management");
  }, [navigate]);

  const onDarkContainerClick2 = useCallback(() => {
    navigate("/emplai-applicant-tracking-system");
  }, [navigate]);

  return (
    <div className="relative w-full overflow-hidden flex flex-col items-start pt-0 px-0 pb-[15px] box-border gap-3.5 leading-[normal] tracking-[normal]">
      <div className="self-stretch h-[74px] relative [filter:drop-shadow(0px_2px_5px_rgba(0,_0,_0,_0.15))] hidden z-[0]" />
      <main className="w-full h-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px]">
        <img
          className="absolute top-[-34px] left-[0px] w-[1440px] h-[1266px] z-[1]"
          alt=""
          src="./Rectangle-12.svg"
        />
        <img
          className="absolute top-[0px] left-[0px] w-[1440px] h-[1357px] object-cover z-[2]"
          alt=""
          src="./Background-Graphics1@2x.png"
        />
      </main>
      <TopNav
        topNavigationPosition="unset"
        topNavigationTop="unset"
        topNavigationLeft="unset"
        searchLineIconBorder="none"
        searchLineIconPadding="0"
        searchLineIconBackgroundColor="transparent"
        questionLineIconBorder="none"
        questionLineIconPadding="0"
        questionLineIconBackgroundColor="transparent"
        settings3LineIconBorder="none"
        settings3LineIconPadding="0"
        settings3LineIconBackgroundColor="transparent"
        notification2LineIconBorder="none"
        notification2LineIconPadding="0"
        notification2LineIconBackgroundColor="transparent"
        avatarIconBorder="none"
        avatarIconPadding="0"
        avatarIconBackgroundColor="transparent"
        questionLine="./question-line.svg"
        notification2Line="./notification-2-line.svg"
      />
      <main className="w-[1425px] h-[969px] flex items-start py-0 px-3.5 box-border max-w-full text-left text-xs text-neutral-100 font-['Spline_Sans'] lg:h-auto">
        <div className="flex-1 flex items-start gap-[19px] max-w-full">
          <div className="h-[969px] w-[70px] relative">
            <div className="absolute top-[0px] left-[0px] shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black w-full h-full flex flex-col items-start">
              <div
                className="self-stretch flex items-start relative cursor-pointer"
                onClick={onDarkContainerClick}
              >
                <div className="flex-1 flex items-center py-2.5 px-5 z-[0]">
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative">
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(81.62deg,_#353535,_#292929)] w-[30px] h-[30px]" />
                  </button>
                </div>
                <img
                  className="h-[11.1px] w-[11.3px] absolute !!m-[0 important] top-[19.3px] left-[29px] z-[1]"
                  alt=""
                  src="./Vector.svg"
                />
              </div>
              <img
                className="self-stretch h-[50px] max-w-full overflow-hidden shrink-0 cursor-pointer"
                loading="lazy"
                alt=""
                src="./Nav-item-Dark2.svg"
                onClick={onDarkClick}
              />
              <div
                className="self-stretch flex items-start cursor-pointer"
                onClick={onDarkContainerClick1}
              >
                <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                    <button className="cursor-pointer [border:none] p-0 bg-neutral-900 absolute top-[0px] left-[0px] rounded-[80px] w-[30px] h-[30px]" />
                  </button>
                  <img
                    className="h-3.5 w-3.5 absolute !!m-[0 important] top-[18px] left-[28px] z-[1]"
                    alt=""
                    src="./Icon8.svg"
                  />
                </div>
              </div>
              <div
                className="self-stretch flex items-start cursor-pointer"
                onClick={onDarkContainerClick2}
              >
                <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                    <button className="cursor-pointer [border:none] p-0 bg-neutral-900 absolute top-[0px] left-[0px] rounded-[80px] w-[30px] h-[30px]" />
                  </button>
                  <img
                    className="h-[15px] w-[15px] absolute !!m-[0 important] top-[17.5px] left-[28px] z-[1]"
                    alt=""
                    src="./Icon-container2.svg"
                  />
                </div>
              </div>
              <div className="self-stretch flex items-start">
                <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] w-[30px] h-[30px]" />
                  </button>
                  <img
                    className="h-4 w-4 absolute !!m-[0 important] top-[17px] left-[27px] z-[1]"
                    alt=""
                    src="./Icon7.svg"
                  />
                </div>
              </div>
              <div className="w-[212px] hidden items-start">
                <div className="flex-1 flex items-center py-2.5 px-5 gap-3">
                  <img
                    className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative"
                    alt=""
                    src="./Group-2828.svg"
                  />
                  <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
                    Menu Name
                  </div>
                </div>
              </div>
            </div>
            <div
              className="absolute top-[150px] left-[0px] w-[70px] flex items-start cursor-pointer"
              onClick={onDarkContainerClick2}
            >
              <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
                <button className="cursor-pointer [border:none] p-0 bg-neutral-900 h-[30px] w-[30px] relative rounded-[80px]">
                  <button className="cursor-pointer [border:none] p-0 bg-neutral-900 absolute top-[0px] left-[0px] rounded-[80px] w-[30px] h-[30px] hidden" />
                </button>
                <img
                  className="h-[15px] w-[15px] absolute !!m-[0 important] top-[17.5px] left-[28px] z-[1]"
                  alt=""
                  src="./Icon-container1.svg"
                />
              </div>
            </div>
          </div>
          <PoolCards />
        </div>
      </main>
    </div>
  );
};

export default EmplAITalentPools as FunctionComponent;
