import { FunctionComponent, useState, useCallback } from "react";
import TopNav from "../components/TopNav";
import { useNavigate } from "react-router-dom";
import BreadcrumbItem from "../components/BreadcrumbItem";
import CandidatesColumn from "../components/CandidatesColumn";

const EmplAIJobPositionManagement = () => {
  const navigate = useNavigate();
  const [candidatesColumnItems] = useState([
    {
      candidatesColumnWidth: "",
      candidatesColumnFlex: "",
      candidatesColumnMinWidth: "",
      candidatesHeaderPadding: "",
      candidatesText: "Candidates",
      candidatesCount: "7",
      candidatesCount1: "2",
      candidatesRowPadding: "",
      candidatesCount2: "10",
      candidatesRowPadding1: "",
      candidatesCount3: "3",
      candidatesRowPadding2: "",
      candidatesRowBorderBottom: "",
      candidatesCount4: "7",
    },
    {
      candidatesColumnWidth: "74px",
      candidatesColumnFlex: "",
      candidatesColumnMinWidth: "",
      candidatesHeaderPadding: "10px 20px 8px",
      candidatesText: "Hires",
      candidatesCount: "1",
      candidatesCount1: "2",
      candidatesRowPadding: "",
      candidatesCount2: "4",
      candidatesRowPadding1: "",
      candidatesCount3: "1",
      candidatesRowPadding2: "",
      candidatesRowBorderBottom: "",
      candidatesCount4: "1",
    },
    {
      candidatesColumnWidth: "unset",
      candidatesColumnFlex: 1,
      candidatesColumnMinWidth: "",
      candidatesHeaderPadding: "10px 20px 8px",
      candidatesText: "Department",
      candidatesCount: "Marketing",
      candidatesCount1: "Finance",
      candidatesRowPadding: "",
      candidatesCount2: "Human Resources",
      candidatesRowPadding1: "",
      candidatesCount3: "Administrative",
      candidatesRowPadding2: "",
      candidatesRowBorderBottom: "",
      candidatesCount4: "Customer Service",
    },
    {
      candidatesColumnWidth: "134px",
      candidatesColumnFlex: "",
      candidatesColumnMinWidth: "",
      candidatesHeaderPadding: "10px 20px 8px",
      candidatesText: "Location",
      candidatesCount: "London",
      candidatesCount1: "Dubai",
      candidatesRowPadding: "10px 19px 8px",
      candidatesCount2: "Belfast",
      candidatesRowPadding1: "10px 19px 8px",
      candidatesCount3: "New Delhi",
      candidatesRowPadding2: "",
      candidatesRowBorderBottom: "",
      candidatesCount4: "London",
    },
  ]);

  const onDarkContainerClick = useCallback(() => {
    navigate("/");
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
    <div className="w-full relative bg-[#141414] overflow-hidden flex items-end pt-0 px-0 pb-[13px] box-border gap-[672px] leading-[normal] tracking-[normal] mq825:flex-wrap mq450:gap-[168px] mq1410:gap-[336px]">
      <img
        className="h-[1061px] w-[1440px] relative hidden max-w-full z-[0] shrink-0"
        alt=""
        src="./Rectangle-11.svg"
      />
      <div className="h-full w-full absolute !!m-[0 important] top-[0px] right-[0px] bottom-[0px] left-[0px] shrink-0">
        <img
          className="absolute top-[0px] left-[0px] w-[1440px] h-[1024px] object-cover z-[1]"
          alt=""
          src="./Group7@2x.png"
        />
        <div className="absolute top-[433px] left-[236px] rounded-t-none rounded-b-[10px] w-[1180px] h-[687px] z-[2]" />
      </div>
      <div className="ml-[-1316px] mb-[-218px] h-8 w-[644px] relative rounded-md bg-neutral-800 shrink-0 max-w-full" />
      <main className="h-[1048px] flex items-start gap-[270.8px] shrink-0 max-w-full mq825:flex-1 mq825:flex-wrap mq825:min-w-full mq450:gap-[68px] mq1410:gap-[135px]">
        <div className="ml-[-419.2px] h-[114px] flex flex-col items-start pt-[83px] px-0 pb-0 box-border shrink-0">
          <img
            className="w-[148.4px] h-[31px] object-cover shrink-0"
            loading="lazy"
            alt=""
            src="./Top@2x.png"
          />
        </div>
        <main className="self-stretch flex items-start gap-[124.5px] shrink-0 max-w-[127%] text-center text-sm text-gray-gray-700 font-[Helvetica] lg:pl-5 lg:pr-5 lg:box-border mq450:gap-[31px] mq1410:gap-[62px]">
          <section className="self-stretch flex flex-col items-start gap-3.5 max-w-[calc(100%_-_376px)] text-left text-xs text-neutral-100 font-['Spline_Sans'] lg:max-w-full">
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
            <div className="flex-1 flex items-start py-0 px-3.5 box-border max-w-full">
              <div className="self-stretch flex-1 flex items-start gap-[9px] max-w-full">
                <div className="self-stretch shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black flex flex-col items-start z-[3] lg:hidden">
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
                    className="self-stretch h-[50px] max-w-full overflow-hidden shrink-0"
                    loading="lazy"
                    alt=""
                    src="./Nav-item-Dark1.svg"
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
                        src="./Icon6.svg"
                      />
                    </div>
                  </div>
                  <div
                    className="self-stretch flex items-start cursor-pointer"
                    onClick={onDarkContainerClick2}
                  >
                    <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
                      <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
                        <div className="absolute top-[0px] left-[0px] rounded-[80px] bg-neutral-900 w-full h-full" />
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
                        alt=""
                        src="./Icon5.svg"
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
                <section className="self-stretch flex flex-col items-start py-0 pl-0 pr-2.5 text-left text-xs text-neutral-100 font-['Spline_Sans'] lg:hidden">
                  <div className="self-stretch flex-1 shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black flex flex-col items-start py-5 px-0">
                    <div className="self-stretch flex items-start text-base">
                      <div className="flex-1 flex items-center p-2.5">
                        <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] font-semibold flex items-center">
                          Job Positions
                        </div>
                      </div>
                    </div>
                    <div className="self-stretch flex items-start text-sm">
                      <div className="flex-1 flex items-center justify-between p-2.5">
                        <div className="w-[211px] flex items-center gap-3">
                          <img
                            className="h-4 w-4 relative"
                            alt=""
                            src="./All-jobs-icon.svg"
                          />
                          <div className="flex-1 flex items-center justify-between gap-[18px]">
                            <div className="h-[18px] w-[147px] relative tracking-[0.6px] leading-[18px] flex items-center">
                              All
                            </div>
                            <input
                              className="m-0 h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center"
                              type="checkbox"
                            />
                          </div>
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
                            Followed
                          </div>
                        </div>
                        <input
                          className="m-0 h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center"
                          type="checkbox"
                        />
                      </div>
                    </div>
                    <div className="self-stretch flex items-start justify-between text-sm text-neutral-500">
                      <div className="flex-1 flex items-center justify-between p-2.5 gap-0">
                        <div className="flex-1 flex items-center gap-3">
                          <img
                            className="h-3.5 w-3.5 relative"
                            alt=""
                            src="./Involved-jobs-icon.svg"
                          />
                          <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
                            I’m involved in
                          </div>
                        </div>
                        <input
                          className="m-0 h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center"
                          type="checkbox"
                        />
                      </div>
                    </div>
                    <div className="self-stretch flex items-start justify-between text-sm text-neutral-500">
                      <div className="flex-1 flex items-center justify-between p-2.5 gap-0">
                        <div className="flex-1 flex items-center gap-3">
                          <img
                            className="h-4 w-4 relative"
                            alt=""
                            src="./Active-jobs-icon.svg"
                          />
                          <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
                            Active
                          </div>
                        </div>
                        <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-1 text-center text-[10px] text-white">
                          <div className="relative tracking-[0.6px] leading-[18px]">
                            8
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
                            src="./Archived-jobs-icon.svg"
                          />
                          <div className="h-[18px] flex-1 relative tracking-[0.6px] leading-[18px] flex items-center">
                            Archived
                          </div>
                        </div>
                        <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-1 text-center text-[10px] text-white">
                          <div className="relative tracking-[0.6px] leading-[18px]">
                            0
                          </div>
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
                  </div>
                </section>
                <section className="flex-1 flex flex-col items-start gap-[30px] max-w-[calc(100%_-_329px)] text-left text-base text-neutral-100 font-['Spline_Sans'] lg:max-w-full">
                  <div className="self-stretch flex items-center justify-between gap-5 z-[2] mq450:flex-wrap mq450:gap-5">
                    <div className="flex items-center gap-2.5">
                      <div className="h-[18px] w-[92px] relative tracking-[0.6px] leading-[18px] font-semibold flex items-center">
                        All Jobs (5)
                      </div>
                      <img
                        className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                        alt=""
                        src="./Refresh-icon.svg"
                      />
                    </div>
                    <button className="cursor-pointer [border:none] py-0 px-5 bg-white h-[42px] rounded-[3.2px] flex items-center justify-center box-border gap-1">
                      <img
                        className="h-6 w-6 relative"
                        alt=""
                        src="./Add-job-icon.svg"
                      />
                      <div className="flex items-start py-[2.8px] px-[3px]">
                        <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-transparent !bg-clip-text [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-center">
                          Add New Job
                        </div>
                      </div>
                    </button>
                  </div>
                  <div className="self-stretch flex flex-col items-start gap-[27px] max-w-full z-[1] text-center text-xs text-white">
                    <div className="self-stretch flex items-center justify-between gap-5 max-w-full lg:flex-wrap lg:gap-5">
                      <div className="flex items-center gap-3 max-w-full lg:flex-wrap">
                        <div className="flex items-center gap-1.5">
                          <input
                            className="m-0 h-5 w-5 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                            type="checkbox"
                          />
                          <div className="relative leading-[18px]">
                            Select All
                          </div>
                        </div>
                        <div className="flex items-center gap-[19px] max-w-full">
                          <div className="w-[265px] flex flex-col items-start">
                            <div className="self-stretch h-10 rounded-xl bg-charcoal flex flex-col items-start justify-center p-5 box-border">
                              <div className="self-stretch rounded-xl flex items-start gap-2">
                                <img
                                  className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                                  alt=""
                                  src="./search-line2.svg"
                                />
                                <input
                                  className="w-[calc(100%_-_20px)] [border:none] [outline:none] font-['Spline_Sans'] text-sm bg-[transparent] h-5 relative leading-5 text-neutral-500 text-center inline-block min-w-[45px] p-0"
                                  placeholder="Search jobs"
                                  type="text"
                                />
                              </div>
                            </div>
                          </div>
                          <img
                            className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
                            alt=""
                            src="./filter-3-fill.svg"
                          />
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
                        <div className="flex items-center max-w-full">
                          <div className="flex items-center gap-9 mq450:gap-[18px] mq450:flex-wrap">
                            <div className="flex items-center gap-[5px]">
                              <BreadcrumbItem
                                size="Medium"
                                state="Default"
                                showIconLeft={false}
                                itemLabel="Filter by:"
                                showIconRight={false}
                              />
                              <div className="flex items-center gap-3">
                                <button className="cursor-pointer border-[#2737c9] border-solid border-[1px] py-1 px-[9px] bg-[transparent] rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] flex items-center gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative text-sm leading-5 font-['Spline_Sans'] text-[#2737c9] text-center">
                                      Senior
                                    </div>
                                  </div>
                                </button>
                                <button className="cursor-pointer border-[#2737c9] border-solid border-[1px] py-1 px-[9px] bg-[transparent] rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] flex items-center gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative text-sm leading-5 font-['Spline_Sans'] text-[#2737c9] text-center">
                                      Full-time
                                    </div>
                                  </div>
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center gap-[5px]">
                              <BreadcrumbItem
                                size="Medium"
                                state="Default"
                                showIconLeft={false}
                                itemLabel="Sort by:"
                                showIconRight={false}
                              />
                              <button className="cursor-pointer border-[#2737c9] border-solid border-[1px] py-1 px-[9px] bg-[transparent] rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] flex items-center gap-1.5 hover:bg-[#e6e6e6] hover:border-[#4d5ef0] hover:border-solid hover:hover:border-[1px] hover:box-border">
                                <div className="relative text-sm leading-5 font-['Spline_Sans'] text-[#2737c9] text-center">
                                  Most Recent
                                </div>
                                <img
                                  className="h-[15.6px] w-4 relative hidden"
                                  alt=""
                                  src="./Group12.svg"
                                />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-end gap-4">
                        <img
                          className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
                          alt=""
                          src="./More-options-icon.svg"
                        />
                        <img
                          className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
                          alt=""
                          src="./More-options-icon1.svg"
                        />
                      </div>
                    </div>
                    <div className="w-[1068px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex items-start pt-0 px-0 pb-[21.9px] box-border max-w-full text-left text-sm">
                      <div className="h-60 w-[1068px] relative [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] hidden" />
                      <div className="h-[218.1px] w-[1068px] flex flex-col items-start max-w-full">
                        <div className="self-stretch flex items-center">
                          <div className="w-[1068px] flex items-center">
                            <div className="w-[203px] border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start">
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                <div className="relative leading-5 font-medium">
                                  Title
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <input
                                  className="m-0 h-5 w-4 flex py-0.5 px-0 box-border"
                                  type="checkbox"
                                />
                                <div className="relative leading-5">
                                  Senior Marketer
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <input
                                  className="m-0 h-5 w-4 flex py-0.5 px-0 box-border"
                                  type="checkbox"
                                />
                                <div className="relative leading-5">
                                  Financial Manager
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <input
                                  className="m-0 h-5 w-4 flex py-0.5 px-0 box-border"
                                  type="checkbox"
                                />
                                <div className="relative leading-5">
                                  Recruiter
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <input
                                  className="m-0 h-5 w-4 flex py-0.5 px-0 box-border"
                                  type="checkbox"
                                />
                                <div className="relative leading-5">
                                  Administrator
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] flex items-center py-2.5 px-5 gap-2">
                                <input
                                  className="m-0 h-5 w-4 flex py-0.5 px-0 box-border"
                                  type="checkbox"
                                />
                                <div className="relative leading-5">
                                  Executive Assistant
                                </div>
                              </div>
                            </div>
                            {candidatesColumnItems.map((item, index) => (
                              <CandidatesColumn
                                key={index}
                                candidatesColumnWidth={
                                  item.candidatesColumnWidth
                                }
                                candidatesColumnFlex={item.candidatesColumnFlex}
                                candidatesColumnMinWidth={
                                  item.candidatesColumnMinWidth
                                }
                                candidatesHeaderPadding={
                                  item.candidatesHeaderPadding
                                }
                                candidatesText={item.candidatesText}
                                candidatesCount={item.candidatesCount}
                                candidatesCount1={item.candidatesCount1}
                                candidatesRowPadding={item.candidatesRowPadding}
                                candidatesCount2={item.candidatesCount2}
                                candidatesRowPadding1={
                                  item.candidatesRowPadding1
                                }
                                candidatesCount3={item.candidatesCount3}
                                candidatesRowPadding2={
                                  item.candidatesRowPadding2
                                }
                                candidatesRowBorderBottom={
                                  item.candidatesRowBorderBottom
                                }
                                candidatesCount4={item.candidatesCount4}
                              />
                            ))}
                            <div className="flex-1 border-neutral-600 border-solid border-r-[1px] flex flex-col items-start text-center text-[#2737c9]">
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 text-left text-white">
                                <div className="relative leading-5 font-medium">
                                  Tags
                                </div>
                              </div>
                              <div className="self-stretch h-10 bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] box-border flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Senior
                                    </div>
                                  </div>
                                </div>
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Full-time
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="self-stretch h-10 bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] box-border flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Senior
                                    </div>
                                  </div>
                                </div>
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Full-time
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="self-stretch h-10 bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] box-border flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Senior
                                    </div>
                                  </div>
                                </div>
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Full-time
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="self-stretch h-10 bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] box-border flex items-center pt-2.5 px-5 pb-2 gap-2">
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Senior
                                    </div>
                                  </div>
                                </div>
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Full-time
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="self-stretch h-10 bg-[rgba(255,255,255,0)] flex items-center py-2.5 px-5 box-border gap-2">
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Senior
                                    </div>
                                  </div>
                                </div>
                                <div className="h-7 rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] border-[#2737c9] border-solid border-[1px] box-border flex items-center py-1 px-[9px] gap-1.5">
                                  <img
                                    className="h-[15.6px] w-4 relative hidden"
                                    alt=""
                                    src="./Group12.svg"
                                  />
                                  <div className="flex items-center">
                                    <div className="relative leading-5">
                                      Full-time
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-[126px] flex flex-col items-start">
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-5 pb-2">
                                <div className="relative leading-5 font-medium">
                                  Manage
                                </div>
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-5 pb-2 gap-2">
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
                              </div>
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-5 pb-2 gap-2">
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
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-5 pb-2 gap-2">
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
                              </div>
                              <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-5 pb-2 gap-2">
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
                              </div>
                              <div className="self-stretch bg-[rgba(255,255,255,0)] flex items-center justify-end py-2.5 px-5 gap-2">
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
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </section>
          <div className="w-[104.5px] flex flex-col items-start pt-[821.5px] px-0 pb-0 box-border lg:hidden lg:pt-[534px] lg:box-border mq450:pt-[347px] mq450:box-border">
            <b className="relative leading-[140%]">14/06/21</b>
          </div>
          <div className="flex flex-col items-start pt-[822px] px-0 pb-0 text-left text-xs text-gray-gray-500 lg:hidden lg:pt-[534px] lg:box-border mq450:pt-[347px] mq450:box-border">
            <b className="relative leading-[150%]">Edit</b>
          </div>
        </main>
      </main>
    </div>
  );
};

export default EmplAIJobPositionManagement as FunctionComponent;
