import { FunctionComponent } from "react";

export type DarkType = {
  className?: string;
};

const Dark = ({ className = "" }: DarkType) => {
  return (
    <section
      className={`absolute top-[79px] left-[93px] shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black w-[231px] h-[969px] flex flex-col items-start py-5 px-0 box-border text-left text-xs text-neutral-100 font-['Spline_Sans'] ${className}`}
    >
      <div className="self-stretch flex items-start text-base">
        <div className="flex-1 flex items-center p-2.5">
          <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] font-semibold flex items-center">{`Candidates `}</div>
        </div>
      </div>
      <div className="self-stretch flex items-start text-sm text-white">
        <div className="flex-1 flex items-center justify-between p-2.5">
          <div className="w-[211px] flex items-center gap-3">
            <img className="h-3.5 w-3.5 relative" alt="" src="./Icon8.svg" />
            <div className="flex-1 flex items-center justify-between gap-5">
              <div className="h-[18px] w-[147px] relative tracking-[0.6px] leading-[18px] flex items-center">
                Qualified Candidates
              </div>
              <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-px text-center text-[10px]">
                <div className="relative tracking-[0.6px] leading-[18px]">
                  40
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="self-stretch flex items-start justify-between text-sm text-neutral-500">
        <div className="flex-1 flex items-center justify-between p-2.5 gap-0">
          <div className="flex-1 flex items-center gap-3">
            <img
              className="h-3.5 w-3.5 relative"
              alt=""
              src="./New-candidates-icon.svg"
            />
            <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
              New Candidates
            </div>
          </div>
          <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-[5px] text-center text-[10px] text-white">
            <div className="relative tracking-[0.6px] leading-[18px]">2</div>
          </div>
        </div>
      </div>
      <div className="self-stretch flex items-start justify-between text-sm text-neutral-500">
        <div className="flex-1 flex items-center justify-between p-2.5 gap-0">
          <div className="flex-1 flex items-center gap-3">
            <img
              className="h-[15px] w-[15px] relative"
              alt=""
              src="./Followed-jobs-icon.svg"
            />
            <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
              Followed Candidates
            </div>
          </div>
          <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-1 text-center text-[10px] text-white">
            <div className="relative tracking-[0.6px] leading-[18px]">3</div>
          </div>
        </div>
      </div>
      <div className="self-stretch flex items-start justify-between text-sm text-neutral-500">
        <div className="flex-1 flex items-center justify-between p-2.5 gap-0">
          <div className="flex-1 flex items-center gap-3">
            <img
              className="h-[15px] w-[15px] relative"
              alt=""
              src="./Recently-deleted-icon.svg"
            />
            <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
              Recently Deleted
            </div>
          </div>
          <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-1 text-center text-[10px] text-white">
            <div className="relative tracking-[0.6px] leading-[18px]">0</div>
          </div>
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
    </section>
  );
};

export default Dark as FunctionComponent<DarkType>;
