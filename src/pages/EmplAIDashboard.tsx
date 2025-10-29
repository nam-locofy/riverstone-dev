import { FunctionComponent, useState, useCallback } from "react";
import PieChart from "../components/PieChart";
import PortalPopup from "../components/PortalPopup";
import { useNavigate } from "react-router-dom";
import TopNav from "../components/TopNav";
import GroupComponent from "../components/GroupComponent";
import Container1 from "../components/Container1";
import Content from "../components/Content";
import Container from "../components/Container";
import CandidatesColumn from "../components/CandidatesColumn";

const EmplAIDashboard = () => {
  const [isPieChart1Open, setPieChart1Open] = useState(false);
  const navigate = useNavigate();
  const [container1Items] = useState([
    {
      icon: "./Icon.svg",
      iconHeight: "30px",
      iconWidth: "30px",
      title: "Candidates",
      count: "40",
      countMargin: "",
    },
    {
      icon: "./Icon1.svg",
      iconHeight: "",
      iconWidth: "",
      title: "Job Positions",
      count: "5",
      countMargin: "0",
    },
    {
      icon: "./Icon2.svg",
      iconHeight: "34px",
      iconWidth: "34px",
      title: "Talent Pools",
      count: "4",
      countMargin: "0",
    },
  ]);
  const [containerItems] = useState([
    {
      contentBackgroundImage: "185.25x171x493668712",
      arrowLeftRightFill: "./arrow-left-right-fill.svg",
      name1: "Antonia Maneta",
      position: "Chief Marketing Officer",
    },
    {
      contentBackgroundImage: "url('./Content7@3x.png')",
      arrowLeftRightFill: "./arrow-left-right-fill.svg",
      name1: "David Sewell",
      position: "Chief Technology Officer",
    },
    {
      contentBackgroundImage: "url('./Content8@3x.png')",
      arrowLeftRightFill: "./arrow-left-right-fill.svg",
      name1: "Mihir Shah",
      position: "President",
    },
    {
      contentBackgroundImage: "url('./Content9@3x.png')",
      arrowLeftRightFill: "./arrow-left-right-fill.svg",
      name1: "Christin Spigai",
      position: "Chief HR Officer",
    },
  ]);
  const [candidatesColumnItems] = useState([
    {
      candidatesColumnWidth: "113px",
      candidatesColumnFlex: "",
      candidatesColumnMinWidth: "",
      candidatesHeaderPadding: "10px 19px 8px 20px",
      candidatesText: "Candidates",
      candidatesCount: "7",
      candidatesCount1: "2",
      candidatesRowPadding: "10px 20px 8px",
      candidatesCount2: "10",
      candidatesRowPadding1: "10px 20px 8px",
      candidatesCount3: "3",
      candidatesRowPadding2: "10px 20px",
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
      candidatesColumnMinWidth: "230px",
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
      candidatesCount4: "Administrative",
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

  const openPieChart1 = useCallback(() => {
    setPieChart1Open(true);
  }, []);

  const closePieChart1 = useCallback(() => {
    setPieChart1Open(false);
  }, []);

  const onContainerClick = useCallback(() => {
    navigate("/emplai-candidates-management");
  }, [navigate]);

  const onContainerClick1 = useCallback(() => {
    navigate("/emplai-job-position-management");
  }, [navigate]);

  const onContainerClick2 = useCallback(() => {
    navigate("/emplai-talent-pools");
  }, [navigate]);

  const onDarkContainerItemClick = useCallback((index: number) => {
    if (index === 0) {
      // onDarkContainerClick();
    }
    if (index === 1) {
      // onDarkClick();
    }
    if (index === 2) {
      // onDarkContainerClick2();
    }
  }, []);
  return (
    <>
      <div className="w-full h-[1972px] relative bg-[#141414] overflow-hidden flex items-start pt-0 px-0 pb-[94px] box-border gap-[252.8px] leading-[normal] tracking-[normal] mq825:gap-[126px] mq450:h-auto mq1410:gap-[63px]">
        <img
          className="h-[1972px] w-[1440px] relative hidden max-w-full z-[0] shrink-0"
          alt=""
          src="./Rectangle-1.svg"
        />
        <div className="h-[1120px] w-full absolute !!m-[0 important] top-[0px] right-[0px] left-[0px] shrink-0">
          <img
            className="absolute top-[0px] left-[0px] w-[1440px] h-[1024px] object-cover z-[1]"
            alt=""
            src="./Group3@2x.png"
          />
          <div className="absolute top-[433px] left-[236px] rounded-t-none rounded-b-[10px] w-[1180px] h-[687px] z-[2]" />
        </div>
        <div className="ml-[-1316px] w-[644px] flex flex-col items-start pt-[1234px] px-0 pb-0 box-border max-w-[calc(100%_-_796px)] shrink-0 mq825:pt-[521px] mq825:box-border mq450:pt-[802px] mq450:box-border mq450:max-w-[calc(100%_-_419px)]">
          <div className="self-stretch h-8 relative rounded-md bg-neutral-800 shrink-0" />
        </div>
        <div className="h-[114px] flex flex-col items-start pt-[83px] pb-0 pl-0 pr-[18px] box-border shrink-0">
          <img
            className="w-[148.4px] h-[31px] object-cover shrink-0"
            loading="lazy"
            alt=""
            src="./Top@2x.png"
          />
        </div>
        <main className="flex items-start py-0 px-0 box-border gap-[124.5px] shrink-0 max-w-full text-center text-sm text-gray-gray-700 font-[Helvetica] mq825:gap-[62px] mq1410:gap-[31px]">
          <section className="flex flex-col items-start gap-3.5 shrink-0 max-w-full">
            <TopNav
              questionLine="./question-line.svg"
              notification2Line="./notification-2-line.svg"
            />
            <div className="flex items-start py-0 px-3.5 box-border max-w-full">
              <div className="flex-1 flex items-start gap-[11px] max-w-full">
                <GroupComponent />
                <div className="flex-1 flex flex-col items-end gap-5 max-w-[calc(100%_-_81px)]">
                  <header className="self-stretch flex items-center py-0 pl-2 pr-0 gap-6">
                    {container1Items.map((item, index) => (
                      <Container1
                        key={index}
                        icon={item.icon}
                        iconHeight={item.iconHeight}
                        iconWidth={item.iconWidth}
                        title={item.title}
                        count={item.count}
                        countMargin={item.countMargin}
                        onDarkContainerClick={() =>
                          onDarkContainerItemClick(index)
                        }
                      />
                    ))}
                  </header>
                  <section className="self-stretch h-[106px] rounded-[20px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex flex-col items-start justify-center py-0 px-5 box-border z-[3] text-left text-xl text-white font-['Spline_Sans']">
                    <div className="w-[1216px] flex flex-col items-start gap-[13px]">
                      <div className="self-stretch h-[30px] relative leading-[30px] font-medium inline-block mq1410:text-base mq1410:leading-6">
                        Hi John! Recently, you worked on...
                      </div>
                      <div className="self-stretch flex items-center flex-wrap content-center gap-x-[15px] gap-y-2 text-sm">
                        <div className="rounded-lg border-neutral-500 border-solid border-[1px] flex items-center py-[3px] px-[13px] gap-2.5">
                          <img
                            className="h-5 w-5 relative"
                            alt=""
                            src="./Group6.svg"
                          />
                          <div className="relative leading-5 font-medium">
                            Next Recruitment - Q...
                          </div>
                        </div>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5 hover:bg-[rgba(115,115,115,0.09)] hover:border-[#737373] hover:border-solid hover:hover:border-[1px] hover:box-border">
                          <img
                            className="h-5 w-5 relative rounded-[50%] object-cover"
                            alt=""
                            src="./Ellipse1@2x.png"
                          />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Anna Jansen
                          </div>
                        </button>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5 hover:bg-[rgba(115,115,115,0.09)] hover:border-[#737373] hover:border-solid hover:hover:border-[1px] hover:box-border">
                          <img
                            className="h-5 w-5 relative"
                            alt=""
                            src="./Group6.svg"
                          />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Rising Starts
                          </div>
                        </button>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5 hover:bg-[rgba(115,115,115,0.09)] hover:border-[#737373] hover:border-solid hover:hover:border-[1px] hover:box-border">
                          <img
                            className="h-5 w-5 relative rounded-[50%] object-cover"
                            alt=""
                            src="./Ellipse3@2x.png"
                          />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Mariela Vasquez
                          </div>
                        </button>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5">
                          <div className="h-2.5 w-2.5 relative rounded-[50%] bg-secondary-green-600" />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Senior Marketer
                          </div>
                        </button>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5 hover:bg-[rgba(115,115,115,0.09)] hover:border-[#737373] hover:border-solid hover:hover:border-[1px] hover:box-border">
                          <img
                            className="h-5 w-5 relative rounded-[50%] object-cover"
                            alt=""
                            src="./Ellipse2@2x.png"
                          />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Kendall McClure
                          </div>
                        </button>
                        <button className="cursor-pointer border-neutral-500 border-solid border-[1px] py-[3px] px-[13px] bg-[transparent] rounded-lg flex items-center gap-2.5 hover:bg-[rgba(115,115,115,0.09)] hover:border-[#737373] hover:border-solid hover:hover:border-[1px] hover:box-border">
                          <img
                            className="h-5 w-5 relative rounded-[50%] object-cover"
                            alt=""
                            src="./Ellipse@2x.png"
                          />
                          <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-left">
                            Kevin Hernandez
                          </div>
                        </button>
                      </div>
                    </div>
                  </section>
                  <div className="self-stretch flex items-start justify-end py-0 pl-0 pr-2 box-border max-w-full">
                    <div className="w-[1305px] flex flex-col items-start gap-[33px] max-w-full mq825:gap-4">
                      <section className="self-stretch flex items-center gap-6 max-w-full text-left text-xs text-[#464e5f] font-[Epilogue] mq450:flex-wrap">
                        <div className="h-[305px] w-[862px] flex items-start max-w-full lg:min-w-full mq825:h-auto mq450:flex-1">
                          <div className="rounded-[20px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex flex-col items-start pt-0 px-0 pb-[25px] box-border gap-[0.2px] max-w-full z-[1]">
                            <div className="w-[861.6px] h-[305px] relative hidden" />
                            <div className="w-[862px] h-[305px] relative rounded-[20px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] hidden" />
                            <div className="overflow-hidden flex items-start pt-6 px-[18px] pb-[11.8px] box-border max-w-full z-[2]">
                              <div className="h-[70.8px] w-[680.2px] relative hidden" />
                              <div className="relative font-medium hidden opacity-[0.4]">
                                Chart Value
                              </div>
                              <div className="w-[823px] flex items-center justify-between gap-5 max-w-full text-sm text-white font-['Spline_Sans'] mq825:flex-wrap mq825:gap-5">
                                <div className="flex items-center gap-6">
                                  <div className="flex items-center">
                                    <div className="flex items-center">
                                      <div className="h-[35px] rounded-md bg-neutral-800 flex items-start py-2 px-4 box-border">
                                        <div className="flex items-center gap-2">
                                          <div className="flex items-center justify-center">
                                            <div className="relative leading-5">
                                              Candidates
                                            </div>
                                          </div>
                                          <img
                                            className="h-[18px] w-[18px] relative"
                                            alt=""
                                            src="./Filter-Icon2.svg"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-center">
                                    <div className="flex items-center">
                                      <div className="h-[35px] rounded-md bg-neutral-800 flex items-start py-2 px-4 box-border">
                                        <div className="flex items-center gap-2">
                                          <div className="flex items-center justify-center">
                                            <div className="relative leading-5">
                                              Last 2 weeks
                                            </div>
                                          </div>
                                          <img
                                            className="h-[18px] w-[18px] relative"
                                            alt=""
                                            src="./Filter-Icon2.svg"
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="overflow-hidden flex items-start justify-center flex-wrap content-start text-xs text-[rgba(255,255,255,0.7)]">
                                  <div className="overflow-hidden flex items-center p-1 gap-1">
                                    <img
                                      className="h-4 w-4 relative"
                                      alt=""
                                      src="./LegendNode.svg"
                                    />
                                    <div className="relative leading-[18px]">
                                      Candidates
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-start py-0 px-[7px] box-border max-w-full text-right text-[rgba(255,255,255,0.7)] font-['Spline_Sans']">
                              <div className="flex items-start gap-[10.4px] max-w-full lg:flex-wrap">
                                <div className="flex flex-col items-start pt-[5px] px-0 pb-0">
                                  <div className="flex flex-col items-end gap-[23.3px]">
                                    <div className="w-[33.5px] h-[17.7px] relative leading-[18px] inline-block z-[2]">
                                      40
                                    </div>
                                    <div className="w-[33.5px] h-[17.7px] relative leading-[18px] inline-block z-[2]">
                                      30
                                    </div>
                                    <div className="w-[32.1px] h-[17.7px] relative leading-[18px] inline-block z-[2]">
                                      20
                                    </div>
                                    <div className="w-[27.7px] h-[17.7px] relative leading-[18px] inline-block z-[2]">
                                      10
                                    </div>
                                    <div className="w-[11.7px] h-[17.7px] relative leading-[18px] inline-block z-[2]">
                                      0
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-col items-end max-w-full text-left text-white">
                                  <div className="w-[787.3px] h-[196px] flex flex-col items-end pt-[13px] pb-0 pl-0 pr-[9px] box-border relative max-w-full">
                                    <div className="overflow-hidden flex flex-col items-end pt-0 pb-[18px] pl-0 pr-[169px] gap-10 z-[2] mq825:pr-[84px] mq825:box-border mq1410:gap-5 mq1410:pr-5 mq1410:box-border">
                                      <div className="w-[619px] h-px relative bg-[rgba(70,78,95,0.04)]" />
                                      <div className="w-[619px] h-px relative bg-[rgba(70,78,95,0.04)]" />
                                      <div className="w-[619px] h-px relative bg-[rgba(70,78,95,0.04)]" />
                                      <div className="w-[619px] h-px relative bg-[rgba(70,78,95,0.04)]" />
                                      <div className="w-[619px] h-px relative bg-[rgba(70,78,95,0.04)]" />
                                    </div>
                                    <img
                                      className="w-full h-full absolute !!m-[0 important] top-[0px] right-[0px] z-[4]"
                                      alt=""
                                      src="./Graph-Container.svg"
                                    />
                                    <div className="w-[435.3px] flex items-start justify-center py-0 px-5 box-border max-w-full mt-[-162px] relative">
                                      <div className="flex flex-col items-start py-0 pl-0 pr-[18px] relative">
                                        <div className="rounded-border-radius bg-[#777883] flex flex-col items-start py-2 px-3 gap-2 z-[0]">
                                          <div className="relative leading-[18px] font-medium">
                                            24 August 2024
                                          </div>
                                          <div className="flex items-start gap-1 font-[Inter]">
                                            <div className="flex flex-col items-start gap-2">
                                              <div className="flex items-center font-['Spline_Sans']">
                                                <div className="relative leading-[18px]">
                                                  Candidates:
                                                </div>
                                              </div>
                                              <div className="hidden items-center gap-2">
                                                <div className="h-3 w-3 relative bg-dataset-2 border-[rgba(255,255,255,0.56)] border-solid border-[1px] box-border" />
                                                <div className="relative leading-[18px]">
                                                  Dataset name:
                                                </div>
                                              </div>
                                              <div className="hidden items-center gap-2">
                                                <div className="h-3 w-3 relative bg-dataset-3 border-[rgba(255,255,255,0.56)] border-solid border-[1px] box-border shrink-0" />
                                                <div className="relative leading-[18px] shrink-0">
                                                  My dataset name:
                                                </div>
                                              </div>
                                              <div className="hidden items-center gap-2">
                                                <div className="h-3 w-3 relative bg-dataset-4 border-[rgba(255,255,255,0.56)] border-solid border-[1px] box-border" />
                                                <div className="relative leading-[18px]">
                                                  Dataset name:
                                                </div>
                                              </div>
                                              <div className="hidden items-center gap-2">
                                                <div className="h-3 w-3 relative bg-dataset-5 border-[rgba(255,255,255,0.56)] border-solid border-[1px] box-border" />
                                                <div className="relative leading-[18px]">
                                                  Dataset name:
                                                </div>
                                              </div>
                                            </div>
                                            <div className="flex flex-col items-start gap-2">
                                              <div className="relative leading-[18px] font-medium font-['Spline_Sans']">
                                                28
                                              </div>
                                              <div className="relative leading-[18px] font-semibold hidden">
                                                15
                                              </div>
                                              <div className="relative leading-[18px] font-semibold hidden">
                                                32
                                              </div>
                                              <div className="relative leading-[18px] font-semibold hidden">
                                                2455
                                              </div>
                                              <div className="relative leading-[18px] font-semibold hidden">
                                                4
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <img
                                          className="w-1.5 h-3 absolute !!m-[0 important] top-[calc(50%_-_6px)] left-[-6px] z-[1]"
                                          alt=""
                                          src="./left.svg"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  <div className="w-[786.5px] flex items-start justify-between gap-5 max-w-full z-[1] mt-[-5px] relative text-center lg:flex-wrap lg:gap-5">
                                    <div className="relative leading-[18px]">
                                      16 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      17 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      18 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      19 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      20 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      21 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      22 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      23 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      24 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      25 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      26 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      27 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      28 Aug
                                    </div>
                                    <div className="relative leading-[18px]">
                                      29 Aug
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="h-[305px] w-[419px] rounded-[20px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex items-start pt-[17px] px-[23px] pb-[15px] box-border max-w-full text-[10px] text-white font-['Spline_Sans'] mq825:min-w-full mq450:flex-1">
                          <div className="w-[373px] flex flex-col items-end gap-[7px]">
                            <div className="self-stretch h-[219px] flex flex-col items-start pt-[7px] px-2.5 pb-[7.5px] box-border relative gap-[116px] mq1410:gap-[58px]">
                              <div className="w-[64.66%] h-[82.37%] absolute !!m-[0 important] top-[8.81%] right-[17.67%] bottom-[8.81%] left-[17.67%] text-base">
                                <div className="absolute h-full w-[74.67%] top-[0px] right-[12.65%] bottom-[0px] left-[12.69%] rounded-[50%] bg-[#6a2bbc]" />
                                <div className="absolute h-full w-[74.67%] top-[0px] right-[12.65%] bottom-[0px] left-[12.69%] rounded-[50%] bg-violet-500 z-[1]" />
                                <div className="absolute h-full w-[74.67%] top-[0px] right-[12.65%] bottom-[0px] left-[12.69%] rounded-[50%] bg-[#f587ff] z-[2]" />
                                <div className="absolute h-full w-[74.67%] top-[0px] right-[12.65%] bottom-[0px] left-[12.69%] rounded-[50%] bg-[#2241e0] z-[3]" />
                                <div className="absolute h-full w-[74.67%] top-[0px] right-[12.65%] bottom-[0px] left-[12.69%] rounded-[50%] bg-[#618af4] z-[4]" />
                                <div className="absolute h-[23.28%] w-[14.93%] top-[35.31%] right-[42.33%] bottom-[41.41%] left-[42.74%] flex flex-col items-center justify-center">
                                  <div className="relative leading-9 font-semibold">
                                    40
                                  </div>
                                  <div className="w-[66px] relative text-[10px] text-center inline-block mt-[-6px]">
                                    <p className="m-0">Total</p>
                                    <p className="m-0">Candidates</p>
                                  </div>
                                </div>
                              </div>
                              <div className="w-[94.83%] !!m-[0 important] absolute h-[75.39%] top-[11.05%] right-[2.6%] bottom-[13.56%] left-[2.57%] flex items-end justify-between pt-0 px-0 pb-[2.3px] box-border gap-5 z-[6]">
                                <div className="mb-[-2.3px] flex flex-col items-start gap-[60px]">
                                  <img
                                    className="w-[128.4px] h-[10.3px] relative"
                                    loading="lazy"
                                    alt=""
                                    src="./Label4.svg"
                                  />
                                  <div className="flex flex-col items-start gap-[48.3px]">
                                    <div className="flex items-start relative">
                                      <img
                                        className="h-px w-[89.2px] absolute !!m-[0 important] top-[17.2px] right-[-11.8px] shrink-0"
                                        alt=""
                                        src="./Label3.svg"
                                      />
                                      <div className="w-[77px] flex flex-col items-start gap-[3px] z-[1] shrink-0">
                                        <div className="self-stretch relative leading-[18px]">
                                          Administrative
                                        </div>
                                        <div className="w-[18px] rounded-[5px] bg-white flex items-center justify-center text-center text-xs text-[#2241e0]">
                                          <div className="relative leading-[18px]">
                                            6
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <img
                                      className="w-[126.1px] h-[7.5px] relative"
                                      loading="lazy"
                                      alt=""
                                      src="./Label2.svg"
                                    />
                                  </div>
                                </div>
                                <div className="flex flex-col items-end gap-[105.8px]">
                                  <div className="flex items-start relative">
                                    <img
                                      className="h-[5.5px] w-[106.4px] absolute !!m-[0 important] bottom-[17.6px] left-[-60px] shrink-0"
                                      loading="lazy"
                                      alt=""
                                      src="./Label0.svg"
                                    />
                                    <div className="flex items-start shrink-0 z-[7]">
                                      <div className="h-11 flex flex-col items-end justify-center gap-[3px]">
                                        <div className="relative leading-[18px]">
                                          Marketing
                                        </div>
                                        <div className="w-[18px] rounded-[5px] bg-white flex items-center justify-center text-center text-xs text-[#6a2bbc]">
                                          <div className="relative leading-[18px]">
                                            12
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <img
                                    className="w-[123.3px] h-[7.2px] relative shrink-0"
                                    loading="lazy"
                                    alt=""
                                    src="./Label1.svg"
                                  />
                                </div>
                              </div>
                              <div className="h-11 flex flex-col items-start gap-[3px] z-[4]">
                                <div className="relative leading-[18px]">
                                  Customer Service
                                </div>
                                <div className="w-[18px] rounded-[5px] bg-white flex items-center justify-center text-center text-xs text-[#618af4]">
                                  <div className="relative leading-[18px]">
                                    7
                                  </div>
                                </div>
                              </div>
                              <div className="w-[353px] flex items-end justify-between gap-5">
                                <div className="flex flex-col items-start gap-[3px] z-[2]">
                                  <div className="relative leading-[18px]">
                                    Human Resources
                                  </div>
                                  <div className="w-[18px] rounded-[5px] bg-white flex items-center justify-center text-center text-xs text-[#f587ff]">
                                    <div className="relative leading-[18px]">
                                      7
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-start z-[7]">
                                  <div className="h-11 flex flex-col items-end justify-center gap-[3px]">
                                    <div className="relative leading-[18px]">
                                      Finance
                                    </div>
                                    <div className="w-[18px] rounded-[5px] bg-white flex items-center justify-center text-center text-xs text-[#6a2bbc]">
                                      <div className="relative leading-[18px]">
                                        8
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-[296px] h-[47px] overflow-hidden shrink-0 flex items-center justify-end flex-wrap content-center gap-0">
                              <div className="overflow-hidden flex items-center p-1">
                                <img
                                  className="h-4 w-4 relative"
                                  alt=""
                                  src="./LegendNode5.svg"
                                />
                                <div className="relative leading-[18px]">
                                  Marketing
                                </div>
                              </div>
                              <div className="overflow-hidden flex items-center p-1">
                                <img
                                  className="h-4 w-4 relative"
                                  alt=""
                                  src="./LegendNode1.svg"
                                />
                                <div className="relative leading-[18px]">
                                  Finance
                                </div>
                              </div>
                              <div className="overflow-hidden flex items-center p-1">
                                <img
                                  className="h-4 w-4 relative"
                                  alt=""
                                  src="./LegendNode2.svg"
                                />
                                <div className="relative leading-[18px]">
                                  Human Resources
                                </div>
                              </div>
                              <div className="overflow-hidden flex items-center p-1">
                                <img
                                  className="h-4 w-4 relative"
                                  alt=""
                                  src="./LegendNode3.svg"
                                />
                                <div className="relative leading-[18px]">
                                  Administrative
                                </div>
                              </div>
                              <div className="overflow-hidden flex items-center p-1">
                                <img
                                  className="h-4 w-4 relative"
                                  alt=""
                                  src="./LegendNode4.svg"
                                />
                                <div className="relative leading-[18px]">
                                  Customer Service
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </section>
                      <div className="self-stretch h-[490px] flex items-start gap-[33px] max-w-full lg:h-auto lg:flex-wrap mq825:gap-4">
                        <section className="h-[490px] w-[419px] rounded-[10px] border-[#373737] border-solid border-[1px] box-border overflow-hidden shrink-0 flex items-start max-w-full text-left text-xl text-white font-['Spline_Sans'] lg:flex-1 mq825:min-w-full">
                          <div className="ml-[-520px] h-[866px] bg-neutral-black overflow-hidden flex flex-col items-end pt-[409px] pb-[377px] pl-[425px] pr-[651px] box-border shrink-0 max-w-[382%] mq825:pt-[173px] mq825:pb-[159px] mq825:pl-[212px] mq825:pr-[325px] mq825:box-border mq450:pt-[266px] mq450:pb-[245px] mq450:box-border mq1410:pl-5 mq1410:pr-5 mq1410:box-border">
                            <div className="w-[1590px] h-[866px] relative bg-neutral-black hidden" />
                            <div className="mt-[-428px] w-[514px] h-[428px] relative max-w-full">
                              <div className="absolute top-[0px] left-[0px] w-full h-[284px] flex flex-col items-start pt-[19px] pb-[147px] pl-[95px] pr-0 box-border max-w-full mq825:pl-[47px] mq825:box-border mq1410:pl-5 mq1410:box-border">
                                <img
                                  className="w-full h-full absolute !!m-[0 important] top-[0px] bottom-[0px] left-[-0.7px] max-h-full z-[1]"
                                  alt=""
                                  src="./Group5.svg"
                                />
                                <div className="w-[419px] flex items-start pt-6 px-6 pb-4 box-border max-w-full z-[2]">
                                  <div className="flex-1 flex items-start gap-2">
                                    <img
                                      className="h-6 w-6 relative hidden"
                                      alt=""
                                      src="./error-warning-line.svg"
                                    />
                                    <h3 className="m-0 h-[35px] w-[331px] relative text-[length:inherit] leading-[30px] font-medium font-[inherit] inline-block mq1410:text-base mq1410:leading-6">
                                      AI - Generate Synechron format CVs
                                    </h3>
                                  </div>
                                </div>
                                <div className="w-[419px] flex items-start pt-0 px-6 pb-4 box-border gap-2 max-w-full z-[3] mt-[-11px] relative text-base">
                                  <div className="h-6 w-6 relative hidden" />
                                  <div className="flex-1 relative">
                                    Upload or drag and drop a CV file(s) to
                                    generate your Synechron format CV (PPTX,
                                    DOC, PDF)
                                  </div>
                                </div>
                              </div>
                              <div className="absolute top-[137px] left-[95px] w-[419px] h-[291px] flex items-start p-6 box-border">
                                <label
                                  className="cursor-pointer"
                                  htmlFor="file-1:893"
                                >
                                  <Content />
                                </label>
                                <input
                                  className="hidden"
                                  type="file"
                                  id="file-1:893"
                                />
                              </div>
                            </div>
                            <div className="flex items-start justify-end py-0 px-px box-border max-w-full">
                              <div className="w-[417px] flex items-center justify-end pt-4 px-6 pb-6 box-border max-w-full">
                                <button className="cursor-pointer [border:none] py-1.5 px-2 bg-[transparent] h-10 rounded [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border">
                                  <img
                                    className="h-5 w-5 relative hidden"
                                    alt=""
                                    src="./add-fill1.svg"
                                  />
                                  <div className="flex items-start py-[3.5px] px-1 gap-2">
                                    <img
                                      className="h-[16.9px] w-[14.8px] relative"
                                      alt=""
                                      src="./Group1.svg"
                                    />
                                    <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-center">
                                      Generate Synechron CV
                                    </div>
                                  </div>
                                  <img
                                    className="h-5 w-5 relative hidden"
                                    alt=""
                                    src="./add-fill1.svg"
                                  />
                                </button>
                              </div>
                            </div>
                          </div>
                        </section>
                        <section
                          className="self-stretch flex-1 rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border overflow-hidden flex items-start min-w-[554px] max-w-full cursor-pointer text-left text-xl text-white font-['Spline_Sans'] mq825:min-w-full"
                          onClick={openPieChart1}
                        >
                          <div className="mt-[-70px] ml-[-520px] w-[1825px] overflow-hidden shrink-0 flex flex-col items-end pt-[88px] px-[453px] pb-[307px] box-border gap-[3px] max-w-[215%] lg:pt-[57px] lg:pb-[200px] lg:box-border mq825:pl-[226px] mq825:pr-[226px] mq825:box-border mq1410:pt-[37px] mq1410:px-5 mq1410:pb-[130px] mq1410:box-border">
                            <img
                              className="w-[1590px] h-[866px] relative hidden"
                              alt=""
                            />
                            <div className="flex items-start justify-end py-0 px-[21px] box-border max-w-full">
                              <div className="flex items-start relative max-w-full">
                                <img
                                  className="h-[608.6px] w-[1103px] absolute !!m-[0 important] top-[-315px] left-[-155px] z-[1] shrink-0"
                                  alt=""
                                  src="./Group4.svg"
                                />
                                <div className="w-[807px] flex flex-col items-start gap-7 max-w-full z-[1] shrink-0">
                                  <div className="self-stretch flex flex-col items-start gap-[11px]">
                                    <div className="self-stretch flex flex-col items-start">
                                      <div className="self-stretch flex flex-col items-start">
                                        <div className="self-stretch flex flex-col items-start">
                                          <div className="self-stretch flex items-center justify-between">
                                            <h3 className="m-0 relative text-[length:inherit] leading-[30px] font-medium font-[inherit] mq1410:text-base mq1410:leading-6">{`Schedule an AI-driven interviews for your candidates `}</h3>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="w-[590px] relative text-sm leading-5 inline-block">
                                      Pick an AI avatar of one of our senior
                                      Synechron members to schedule an AI-driven
                                      interview with your open positions’
                                      candidates.
                                    </div>
                                  </div>
                                  <div className="self-stretch flex flex-col items-center gap-7 text-base">
                                    <div className="self-stretch relative leading-6 font-medium">{`Choose an AI avatar for your next job interview `}</div>
                                    <div className="self-stretch flex items-center justify-center gap-[22px] mq825:grid-cols-[minmax(139px,_1fr)] mq450:flex-wrap mq450:justify-center mq450:grid-cols-[repeat(2,_minmax(139px,_241px))]">
                                      {containerItems.map((item, index) => (
                                        <Container
                                          key={index}
                                          contentBackgroundImage={
                                            item.contentBackgroundImage
                                          }
                                          arrowLeftRightFill={
                                            item.arrowLeftRightFill
                                          }
                                          name1={item.name1}
                                          position={item.position}
                                        />
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="w-[420px] flex items-center justify-end pt-4 px-6 pb-6 box-border max-w-full">
                              <button className="cursor-pointer [border:none] py-1.5 px-2 bg-[transparent] h-10 rounded [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border">
                                <img
                                  className="h-5 w-5 relative hidden"
                                  alt=""
                                  src="./add-fill1.svg"
                                />
                                <div className="flex items-start py-[3.5px] px-1 gap-2">
                                  <img
                                    className="h-[16.9px] w-[14.8px] relative"
                                    alt=""
                                    src="./Group1.svg"
                                  />
                                  <div className="relative text-sm leading-5 font-medium font-['Spline_Sans'] text-white text-center">
                                    Schedule AI-driven Interview
                                  </div>
                                </div>
                                <img
                                  className="h-5 w-5 relative hidden"
                                  alt=""
                                  src="./add-fill1.svg"
                                />
                              </button>
                            </div>
                          </div>
                        </section>
                      </div>
                      <div className="self-stretch flex flex-col items-start gap-12 max-w-full mq825:gap-6">
                        <section className="self-stretch flex flex-col items-start gap-[13px] max-w-full text-left text-xl text-white font-['Spline_Sans']">
                          <h3 className="m-0 w-[270px] h-[30px] relative text-[length:inherit] leading-[30px] font-medium font-[inherit] inline-block mq1410:text-base mq1410:leading-6">
                            My Open Job Positions
                          </h3>
                          <div className="self-stretch flex flex-col items-start max-w-full text-sm">
                            <div className="self-stretch h-60 [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex items-start pt-0 px-0 pb-[21.9px] box-border max-w-full lg:h-auto">
                              <div className="h-60 w-[1305px] relative [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] hidden" />
                              <div className="h-[218.1px] w-[1305px] flex flex-col items-start max-w-full lg:h-auto">
                                <div className="self-stretch flex items-center">
                                  <div className="flex-1 flex items-center flex-wrap content-center gap-0 [row-gap:20px]">
                                    <div className="w-[267px] border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start">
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
                                    {candidatesColumnItems.map(
                                      (item, index) => (
                                        <CandidatesColumn
                                          key={index}
                                          candidatesColumnWidth={
                                            item.candidatesColumnWidth
                                          }
                                          candidatesColumnFlex={
                                            item.candidatesColumnFlex
                                          }
                                          candidatesColumnMinWidth={
                                            item.candidatesColumnMinWidth
                                          }
                                          candidatesHeaderPadding={
                                            item.candidatesHeaderPadding
                                          }
                                          candidatesText={item.candidatesText}
                                          candidatesCount={item.candidatesCount}
                                          candidatesCount1={
                                            item.candidatesCount1
                                          }
                                          candidatesRowPadding={
                                            item.candidatesRowPadding
                                          }
                                          candidatesCount2={
                                            item.candidatesCount2
                                          }
                                          candidatesRowPadding1={
                                            item.candidatesRowPadding1
                                          }
                                          candidatesCount3={
                                            item.candidatesCount3
                                          }
                                          candidatesRowPadding2={
                                            item.candidatesRowPadding2
                                          }
                                          candidatesRowBorderBottom={
                                            item.candidatesRowBorderBottom
                                          }
                                          candidatesCount4={
                                            item.candidatesCount4
                                          }
                                        />
                                      ),
                                    )}
                                    <div className="w-[285px] border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start text-center text-[#2737c9]">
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
                                    <div className="w-[78px] flex flex-col items-start">
                                      <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-[11px] pb-2">
                                        <div className="relative leading-5 font-medium">
                                          Manage
                                        </div>
                                      </div>
                                      <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-[11px] pb-2 gap-2">
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./Edit-Icon1.svg"
                                        />
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./More-Icon1.svg"
                                        />
                                      </div>
                                      <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-[11px] pb-2 gap-2">
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./Edit-Icon1.svg"
                                        />
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./More-Icon1.svg"
                                        />
                                      </div>
                                      <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-[11px] pb-2 gap-2">
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./Edit-Icon1.svg"
                                        />
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./More-Icon1.svg"
                                        />
                                      </div>
                                      <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 px-[11px] pb-2 gap-2">
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./Edit-Icon1.svg"
                                        />
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./More-Icon1.svg"
                                        />
                                      </div>
                                      <div className="self-stretch bg-[rgba(255,255,255,0)] flex items-center justify-end py-2.5 px-[11px] gap-2">
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./Edit-Icon1.svg"
                                        />
                                        <img
                                          className="h-5 w-5 relative"
                                          alt=""
                                          src="./More-Icon1.svg"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="w-[78px] flex flex-col items-start text-center text-base">
                            <div className="self-stretch relative leading-6 font-medium">
                              View more
                            </div>
                            <div className="self-stretch h-0.5 relative bg-[#fbff91]" />
                          </div>
                        </section>
                        <section className="self-stretch flex flex-col items-start gap-[26px] max-w-full text-left text-xl text-white font-['Spline_Sans']">
                          <h3 className="m-0 w-[270px] h-[30px] relative text-[length:inherit] leading-[30px] font-medium font-[inherit] inline-block mq1410:text-base mq1410:leading-6">
                            List of candidates
                          </h3>
                          <div className="self-stretch h-60 flex flex-col items-end max-w-full text-sm lg:h-auto">
                            <div className="self-stretch h-60 [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex items-start pt-0 px-0 pb-[80.4px] box-border max-w-full lg:h-auto">
                              <div className="h-60 w-[1305px] relative [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] hidden" />
                              <div className="h-[159.6px] w-[1305px] flex flex-col items-start max-w-full lg:h-auto">
                                <div className="self-stretch flex items-center flex-wrap content-center gap-0 [row-gap:20px]">
                                  <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[159px]">
                                    <div className="self-stretch rounded-tl rounded-tr-none rounded-b-none bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5 font-medium">{`Name `}</div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <input
                                        className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                                        type="checkbox"
                                      />
                                      <img
                                        className="h-5 w-5 relative rounded-[50%] object-cover"
                                        alt=""
                                        src="./Candidate-Score@2x.png"
                                      />
                                      <div className="relative leading-5">
                                        Conor Moreno
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <input
                                        className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                                        type="checkbox"
                                      />
                                      <img
                                        className="h-5 w-5 relative rounded-[50%] object-cover"
                                        alt=""
                                        src="./Avatar@2x.png"
                                      />
                                      <div className="relative leading-5">
                                        Serena Uppin
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <input
                                        className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                                        type="checkbox"
                                      />
                                      <img
                                        className="h-5 w-5 relative rounded-[50%] object-cover"
                                        alt=""
                                        src="./Ellipse@2x.png"
                                      />
                                      <div className="relative leading-5">
                                        Kevin Hernandez
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <input
                                        className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                                        type="checkbox"
                                      />
                                      <img
                                        className="h-5 w-5 relative rounded-[50%] object-cover"
                                        alt=""
                                        src="./Candidate-Score-Stage@2x.png"
                                      />
                                      <div className="relative leading-5">
                                        Scot Highlinder
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <input
                                        className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                                        type="checkbox"
                                      />
                                      <img
                                        className="h-5 w-5 relative rounded-[50%] object-cover"
                                        alt=""
                                        src="./Ellipse1@2x.png"
                                      />
                                      <div className="relative leading-5">{`Anna Jansen `}</div>
                                    </div>
                                  </div>
                                  <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[159px]">
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5 font-medium">
                                        Average Score
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <img
                                        className="h-[17px] w-[17px] relative"
                                        alt=""
                                        src="./Score-Icon3.svg"
                                      />
                                      <div className="relative leading-5">
                                        0%
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <img
                                        className="h-[17px] w-[17px]"
                                        alt=""
                                        src="./Score-Icon2.svg"
                                      />
                                      <div className="relative leading-5">
                                        100%
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        ---
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <img
                                        className="h-[17px] w-[17px] relative"
                                        alt=""
                                        src="./Score-Icon2.svg"
                                      />
                                      <div className="relative leading-5">
                                        100%
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <img
                                        className="h-[17px] w-[17px] relative"
                                        alt=""
                                        src="./Score-Icon1.svg"
                                      />
                                      <div className="relative leading-5">
                                        75%
                                      </div>
                                    </div>
                                  </div>
                                  <CandidatesColumn
                                    candidatesColumnWidth="unset"
                                    candidatesColumnFlex="1"
                                    candidatesColumnMinWidth="159px"
                                    candidatesHeaderPadding="10px 20px 8px"
                                    candidatesText="Job"
                                    candidatesCount="Recruiter"
                                    candidatesCount1="Sr Marketer"
                                    candidatesRowPadding="10px 20px 8px"
                                    candidatesCount2="Executive A..."
                                    candidatesRowPadding1="10px 20px 8px"
                                    candidatesCount3="Financial M..."
                                    candidatesRowPadding2="10px 20px 8px"
                                    candidatesRowBorderBottom="1px solid #6e6e6e"
                                    candidatesCount4="Sr Marketer"
                                  />
                                  <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[159px]">
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5 font-medium">{`Stage `}</div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        Sourced
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        Evaluation
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        Phone Interview
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <img
                                        className="h-[18px] w-[18px] relative"
                                        alt=""
                                        src="./Stage-Icon.svg"
                                      />
                                      <div className="relative leading-5">
                                        Hired
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        Lack of knewledge
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[159px]">
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                                      <div className="relative leading-5 font-medium">
                                        Date Created
                                      </div>
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Filter-Icon1.svg"
                                      />
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        1 day ago
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        2 days ago
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        3 weeks ago
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        1 month ago
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                                      <div className="relative leading-5">
                                        1 month ago
                                      </div>
                                    </div>
                                  </div>
                                  <div className="w-[78px] flex flex-col items-start">
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[15px] pr-[11px]">
                                      <div className="relative leading-5 font-medium">
                                        Manage
                                      </div>
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[19px] pr-[11px] gap-2">
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Edit-Icon1.svg"
                                      />
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./More-Icon1.svg"
                                      />
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[19px] pr-[11px] gap-2">
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Edit-Icon1.svg"
                                      />
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./More-Icon1.svg"
                                      />
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[19px] pr-[11px] gap-2">
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Edit-Icon1.svg"
                                      />
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./More-Icon1.svg"
                                      />
                                    </div>
                                    <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[19px] pr-[11px] gap-2">
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Edit-Icon1.svg"
                                      />
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./More-Icon1.svg"
                                      />
                                    </div>
                                    <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[19px] pr-[11px] gap-2">
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./Edit-Icon1.svg"
                                      />
                                      <img
                                        className="h-5 w-5 relative"
                                        alt=""
                                        src="./More-Icon1.svg"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="w-[78px] flex flex-col items-start text-center text-base">
                            <div className="self-stretch relative leading-6 font-medium">
                              View more
                            </div>
                            <div className="self-stretch h-0.5 relative bg-[#fbff91]" />
                          </div>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <div className="w-[104.5px] flex flex-col items-start pt-[821.5px] px-0 pb-0 box-border shrink-0 lg:pt-[534px] lg:box-border mq1410:pt-[347px] mq1410:box-border">
            <b className="relative leading-[140%] shrink-0">14/06/21</b>
          </div>
          <div className="flex flex-col items-start pt-[822px] px-0 pb-0 shrink-0 text-left text-xs text-gray-gray-500 lg:pt-[534px] lg:box-border mq1410:pt-[347px] mq1410:box-border">
            <b className="relative leading-[150%] shrink-0">Edit</b>
          </div>
        </main>
      </div>
      {isPieChart1Open && (
        <PortalPopup
          overlayColor="rgba(0, 0, 0, 0.5)"
          placement="Centered"
          onOutsideClick={closePieChart1}
        >
          <PieChart />
        </PortalPopup>
      )}
    </>
  );
};

export default EmplAIDashboard as FunctionComponent;
