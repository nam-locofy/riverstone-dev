import { FunctionComponent, useState, useCallback } from "react";
import TopNav from "../components/TopNav";
import { useNavigate } from "react-router-dom";
import Stage from "../components/Stage";

const EmplAIApplicantTrackingSystem = () => {
  const navigate = useNavigate();
  const [stageItems] = useState([
    {
      ellipseDivBackgroundColor: "#cc79ff",
      stageName: "Applied",
      stageCount: "1",
    },
    {
      ellipseDivBackgroundColor: "#9e3bff",
      stageName: "AI interview",
      stageCount: "2",
    },
    {
      ellipseDivBackgroundColor: "#8225ff",
      stageName: "On-site interview",
      stageCount: "1",
    },
    {
      ellipseDivBackgroundColor: "#4518ea",
      stageName: "Evaluation",
      stageCount: "2",
    },
    {
      ellipseDivBackgroundColor: "#5356ff",
      stageName: "Offer",
      stageCount: "1",
    },
    {
      ellipseDivBackgroundColor: "#9292ff",
      stageName: "Hired",
      stageCount: "1",
    },
  ]);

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

  const onDarkContainerClick3 = useCallback(() => {
    navigate("/emplai-talent-pools");
  }, [navigate]);

  return (
    <div className="w-full h-[1061px] relative bg-[#141414] overflow-hidden flex flex-col items-start pt-0 px-0 pb-[13px] box-border gap-3.5 leading-[normal] tracking-[normal]">
      <img
        className="self-stretch relative max-w-full overflow-hidden max-h-full hidden z-[0]"
        alt=""
        src="./Rectangle-11.svg"
      />
      <main className="w-full !!m-[0 important] absolute top-[0px] left-[0px] flex items-start max-w-full text-left text-base text-white font-['Spline_Sans']">
        <img
          className="h-[1024px] flex-1 relative max-w-full overflow-hidden object-cover z-[1]"
          alt=""
          src="./Group10@2x.png"
        />
        <div className="w-[222px] !!m-[0 important] absolute top-[396px] right-[376px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top] z-[1]">
          <div className="self-stretch flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <img
                className="h-10 w-10 relative rounded-[50%] object-cover"
                alt=""
                src="./Candidate-Avatar@2x.png"
              />
              <div className="w-[74px] flex flex-col items-start gap-1">
                <div className="w-[146px] relative leading-6 font-medium flex items-center">
                  Anna Jansen
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <img
                      className="h-[15px] w-[15px] relative"
                      alt=""
                      src="./Time-Icon.svg"
                    />
                    <div className="relative leading-[18px]">1mo</div>
                  </div>
                  <div className="w-8 flex items-center gap-1">
                    <img
                      className="h-[15px] w-[15px] relative"
                      alt=""
                      src="./Comments-Icon1.svg"
                    />
                    <div className="relative leading-[18px]">1</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
            <div className="flex items-center gap-1 text-sm">
              <img
                className="h-[15px] w-[15px] relative"
                alt=""
                src="./Location-Icon1.svg"
              />
              <div className="relative leading-5">Dubai</div>
            </div>
          </div>
        </div>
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
      <main className="self-stretch h-[1141px] flex items-start pt-0 px-3.5 pb-[172px] box-border relative gap-[33px] shrink-0 max-w-full text-left text-xs text-neutral-100 font-['Spline_Sans'] mq825:pb-28 mq825:box-border mq450:pb-[73px] mq450:box-border mq1410:h-auto mq1410:gap-4">
        <div className="ml-[-433.2px] w-[400.2px] flex flex-col items-start pt-1 px-0 pb-0 box-border max-w-full shrink-0">
          <img
            className="w-[148.4px] h-[31px] object-cover shrink-0"
            loading="lazy"
            alt=""
            src="./Top1@2x.png"
          />
        </div>
        <div className="self-stretch shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black flex flex-col items-start shrink-0 z-[1]">
          <div
            className="self-stretch flex items-start relative cursor-pointer"
            onClick={onDarkContainerClick}
          >
            <div className="flex-1 flex items-center py-2.5 px-5 z-[0]">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative">
                <div className="absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(81.62deg,_#353535,_#292929)] w-full h-full" />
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
            src="./Nav-item-Dark3.svg"
            onClick={onDarkClick}
          />
          <div
            className="self-stretch flex items-start cursor-pointer"
            onClick={onDarkContainerClick1}
          >
            <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-full h-full" />
              </button>
              <img
                className="h-3.5 w-3.5 absolute !!m-[0 important] top-[18px] left-[28px] z-[1]"
                alt=""
                src="./Icon9.svg"
              />
            </div>
          </div>
          <div
            className="self-stretch flex items-start cursor-pointer"
            onClick={onDarkContainerClick2}
          >
            <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                <div className="absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] w-full h-full" />
              </button>
              <img
                className="h-[15px] w-[15px] absolute !!m-[0 important] top-[17.5px] left-[28px] z-[1]"
                alt=""
                src="./Icon-container1.svg"
              />
            </div>
          </div>
          <div
            className="self-stretch flex items-start cursor-pointer"
            onClick={onDarkContainerClick3}
          >
            <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-full h-full" />
              </button>
              <img
                className="h-4 w-4 absolute !!m-[0 important] top-[17px] left-[27px] z-[1]"
                loading="lazy"
                alt=""
                src="./Icon10.svg"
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
        <div className="w-[222px] !!m-[0 important] absolute top-[199px] left-[602px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top] z-[2] shrink-0 text-base text-white">
          <div className="self-stretch flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <img
                className="h-10 w-10 relative rounded-[50%] object-cover"
                alt=""
                src="./Profile-Avatar@2x.png"
              />
              <div className="w-[74px] flex flex-col items-start gap-1">
                <div className="w-[147px] relative leading-6 font-medium flex items-center">
                  John Smith
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <img
                      className="h-[15px] w-[15px] relative"
                      alt=""
                      src="./Time-Icon.svg"
                    />
                    <div className="relative leading-[18px]">5d</div>
                  </div>
                  <div className="w-8 flex items-center gap-1">
                    <img
                      className="h-[15px] w-[15px] relative"
                      alt=""
                      src="./Comments-Icon1.svg"
                    />
                    <div className="relative leading-[18px]">1</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
            <div className="flex items-center gap-[3px] text-sm">
              <img
                className="h-[15px] w-[15px] relative"
                alt=""
                src="./Location-Icon1.svg"
              />
              <div className="relative leading-5">Belfast</div>
            </div>
          </div>
        </div>
        <main className="w-[1699.5px] flex flex-col items-start pt-2.5 px-0 pb-0 box-border max-w-[121%] shrink-0">
          <section className="self-stretch flex items-start gap-[14.5px] shrink-0 max-w-full text-left text-base text-white font-[Helvetica]">
            <div className="flex-1 flex flex-col items-start relative gap-3.5 max-w-[calc(100%_-_266px)] font-['Spline_Sans'] mq825:max-w-full">
              <div className="w-[1319px] flex items-center justify-between py-0 pl-0 pr-5 box-border gap-5 max-w-full z-[0] text-[22px] text-neutral-100 mq1410:flex-wrap mq1410:gap-5">
                <div className="flex items-center gap-[34px] max-w-full mq1410:gap-[17px] mq1410:flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <h3 className="m-0 relative text-[length:inherit] tracking-[0.6px] leading-[18px] font-semibold font-[inherit] mq450:text-lg mq450:leading-[14px]">
                      Senior Marketer
                    </h3>
                    <img
                      className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                      alt=""
                      src="./Edit-icon2.svg"
                    />
                    <img
                      className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                      alt=""
                      src="./Refresh-Icon2.svg"
                    />
                  </div>
                  <div className="flex items-center gap-[9px] text-sm text-white">
                    <div className="flex items-center justify-end gap-1">
                      <img
                        className="h-5 w-5 relative"
                        alt=""
                        src="./Location-Icon2.svg"
                      />
                      <div className="relative leading-5">London</div>
                    </div>
                    <img
                      className="h-2 w-2 relative"
                      alt=""
                      src="./Group9.svg"
                    />
                    <div className="flex items-center justify-end gap-1">
                      <img
                        className="h-5 w-5 relative"
                        alt=""
                        src="./Job-Type-Icon.svg"
                      />
                      <div className="relative leading-5">On-site</div>
                    </div>
                    <img
                      className="h-2 w-2 relative"
                      alt=""
                      src="./Group9.svg"
                    />
                    <div className="flex items-center justify-end gap-1">
                      <img
                        className="h-5 w-5 relative"
                        alt=""
                        src="./Openings-Icon.svg"
                      />
                      <div className="relative leading-5">1</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-[15px]">
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                    <img
                      className="h-5 w-5 relative"
                      alt=""
                      src="./Group11.svg"
                    />
                    <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                      Edit Job
                    </div>
                  </button>
                  <img
                    className="cursor-pointer [border:none] p-0 bg-[transparent] h-7 w-7 relative"
                    alt=""
                    src="./Add-Job.svg"
                  />
                  <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                    <img
                      className="h-[18px] w-[18px] relative"
                      alt=""
                      src="./Follow-Job-Icon.svg"
                    />
                    <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                      Follow
                    </div>
                  </button>
                </div>
              </div>
              <div className="w-[222px] !!m-[0 important] absolute top-[189px] left-[245px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top] z-[1]">
                <div className="self-stretch flex flex-col items-start gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      className="h-10 w-10 relative rounded-[50%] object-cover"
                      alt=""
                      src="./Preview-Avatar@2x.png"
                    />
                    <div className="w-[74px] flex flex-col items-start gap-1">
                      <div className="w-[148px] relative leading-6 font-medium flex items-center">
                        Kevin Hernandez
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1">
                          <img
                            className="h-[15px] w-[15px] relative"
                            alt=""
                            src="./Time-Icon.svg"
                          />
                          <div className="relative leading-[18px]">3w</div>
                        </div>
                        <div className="w-8 flex items-center gap-1">
                          <img
                            className="h-[15px] w-[15px] relative"
                            alt=""
                            src="./Comments-Icon1.svg"
                          />
                          <div className="relative leading-[18px]">1</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
                  <div className="flex items-center gap-1 text-sm">
                    <img
                      className="h-[15px] w-[15px] relative"
                      alt=""
                      src="./Location-Icon1.svg"
                    />
                    <div className="relative leading-5">London</div>
                  </div>
                </div>
              </div>
              <header className="w-[1328px] flex flex-col items-start py-0 pl-0 pr-5 box-border gap-[18px] max-w-full text-center text-base text-white font-['Spline_Sans']">
                <div className="self-stretch flex items-center justify-between gap-5">
                  <nav className="m-0 h-[42px] flex items-center gap-[26.5px] text-left text-base text-neutral-500 font-['Spline_Sans']">
                    <div className="self-stretch flex items-center text-neutral-100">
                      <div className="relative tracking-[0.6px] leading-[18px] font-semibold">
                        Pipeline
                      </div>
                    </div>
                    <div className="self-stretch flex items-center">
                      <div className="relative tracking-[0.6px] leading-[18px]">
                        Notes
                      </div>
                    </div>
                    <div className="self-stretch flex items-center">
                      <div className="relative tracking-[0.6px] leading-[18px]">
                        Files
                      </div>
                    </div>
                  </nav>
                  <div className="flex items-center justify-end gap-6">
                    <button className="cursor-pointer [border:none] py-0 px-5 bg-white h-[42px] rounded-[3.2px] flex items-center justify-center box-border gap-1">
                      <img
                        className="h-6 w-6 relative"
                        alt=""
                        src="./Add-job-icon.svg"
                      />
                      <div className="flex items-start py-[2.8px] px-[3px]">
                        <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-transparent !bg-clip-text [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-center">
                          Add candidates
                        </div>
                      </div>
                    </button>
                    <button className="cursor-pointer [border:none] py-0 px-5 bg-[transparent] h-[42px] rounded-[3.2px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border gap-1">
                      <img
                        className="h-[16.9px] w-[14.8px] relative"
                        alt=""
                        src="./Group8.svg"
                      />
                      <div className="flex items-start py-[2.8px] px-0.5">
                        <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-white text-center mq825:hidden">
                          AI new candidates search
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
                <div className="w-64 h-[31px] rounded-lg border-[rgba(223,225,226,0.5)] border-solid border-[1px] box-border flex items-center justify-center p-0.5 gap-2">
                  <div className="flex items-center justify-center">
                    <div className="rounded-md [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex flex-col items-center justify-center py-0 px-1.5">
                      <div className="flex items-center gap-3">
                        <div className="relative leading-6 font-medium">
                          Qualified
                        </div>
                        <div className="h-[18px] w-[18px] rounded-[5px] bg-white border-white border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-[5px] text-[10px] text-[#141414]">
                          <div className="relative tracking-[0.6px] leading-[18px]">
                            7
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center text-neutral-500">
                    <div className="rounded-md flex flex-col items-center justify-center py-0 px-1.5">
                      <div className="flex items-center gap-3">
                        <div className="relative leading-6 font-medium">
                          Disqualified
                        </div>
                        <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-500 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-[5px] text-[10px]">
                          <div className="relative tracking-[0.6px] leading-[18px]">
                            1
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </header>
              <div className="self-stretch flex items-start max-w-full">
                <div className="w-[1343px] overflow-x-auto shrink-0 flex items-center py-0 pl-0 pr-5 box-border relative gap-2 max-w-full">
                  {stageItems.map((item, index) => (
                    <Stage
                      key={index}
                      ellipseDivBackgroundColor={item.ellipseDivBackgroundColor}
                      stageName={item.stageName}
                      stageCount={item.stageCount}
                    />
                  ))}
                  <div className="w-[222px] !!m-[0 important] absolute top-[42px] left-[5px] rounded-[10px] shrink-0 flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top] z-[6]">
                    <div className="self-stretch flex flex-col items-start gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          className="h-10 w-10 relative rounded-[50%] object-cover"
                          alt=""
                          src="./Applicant-Avatar@2x.png"
                        />
                        <div className="w-[74px] flex flex-col items-start gap-1">
                          <div className="w-[145px] relative leading-6 font-medium flex items-center">
                            Conor Moreno
                          </div>
                          <div className="flex items-center gap-3 text-xs">
                            <div className="flex items-center gap-1">
                              <img
                                className="h-[15px] w-[15px] relative"
                                loading="lazy"
                                alt=""
                                src="./Time-Icon.svg"
                              />
                              <div className="relative leading-[18px]">1d</div>
                            </div>
                            <div className="w-8 flex items-center gap-1">
                              <img
                                className="h-[15px] w-[15px] relative"
                                alt=""
                                src="./Comments-Icon1.svg"
                              />
                              <div className="relative leading-[18px]">1</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
                      <div className="flex items-center gap-1 text-sm">
                        <img
                          className="h-[15px] w-[15px] relative"
                          loading="lazy"
                          alt=""
                          src="./Location-Icon1.svg"
                        />
                        <div className="relative leading-5">London</div>
                      </div>
                    </div>
                  </div>
                  <section className="h-[228px] w-[942px] !!m-[0 important] absolute top-[42px] left-[245px] shrink-0 flex flex-col items-start gap-2 max-w-full text-left text-base text-white font-['Spline_Sans'] mq1410:h-auto">
                    <div className="w-[942px] flex items-start justify-end max-w-full">
                      <div className="flex items-start gap-[18px] mq1410:flex-wrap">
                        <div className="w-[222px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top]">
                          <div className="self-stretch flex flex-col items-start gap-3">
                            <div className="flex items-center gap-3">
                              <img
                                className="h-10 w-10 relative rounded-[50%] object-cover"
                                alt=""
                                src="./Applicant-Avatars@2x.png"
                              />
                              <div className="w-[74px] flex flex-col items-start gap-1">
                                <div className="w-[146px] relative leading-6 font-medium flex items-center">
                                  Mikel Lang
                                </div>
                                <div className="flex items-center gap-3 text-xs">
                                  <div className="flex items-center gap-1">
                                    <img
                                      className="h-[15px] w-[15px] relative"
                                      alt=""
                                      src="./Time-Icon.svg"
                                    />
                                    <div className="relative leading-[18px]">
                                      2w
                                    </div>
                                  </div>
                                  <div className="w-8 flex items-center gap-1">
                                    <img
                                      className="h-[15px] w-[15px] relative"
                                      alt=""
                                      src="./Comments-Icon1.svg"
                                    />
                                    <div className="relative leading-[18px]">
                                      1
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
                            <div className="flex items-center gap-[3px] text-sm">
                              <img
                                className="h-[15px] w-[15px] relative"
                                alt=""
                                src="./Location-Icon1.svg"
                              />
                              <div className="relative leading-5">
                                New Delhi
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="w-[222px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top]">
                          <div className="self-stretch flex flex-col items-start gap-3">
                            <div className="flex items-center gap-3">
                              <img
                                className="h-10 w-10 relative rounded-[50%] object-cover"
                                alt=""
                                src="./Ellipse7@2x.png"
                              />
                              <div className="w-[74px] flex flex-col items-start gap-1">
                                <div className="w-[145px] relative leading-6 font-medium flex items-center">
                                  Scot Highlinder
                                </div>
                                <div className="flex items-center gap-3 text-xs">
                                  <div className="flex items-center gap-1">
                                    <img
                                      className="h-[15px] w-[15px] relative"
                                      alt=""
                                      src="./Time-Icon.svg"
                                    />
                                    <div className="relative leading-[18px]">
                                      1mo
                                    </div>
                                  </div>
                                  <div className="w-8 flex items-center gap-1">
                                    <img
                                      className="h-[15px] w-[15px] relative"
                                      alt=""
                                      src="./Comments-Icon1.svg"
                                    />
                                    <div className="relative leading-[18px]">
                                      1
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
                            <div className="flex items-center gap-[3px] text-sm">
                              <img
                                className="h-[15px] w-[15px] relative"
                                alt=""
                                src="./Location-Icon1.svg"
                              />
                              <div className="relative leading-5">
                                New Delhi
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-[222px] rounded-[10px] flex flex-col items-start py-2 px-[9px] box-border bg-[url('/public/Candidate-Card@3x.png')] bg-cover bg-no-repeat bg-[top]">
                      <div className="self-stretch flex flex-col items-start gap-3">
                        <div className="flex items-center gap-3">
                          <img
                            className="h-10 w-10 relative rounded-[50%] object-cover"
                            alt=""
                            src="./Avatar2@2x.png"
                          />
                          <div className="w-[74px] flex flex-col items-start gap-1">
                            <div className="w-[147px] relative leading-6 font-medium flex items-center">
                              Serena Uppin
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                              <div className="flex items-center gap-1">
                                <img
                                  className="h-[15px] w-[15px] relative"
                                  alt=""
                                  src="./Time-Icon.svg"
                                />
                                <div className="relative leading-[18px]">
                                  2d
                                </div>
                              </div>
                              <div className="w-8 flex items-center gap-1">
                                <img
                                  className="h-[15px] w-[15px] relative"
                                  alt=""
                                  src="./Comments-Icon1.svg"
                                />
                                <div className="relative leading-[18px]">1</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="self-stretch h-px relative border-[#5d4984] border-solid border-t-[1px] box-border" />
                        <div className="flex items-center gap-1 text-sm">
                          <img
                            className="h-[15px] w-[15px] relative"
                            alt=""
                            src="./Location-Icon1.svg"
                          />
                          <div className="relative leading-5">Dubai</div>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
            <div className="w-[214.5px] flex flex-col items-start pt-[732.5px] px-0 pb-0 box-border text-center text-sm text-gray-gray-700 mq825:hidden mq1410:pt-[476px] mq1410:box-border">
              <b className="relative leading-[140%]">14/06/21</b>
            </div>
            <div className="flex flex-col items-start pt-[733px] px-0 pb-0 text-xs text-gray-gray-500 mq825:hidden mq1410:pt-[476px] mq1410:box-border">
              <b className="relative leading-[150%]">Edit</b>
            </div>
          </section>
        </main>
      </main>
      <div className="ml-[-1316px] w-[664px] h-8 relative rounded-md bg-neutral-800 shrink-0 max-w-full" />
    </div>
  );
};

export default EmplAIApplicantTrackingSystem as FunctionComponent;
