import { FunctionComponent, useCallback } from "react";
import { useNavigate } from "react-router-dom";

export type GroupComponentType = {
  className?: string;
};

const GroupComponent = ({ className = "" }: GroupComponentType) => {
  const navigate = useNavigate();

  const onDarkClick = useCallback(() => {
    navigate("/emplai-job-position-management");
  }, [navigate]);

  const onDarkContainerClick = useCallback(() => {
    navigate("/emplai-candidates-management");
  }, [navigate]);

  const onDarkContainerClick1 = useCallback(() => {
    navigate("/emplai-applicant-tracking-system");
  }, [navigate]);

  const onDarkContainerClick2 = useCallback(() => {
    navigate("/emplai-talent-pools");
  }, [navigate]);

  return (
    <div
      className={`h-[969px] w-[70px] flex items-start text-left text-xs text-neutral-100 font-['Spline_Sans'] ${className}`}
    >
      <div className="h-[969px] w-[70px] shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black flex flex-col items-start">
        <div className="self-stretch flex items-start relative">
          <div className="flex-1 flex items-center py-2.5 px-5 z-[0]">
            <div className="h-[30px] w-[30px] relative">
              <div className="absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] w-[30px] h-[30px]" />
            </div>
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
          src="./Nav-item-Dark.svg"
          onClick={onDarkClick}
        />
        <div
          className="self-stretch flex items-start cursor-pointer"
          onClick={onDarkContainerClick}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <div className="h-[30px] w-[30px] relative z-[0]">
              <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-[30px] h-[30px]" />
            </div>
            <img
              className="h-3.5 w-3.5 absolute !!m-[0 important] top-[18px] left-[28px] z-[1]"
              alt=""
              src="./Icon4.svg"
            />
          </div>
        </div>
        <div
          className="self-stretch flex items-start cursor-pointer"
          onClick={onDarkContainerClick1}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <div className="h-[30px] w-[30px] relative z-[0]">
              <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-[30px] h-[30px]" />
            </div>
            <img
              className="h-[15px] w-[15px] absolute !!m-[0 important] top-[17.5px] left-[28px] z-[1]"
              alt=""
              src="./Icon-container.svg"
            />
          </div>
        </div>
        <div
          className="self-stretch flex items-start cursor-pointer"
          onClick={onDarkContainerClick2}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <div className="h-[30px] w-[30px] relative z-[0]">
              <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-[30px] h-[30px]" />
            </div>
            <img
              className="h-4 w-4 absolute !!m-[0 important] top-[17px] left-[27px] z-[1]"
              alt=""
              src="./Icon3.svg"
            />
          </div>
        </div>
        <div className="w-[212px] hidden items-start">
          <div className="flex-1 flex items-center py-2.5 px-5 gap-3">
            <img
              className="h-[30px] w-[30px] relative"
              alt=""
              src="./Group-2828.svg"
            />
            <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
              Menu Name
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupComponent as FunctionComponent<GroupComponentType>;
