import { FunctionComponent, useState, useCallback } from "react";
import Dark from "../components/Dark";
import BreadcrumbItem from "../components/BreadcrumbItem";
import TopNav from "../components/TopNav";
import { useNavigate } from "react-router-dom";
import PaginationPageNumber from "../components/PaginationPageNumber";
import PaginationPageNavigator from "../components/PaginationPageNavigator";

const EmplAICandidatesManagement = () => {
  const navigate = useNavigate();
  const [paginationPageNumberItems] = useState([
    {
      state: "Selected" as const,
      number: "1",
      showPaginationPageNumber: true,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "2",
      showPaginationPageNumber: true,
      divColor: "#fff",
    },
    {
      state: "Default" as const,
      number: "3",
      showPaginationPageNumber: true,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "4",
      showPaginationPageNumber: true,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "5",
      showPaginationPageNumber: false,
      divColor: "",
    },
  ]);
  const [paginationPageNumberItems1] = useState([
    {
      state: "Default" as const,
      number: "5",
      showPaginationPageNumber: true,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "7",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "8",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "9",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "10",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "11",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "12",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "13",
      showPaginationPageNumber: false,
      divColor: "",
    },
    {
      state: "Default" as const,
      number: "14",
      showPaginationPageNumber: false,
      divColor: "#292929",
    },
  ]);

  const onDarkContainerClick = useCallback(() => {
    navigate("/");
  }, [navigate]);

  const onDarkClick = useCallback(() => {
    navigate("/emplai-job-position-management");
  }, [navigate]);

  const onDarkContainerClick1 = useCallback(() => {
    navigate("/emplai-applicant-tracking-system");
  }, [navigate]);

  const onDarkContainerClick2 = useCallback(() => {
    navigate("/emplai-talent-pools");
  }, [navigate]);

  return (
    <div className="w-full h-[1069px] relative overflow-hidden leading-[normal] tracking-[normal] text-left text-xs text-neutral-100 font-['Spline_Sans']">
      <div className="absolute top-[0px] left-[0px] [filter:drop-shadow(0px_2px_5px_rgba(0,_0,_0,_0.15))] w-[1440px] h-[74px] hidden" />
      <main className="absolute top-[0px] left-[0px] w-full h-full">
        <img
          className="absolute top-[-34px] left-[0px] w-[1440px] h-[1266px] z-[1]"
          alt=""
          src="./Rectangle-12.svg"
        />
        <img
          className="absolute top-[0px] left-[0px] w-[1440px] h-[1024px] object-cover z-[2]"
          alt=""
          src="./Background-Graphics@2x.png"
        />
      </main>
      <Dark />
      <section className="absolute top-[151px] left-[343px] w-[1068px] flex flex-col items-end gap-5 max-w-full text-left text-sm text-white font-['Spline_Sans']">
        <div className="self-stretch flex items-center justify-between gap-5 max-w-full">
          <div className="flex items-center gap-3 max-w-full mq1410:flex-wrap">
            <input className="m-0 flex items-center" type="checkbox" />
            <div className="flex items-center gap-[19px] max-w-full">
              <div className="w-[367px] flex flex-col items-start">
                <div className="self-stretch h-10 rounded-xl bg-charcoal flex flex-col items-start justify-center p-5 box-border">
                  <div className="self-stretch rounded-xl flex items-start gap-2">
                    <img
                      className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                      alt=""
                      src="./Search-icon.svg"
                    />
                    <input
                      className="w-[calc(100%_-_20px)] [border:none] [outline:none] font-['Spline_Sans'] text-sm bg-[transparent] h-5 relative leading-5 text-neutral-500 text-center inline-block min-w-[71px] p-0"
                      placeholder="Search candidates"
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
              <div className="flex items-center gap-9">
                <div className="flex items-center gap-[5px]">
                  <BreadcrumbItem
                    size="Medium"
                    state="Default"
                    showIconLeft={false}
                    itemLabel="Filter by:"
                    showIconRight={false}
                  />
                  <button className="cursor-pointer border-[#2737c9] border-solid border-[1px] py-1 px-[9px] bg-[transparent] rounded-[300px] [background:linear-gradient(rgba(39,_55,_201,_0.2),_rgba(39,_55,_201,_0.2)),_#fff] flex items-center gap-1.5">
                    <img
                      className="h-[15.6px] w-4 relative hidden"
                      alt=""
                      src="./Group12.svg"
                    />
                    <div className="flex items-center">
                      <div className="relative text-sm leading-5 font-['Spline_Sans'] text-[#2737c9] text-center">
                        Date Created
                      </div>
                    </div>
                  </button>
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
        <div className="self-stretch h-[361px] [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] flex items-start pt-0 px-0 pb-px box-border max-w-full mq1410:h-auto">
          <div className="h-[361px] w-[1068px] relative [background:linear-gradient(122.94deg,_rgba(42,_31,_53,_0.5),_rgba(8,_35,_105,_0.5))] hidden" />
          <div className="w-[1068px] flex flex-col items-start max-w-full">
            <div className="self-stretch flex items-center flex-wrap content-center gap-0 [row-gap:20px]">
              <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[129px]">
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
                  <div className="relative leading-5">Conor Moreno</div>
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
                  <div className="relative leading-5">Serena Uppin</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <input
                    className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                    type="checkbox"
                  />
                  <img
                    className="h-5 w-5 relative rounded-[50%] object-cover"
                    alt=""
                    src="./Ellipse5@2x.png"
                  />
                  <div className="relative leading-5">John Smith</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <input
                    className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                    type="checkbox"
                  />
                  <img
                    className="h-5 w-5 relative rounded-[50%] object-cover"
                    alt=""
                    src="./Ellipse4@2x.png"
                  />
                  <div className="relative leading-5">Mikel Lang</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 pb-2 pl-5 pr-[19px] gap-2">
                  <input
                    className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                    type="checkbox"
                  />
                  <img
                    className="h-5 w-5 relative rounded-[50%] object-cover"
                    alt=""
                    src="./Ellipse@2x.png"
                  />
                  <div className="relative leading-5">Kevin Hernandez</div>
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
                  <div className="relative leading-5">Scot Highlinder</div>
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
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center py-2.5 pl-5 pr-[15px] gap-2">
                  <input
                    className="m-0 h-4 w-4 rounded-sm border-neutral-500 border-solid border-[1px] box-border flex"
                    type="checkbox"
                  />
                  <img
                    className="h-5 w-5 relative rounded-[50%] object-cover"
                    alt=""
                    src="./Ellipse6@2x.png"
                  />
                  <div className="relative leading-5">Max Mustermann</div>
                </div>
              </div>
              <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[129px]">
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5 font-medium">
                    Average Score
                  </div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <img
                    className="h-[17px] w-[17px] relative"
                    alt=""
                    src="./Average-score-row-1-icon.svg"
                  />
                  <div className="relative leading-5">0%</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <img
                    className="h-[17px] w-[17px]"
                    alt=""
                    src="./Average-score-row-2-icon-container.svg"
                  />
                  <div className="relative leading-5">100%</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">---</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">---</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">---</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <img
                    className="h-[17px] w-[17px] relative"
                    alt=""
                    src="./Average-score-row-2-icon-container.svg"
                  />
                  <div className="relative leading-5">100%</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <img
                    className="h-[17px] w-[17px] relative"
                    alt=""
                    src="./Average-score-row-7-icon.svg"
                  />
                  <div className="relative leading-5">75%</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center py-2.5 px-5">
                  <div className="relative leading-5">---</div>
                </div>
              </div>
              <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[129px]">
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5 font-medium">Job</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Recruiter</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Sr Marketer</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Manager</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Supervisor</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Executive A...</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Financial M...</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Sr Marketer</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center py-2.5 px-5">
                  <div className="relative leading-5">Administrat...</div>
                </div>
              </div>
              <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[129px]">
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5 font-medium">{`Stage `}</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Sourced</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Evaluation</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">On-site Interview</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">On-site Interview</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Phone Interview</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <img
                    className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative"
                    alt=""
                    src="./Stage-row-6-icon.svg"
                  />
                  <div className="relative leading-5">Hired</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">Lack of knewledge</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center py-2.5 px-5">
                  <div className="relative leading-5">Applied</div>
                </div>
              </div>
              <div className="flex-1 border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start min-w-[129px]">
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2 gap-2">
                  <div className="relative leading-5 font-medium">
                    Date Created
                  </div>
                  <img
                    className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
                    alt=""
                    src="./Filter-Icon1.svg"
                  />
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">1 day ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">2 days ago</div>
                </div>
                <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">5 days ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">2 weeks ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">3 weeks ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">1 month ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
                  <div className="relative leading-5">1 month ago</div>
                </div>
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center py-2.5 px-5">
                  <div className="relative leading-5">5 months ago</div>
                </div>
              </div>
              <div className="w-[78px] flex flex-col items-start">
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center justify-end pt-2.5 pb-2 pl-[15px] pr-[11px]">
                  <div className="relative leading-5 font-medium">Manage</div>
                </div>
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(255,255,255,0)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(223,225,226,0.1)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(255,255,255,0)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(223,225,226,0.1)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(255,255,255,0)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(223,225,226,0.1)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <button className="cursor-pointer [border:none] pt-2.5 pb-2 pl-[19px] pr-[11px] bg-[rgba(255,255,255,0)] self-stretch border-neutral-600 border-solid border-b-[1px] flex items-center justify-end gap-2">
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
                <div className="self-stretch bg-[rgba(223,225,226,0.1)] flex items-center justify-end py-2.5 pl-[19px] pr-[11px] gap-2">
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
      </section>
      <TopNav
        topNavigationPosition="absolute"
        topNavigationTop="0px"
        topNavigationLeft="0px"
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
      <div className="absolute top-[79px] left-[14px] shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] rounded-[20px] bg-neutral-black w-[70px] h-[969px] flex flex-col items-start">
        <div
          className="self-stretch flex items-start relative cursor-pointer"
          onClick={onDarkContainerClick}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 z-[0]">
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(81.62deg,_#353535,_#292929)] w-full h-full" />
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
        <div className="self-stretch flex items-start">
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] absolute top-[0px] left-[0px] rounded-[80px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] w-full h-full" />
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
          onClick={onDarkContainerClick1}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
              <button className="cursor-pointer [border:none] p-0 bg-neutral-900 absolute top-[0px] left-[0px] rounded-[80px] w-full h-full" />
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
          onClick={onDarkContainerClick2}
        >
          <div className="flex-1 flex items-center py-2.5 px-5 relative gap-3">
            <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[30px] w-[30px] relative z-[0]">
              <button className="cursor-pointer [border:none] p-0 bg-neutral-900 absolute top-[0px] left-[0px] rounded-[80px] w-full h-full" />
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
      <div className="absolute top-[79px] left-[343px] w-[1068px] flex items-center justify-between gap-5 max-w-full text-base mq450:flex-wrap mq450:gap-5">
        <div className="flex items-center gap-2.5">
          <div className="relative tracking-[0.6px] leading-[18px] font-semibold">
            All Candidates (40)
          </div>
          <img
            className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
            alt=""
            src="./Refresh-icon1.svg"
          />
        </div>
        <div className="flex items-center justify-end gap-6 max-w-full mq825:flex-wrap">
          <button className="cursor-pointer [border:none] py-0 px-5 bg-white h-[42px] rounded-[3.2px] flex items-center justify-center box-border gap-1">
            <img
              className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative"
              alt=""
              src="./Add-job-icon.svg"
            />
            <div className="flex items-start py-[2.8px] px-[3px]">
              <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-transparent !bg-clip-text [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-center">
                Add candidates manually
              </div>
            </div>
          </button>
          <button className="cursor-pointer [border:none] py-0 px-5 bg-[transparent] h-[42px] rounded-[3.2px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border gap-1">
            <img
              className="h-[16.9px] w-[14.8px] relative"
              alt=""
              src="./Group8.svg"
            />
            <div className="flex items-start py-[2.8px] px-[3px]">
              <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-white text-center">
                AI candidates search
              </div>
            </div>
          </button>
        </div>
      </div>
      <div className="absolute top-[588px] left-[902px] w-[509px] flex items-center justify-between gap-5 max-w-full text-sm text-white mq825:flex-wrap mq825:gap-5">
        <div className="w-[169px] flex items-center gap-2">
          <div className="w-[94px] flex items-start py-0 pl-0 pr-2 box-border shrink-0">
            <div className="w-[105px] relative leading-5 inline-block shrink-0">
              Rows per page
            </div>
          </div>
          <div className="h-[30px] w-[67px] flex flex-col items-start shrink-0">
            <div className="self-stretch flex-1 rounded [background:linear-gradient(122.94deg,_rgba(231,_222,_240,_0.5),_rgba(209,_218,_242,_0.5))] flex flex-col items-start justify-center py-1.5 px-2">
              <div className="self-stretch flex items-center gap-1">
                <div className="flex-1 flex items-center gap-1">
                  <img
                    className="h-5 w-5 relative hidden"
                    alt=""
                    src="./calendar-todo-fill.svg"
                  />
                  <div className="flex-1 flex items-center p-[3px]">
                    <div className="flex-1 relative leading-5 shrink-0">8</div>
                    <div className="h-3.5 w-px relative bg-neutral-600 hidden shrink-0" />
                  </div>
                </div>
                <img
                  className="h-5 w-5 relative"
                  loading="lazy"
                  alt=""
                  src="./Dropdown-arrow.svg"
                />
              </div>
            </div>
            <div className="w-[212px] h-[22px] hidden items-start py-1 pl-2 pr-[26px] box-border gap-1 text-xs text-neutral-600">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] h-[18px] w-[18px] relative hidden" />
              <div className="flex-1 flex items-start py-0 pl-[3px] pr-0">
                <div className="flex-1 relative leading-[18px]">{`1 line helper text `}</div>
              </div>
            </div>
          </div>
          <div className="w-[55px] flex items-start py-0 pl-0 pr-2 box-border shrink-0">
            <div className="relative leading-5">8 of 40</div>
          </div>
        </div>
        <div className="flex items-start">
          <img
            className="cursor-pointer [border:none] p-0 bg-[transparent] h-8 w-8 rounded object-contain shrink-0"
            alt=""
            src="./Pagination-page-navigator@2x.png"
          />
          {paginationPageNumberItems.map((item, index) => (
            <PaginationPageNumber
              key={index}
              state={item.state}
              number={item.number}
              showPaginationPageNumber={item.showPaginationPageNumber}
              divColor={item.divColor}
            />
          ))}
          <img
            className="cursor-pointer [border:none] p-0 bg-[transparent] h-8 w-8 shrink-0"
            alt=""
            src="./Pagination-ellipsis.svg"
          />
          {paginationPageNumberItems1.map((item, index) => (
            <PaginationPageNumber
              key={index}
              state={item.state}
              number={item.number}
              showPaginationPageNumber={item.showPaginationPageNumber}
              divColor={item.divColor}
            />
          ))}
          <PaginationPageNavigator state="Default" />
        </div>
      </div>
    </div>
  );
};

export default EmplAICandidatesManagement as FunctionComponent;
