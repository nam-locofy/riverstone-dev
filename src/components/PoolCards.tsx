import { FunctionComponent } from "react";

export type PoolCardsType = {
  className?: string;
};

const PoolCards = ({ className = "" }: PoolCardsType) => {
  return (
    <div
      className={`flex-1 flex flex-col items-start gap-6 max-w-[calc(100%_-_89px)] ${className}`}
    >
      <header className="self-stretch flex flex-col items-end pt-0 px-0 pb-[19px] gap-[25px]">
        <div className="self-stretch flex items-center justify-between gap-5 z-[2]">
          <div className="h-[42px] flex items-center gap-[27px]">
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] self-stretch flex items-center gap-[9px] hover:bg-[rgba(71,105,255,0.09)]">
              <img
                className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                alt=""
                src="./Active-Talent-Pools-Icon.svg"
              />
              <div className="relative text-base tracking-[0.6px] leading-[18px] font-semibold font-['Spline_Sans'] text-neutral-100 text-left">
                Active Talent Pools
              </div>
            </button>
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] self-stretch flex items-center gap-2.5">
              <img
                className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                alt=""
                src="./Archived-Talent-Pools-Icon.svg"
              />
              <div className="relative text-base tracking-[0.6px] leading-[18px] font-['Spline_Sans'] text-neutral-500 text-left">
                Archived
              </div>
            </button>
          </div>
          <button className="cursor-pointer [border:none] py-0 px-5 bg-[transparent] h-[42px] rounded-[3.2px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border gap-1">
            <img
              className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
              alt=""
              src="./Add-job-icon1.svg"
            />
            <div className="flex items-start py-[2.8px] px-[3px]">
              <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-white text-center">
                New Talent Pool
              </div>
            </div>
          </button>
        </div>
        <div className="self-stretch flex flex-col items-start py-0 pl-0.5 pr-0 z-[1]">
          <div className="self-stretch flex items-center justify-between gap-5">
            <div className="flex items-center gap-[19px]">
              <div className="w-[367px] flex flex-col items-start">
                <div className="self-stretch h-10 rounded-xl bg-charcoal flex flex-col items-start justify-center p-5 box-border">
                  <div className="self-stretch rounded-xl flex items-start gap-2">
                    <img
                      className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                      alt=""
                      src="./Search-icon.svg"
                    />
                    <input
                      className="w-[calc(100%_-_20px)] [border:none] [outline:none] font-['Spline_Sans'] text-sm bg-[transparent] h-5 relative leading-5 text-neutral-500 text-center inline-block min-w-[74px] p-0"
                      placeholder="Search talent pools"
                      type="text"
                    />
                  </div>
                </div>
              </div>
              <div className="h-[17px] w-[17px] relative">
                <img
                  className="absolute h-full w-6/12 top-[0%] right-[50%] bottom-[0%] left-[0%] max-w-full overflow-hidden max-h-full"
                  alt=""
                  src="./Vector2.svg"
                />
                <img
                  className="absolute h-full w-6/12 top-[0%] right-[0%] bottom-[0%] left-[50%] max-w-full overflow-hidden max-h-full"
                  alt=""
                  src="./Vector1.svg"
                />
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center justify-end gap-4">
                <img
                  className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
                  alt=""
                  src="./Menu-Icon.svg"
                />
                <img
                  className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
                  alt=""
                  src="./Filter-Icon3.svg"
                />
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="self-stretch flex items-center flex-wrap content-center gap-6 text-left text-2xl text-white font-['Spline_Sans']">
        <div className="h-[180px] w-[642px] rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border overflow-hidden shrink-0 flex items-start relative min-w-[417px] mq825:min-w-full mq1410:h-auto mq1410:min-h-[180px]">
          <div className="w-[1825px] !!m-[0 important] absolute top-[-70px] left-[-520px] overflow-hidden shrink-0 flex items-start pt-[88px] px-[544px] pb-[633px] box-border z-[1]">
            <img className="h-[866px] w-[1590px] relative hidden" alt="" />
            <div className="w-[593px] flex flex-col items-start max-w-full">
              <div className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="self-stretch flex flex-col items-start gap-[9px]">
                  <div className="self-stretch flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                      New Recruitment
                    </h3>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-12 flex items-start gap-2">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./Edit-icon2.svg"
                      />
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./More-icon2.svg"
                      />
                    </button>
                  </div>
                  <div className="self-stretch relative text-sm leading-5 text-neutral-500">
                    Marketing
                  </div>
                </div>
                <div className="self-stretch h-px relative border-neutral-700 border-solid border-t-[1px] box-border" />
                <div className="self-stretch flex items-center">
                  <div className="flex-1 flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <div className="flex items-center gap-2">
                      <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                        2
                      </h3>
                      <div className="relative text-sm leading-5 text-neutral-500">
                        Candidates
                      </div>
                    </div>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                        alt=""
                        src="./Follow-Job-Icon.svg"
                      />
                      <div className="relative text-sm leading-5 font-['Spline_Sans'] text-neutral-500 text-left">
                        Follow
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[180px] w-[642px] rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border overflow-hidden shrink-0 flex items-start relative min-w-[417px] mq825:min-w-full mq1410:h-auto mq1410:min-h-[180px]">
          <div className="w-[1825px] !!m-[0 important] absolute top-[-70px] left-[-520px] overflow-hidden shrink-0 flex items-start pt-[88px] px-[544px] pb-[633px] box-border z-[1]">
            <img className="h-[866px] w-[1590px] relative hidden" alt="" />
            <div className="w-[593px] flex flex-col items-start max-w-full">
              <div className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="self-stretch flex flex-col items-start gap-[9px]">
                  <div className="self-stretch flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <h3 className="m-0 w-32 relative text-[length:inherit] leading-9 font-medium font-[inherit] inline-block shrink-0 mq450:text-[19px] mq450:leading-[29px]">
                      Rising Start
                    </h3>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-12 flex items-start gap-2">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./Edit-icon2.svg"
                      />
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./More-icon2.svg"
                      />
                    </button>
                  </div>
                  <div className="self-stretch relative text-sm leading-5 text-neutral-500">
                    Product
                  </div>
                </div>
                <div className="self-stretch h-px relative border-neutral-700 border-solid border-t-[1px] box-border" />
                <div className="self-stretch flex items-center">
                  <div className="flex-1 flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <div className="flex items-center gap-2">
                      <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                        2
                      </h3>
                      <div className="relative text-sm leading-5 text-neutral-500">
                        Candidates
                      </div>
                    </div>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                        alt=""
                        src="./Follow-Job-Icon.svg"
                      />
                      <div className="relative text-sm leading-5 font-['Spline_Sans'] text-neutral-500 text-left">
                        Follow
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="self-stretch flex items-center flex-wrap content-center gap-6 text-left text-2xl text-white font-['Spline_Sans']">
        <div className="h-[180px] w-[642px] rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border overflow-hidden shrink-0 flex items-start relative min-w-[417px] mq825:min-w-full mq1410:h-auto mq1410:min-h-[180px]">
          <div className="w-[1825px] !!m-[0 important] absolute top-[-70px] left-[-520px] overflow-hidden shrink-0 flex items-start pt-[88px] px-[544px] pb-[633px] box-border z-[1]">
            <img className="h-[866px] w-[1590px] relative hidden" alt="" />
            <div className="w-[593px] flex flex-col items-start max-w-full">
              <div className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="self-stretch flex flex-col items-start gap-[9px]">
                  <div className="self-stretch flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                      New Senior Managers
                    </h3>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-12 flex items-start gap-2">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./Edit-icon2.svg"
                      />
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./More-icon2.svg"
                      />
                    </button>
                  </div>
                  <div className="self-stretch relative text-sm leading-5 text-neutral-500">{`Cloud & Data`}</div>
                </div>
                <div className="self-stretch h-px relative border-neutral-700 border-solid border-t-[1px] box-border" />
                <div className="self-stretch flex items-center">
                  <div className="flex-1 flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <div className="flex items-center gap-2">
                      <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                        4
                      </h3>
                      <div className="relative text-sm leading-5 text-neutral-500">
                        Candidates
                      </div>
                    </div>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                        alt=""
                        src="./Follow-Job-Icon.svg"
                      />
                      <div className="relative text-sm leading-5 font-['Spline_Sans'] text-neutral-500 text-left">
                        Follow
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[180px] w-[642px] rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border overflow-hidden shrink-0 flex items-start relative min-w-[417px] mq825:min-w-full mq1410:h-auto mq1410:min-h-[180px]">
          <div className="w-[1825px] !!m-[0 important] absolute top-[-70px] left-[-520px] overflow-hidden shrink-0 flex items-start pt-[88px] px-[544px] pb-[633px] box-border z-[1]">
            <img className="h-[866px] w-[1590px] relative hidden" alt="" />
            <div className="w-[593px] flex flex-col items-start max-w-full">
              <div className="self-stretch flex flex-col items-start gap-[22px]">
                <div className="self-stretch flex flex-col items-start gap-[9px]">
                  <div className="self-stretch flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <h3 className="m-0 w-32 relative text-[length:inherit] leading-9 font-medium font-[inherit] inline-block shrink-0 mq450:text-[19px] mq450:leading-[29px]">
                      Rising Start
                    </h3>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-12 flex items-start gap-2">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./Edit-icon2.svg"
                      />
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./More-icon2.svg"
                      />
                    </button>
                  </div>
                  <div className="self-stretch relative text-sm leading-5 text-neutral-500">
                    Product
                  </div>
                </div>
                <div className="self-stretch h-px relative border-neutral-700 border-solid border-t-[1px] box-border" />
                <div className="self-stretch flex items-center">
                  <div className="flex-1 flex items-center justify-between gap-5 mq1410:flex-wrap mq1410:gap-5">
                    <div className="flex items-center gap-2">
                      <h3 className="m-0 relative text-[length:inherit] leading-9 font-medium font-[inherit] mq450:text-[19px] mq450:leading-[29px]">
                        2
                      </h3>
                      <div className="relative text-sm leading-5 text-neutral-500">
                        Candidates
                      </div>
                    </div>
                    <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                        alt=""
                        src="./Follow-Job-Icon.svg"
                      />
                      <div className="relative text-sm leading-5 font-['Spline_Sans'] text-neutral-500 text-left">
                        Follow
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PoolCards as FunctionComponent<PoolCardsType>;
