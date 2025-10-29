import { FunctionComponent } from "react";

export type PieChartType = {
  className?: string;
};

const PieChart = ({ className = "" }: PieChartType) => {
  return (
    <div
      className={`w-full relative rounded-[20px] bg-[#141414] overflow-y-auto flex flex-col items-start py-[30px] pl-[30px] pr-3.5 box-border gap-11 leading-[normal] tracking-[normal] mq1410:gap-[22px] ${className}`}
    >
      <section className="self-stretch flex flex-col items-start py-0 pl-0 pr-4 gap-11 text-left text-base text-neutral-100 font-['Spline_Sans'] mq1410:gap-[22px]">
        <header className="self-stretch flex flex-col items-end gap-5 text-left text-[32px] text-white font-['Spline_Sans']">
          <img
            className="cursor-pointer [border:none] p-0 bg-[transparent] w-6 h-6 relative object-cover"
            alt=""
            src="./Close-Button@2x.png"
          />
          <div className="self-stretch flex items-center justify-between gap-5">
            <div className="flex items-center gap-[23px]">
              <img
                className="h-12 w-12 relative rounded-[50%] object-cover"
                loading="lazy"
                alt=""
                src="./Ellipse8@2x.png"
              />
              <h1 className="m-0 relative text-[length:inherit] leading-[48px] font-medium font-[inherit]">{`Anna Jansen `}</h1>
            </div>
            <div className="flex items-center gap-[9px]">
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                <img
                  className="h-5 w-5 relative"
                  loading="lazy"
                  alt=""
                  src="./Group17.svg"
                />
                <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                  Message
                </div>
              </button>
              <img
                className="h-2 w-2 relative"
                loading="lazy"
                alt=""
                src="./Group15.svg"
              />
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                <img
                  className="h-5 w-5 relative"
                  loading="lazy"
                  alt=""
                  src="./Group16.svg"
                />
                <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                  Call
                </div>
              </button>
              <img
                className="h-2 w-2 relative"
                loading="lazy"
                alt=""
                src="./Group15.svg"
              />
              <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                <img
                  className="h-5 w-5 relative"
                  loading="lazy"
                  alt=""
                  src="./Delete-Icon1.svg"
                />
                <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                  Delete Profile
                </div>
              </button>
            </div>
          </div>
        </header>
        <div className="w-[479px] flex items-center justify-between gap-5">
          <div className="flex items-center py-2.5 px-0">
            <div className="flex flex-col items-start gap-[5px]">
              <div className="relative tracking-[0.6px] leading-[18px] font-semibold">
                Potential Job Position:
              </div>
              <div className="flex items-center text-sm text-white">
                <div className="relative leading-5">Senior Marketer</div>
              </div>
            </div>
          </div>
          <div className="flex items-start">
            <div className="flex items-center p-2.5">
              <div className="flex flex-col items-start gap-[5px]">
                <div className="relative tracking-[0.6px] leading-[18px] font-semibold">
                  Past interview score:
                </div>
                <div className="flex items-center gap-2 text-sm text-white">
                  <img
                    className="h-[17px] w-[17px] relative"
                    loading="lazy"
                    alt=""
                    src="./Score-Icon4.svg"
                  />
                  <div className="relative leading-5">75%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="self-stretch flex flex-col items-start py-0 pl-0 pr-4 gap-[17px] text-left text-[22px] text-neutral-100 font-['Spline_Sans']">
        <div className="flex items-start gap-4">
          <h3 className="m-0 relative text-[length:inherit] tracking-[0.6px] leading-[18px] font-semibold font-[inherit] mq825:text-lg mq825:leading-[14px]">
            Cover Letter
          </h3>
          <h3 className="m-0 relative text-[length:inherit] tracking-[0.6px] leading-[18px] font-semibold font-[inherit] text-neutral-500 mq825:text-lg mq825:leading-[14px]">
            CV
          </h3>
        </div>
        <div className="self-stretch relative text-sm leading-5 text-white">
          <p className="m-0">
            As a Senior Marketer with 10 years of experience, I believe that I
            am the ideal candidate for this position. I'm a highly motivated,
            goal-oriented team player with creative skills.
          </p>
          <p className="m-0">&nbsp;</p>
          <p className="m-0">I look forward to hearing from you.</p>
          <p className="m-0">&nbsp;</p>
          <p className="m-0">Sincerely,</p>
          <p className="m-0">John Smith</p>
        </div>
      </section>
      <section className="self-stretch flex flex-col items-start justify-end py-0 pl-0 pr-4 box-border gap-[22px] max-w-full text-left text-[22px] text-neutral-100 font-['Spline_Sans']">
        <div className="self-stretch flex flex-col items-start gap-[21px] max-w-full">
          <div className="self-stretch flex items-center justify-between gap-5 max-w-full mq1410:flex-wrap mq1410:gap-5">
            <div className="flex items-center">
              <h3 className="m-0 relative text-[length:inherit] tracking-[0.6px] leading-[18px] font-semibold font-[inherit] mq825:text-lg mq825:leading-[14px]">
                AI Interview Questions
              </h3>
            </div>
            <button className="cursor-pointer [border:none] py-0 px-5 bg-[transparent] h-[42px] rounded-[3.2px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center box-border gap-1 max-w-full">
              <img
                className="h-[16.9px] w-[14.8px] relative"
                alt=""
                src="./Group14.svg"
              />
              <div className="flex items-start py-[2.8px] px-[3px]">
                <div className="relative text-sm leading-[16.1px] font-medium font-['Spline_Sans'] text-white text-center">
                  Generated questions based on the profile
                </div>
              </div>
            </button>
          </div>
          <div className="self-stretch flex flex-col items-start gap-3 text-sm text-white">
            <div className="self-stretch flex flex-col items-start gap-[7px]">
              <div className="self-stretch relative leading-5 font-semibold">
                Question 1
              </div>
              <div className="self-stretch flex items-center justify-center gap-[15px] text-neutral-500 mq450:flex-wrap">
                <div className="flex-1 rounded-lg bg-[rgba(223,225,226,0.1)] flex items-center p-2.5 box-border min-w-[155px]">
                  <div className="relative leading-5">
                    Enter your question here
                  </div>
                </div>
                <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                  <img
                    className="h-5 w-5 relative"
                    loading="lazy"
                    alt=""
                    src="./Delete-Icon1.svg"
                  />
                  <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                    Delete
                  </div>
                </button>
              </div>
            </div>
            <div className="self-stretch flex flex-col items-start gap-[7px]">
              <div className="self-stretch relative leading-5 font-semibold">
                Question 2
              </div>
              <div className="self-stretch flex items-center justify-center gap-[15px] mq450:flex-wrap">
                <input
                  className="w-full [border:none] [outline:none] bg-[rgba(223,225,226,0.1)] h-10 flex-1 rounded-lg flex items-center p-2.5 box-border font-['Spline_Sans'] text-sm text-neutral-500 min-w-[300px]"
                  placeholder="Enter your question here"
                  type="text"
                />
                <button className="cursor-pointer [border:none] p-0 bg-[transparent] flex items-center justify-end gap-1">
                  <img
                    className="h-5 w-5 relative"
                    loading="lazy"
                    alt=""
                    src="./Delete-Icon1.svg"
                  />
                  <div className="relative text-sm leading-5 font-['Spline_Sans'] text-white text-left">
                    Delete
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[42px] flex items-center justify-end flex-wrap content-center gap-6 mq825:h-auto">
          <button className="cursor-pointer [border:none] py-0.5 px-[5px] bg-white self-stretch rounded-[3.2px] flex items-center justify-center gap-1">
            <img
              className="h-[15px] w-[15px] relative"
              alt=""
              src="./Add-Icon.svg"
            />
            <div className="flex items-start py-[2.8px] px-[3px]">
              <div className="relative text-[10px] leading-[18px] font-['Spline_Sans'] text-transparent !bg-clip-text [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-center">
                Add more questions
              </div>
            </div>
          </button>
          <button className="cursor-pointer [border:none] py-0.5 pl-[7px] pr-[5px] bg-[transparent] self-stretch rounded-[3.2px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)] flex items-center justify-center gap-1">
            <img
              className="h-[11.4px] w-2.5 relative"
              alt=""
              src="./Group13.svg"
            />
            <div className="flex items-start py-[2.8px] px-[3px]">
              <div className="relative text-[10px] leading-[18px] font-['Spline_Sans'] text-white text-center">
                Add more AI-generated questions
              </div>
            </div>
          </button>
        </div>
      </section>
      <main className="w-[1324px] flex flex-col items-start gap-7">
        <section className="self-stretch flex flex-col items-start gap-[11px] text-left text-xl text-white font-['Spline_Sans']">
          <div className="self-stretch flex flex-col items-start">
            <div className="self-stretch flex flex-col items-start">
              <div className="self-stretch flex flex-col items-start">
                <div className="self-stretch flex items-center justify-between">
                  <h3 className="m-0 relative text-[length:inherit] leading-[30px] font-medium font-[inherit] mq825:text-base mq825:leading-6">
                    Pick an AI-driven interviews for your candidate
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className="w-[590px] relative text-sm leading-5 inline-block">
            Pick an AI avatar of one of our senior Synechron members to schedule
            an AI-driven interview with your open position candidates.
          </div>
        </section>
        <section className="self-stretch flex flex-col items-center gap-7 text-left text-base text-white font-['Spline_Sans']">
          <div className="self-stretch relative leading-6 font-medium">{`Pick an AI avatar `}</div>
          <div className="self-stretch grid items-center gap-[22px] grid-cols-[repeat(6,_minmax(152px,_1fr))] text-center text-sm text-[#9747ff] mq825:grid-cols-[minmax(152px,_1fr)] mq450:justify-center mq450:grid-cols-[repeat(3,_minmax(152px,_263px))]">
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  Antonia Maneta
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  Chief Marketing Officer
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content1@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  David Sewell
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  Chief Technology Officer
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content2@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  Mihir Shah
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  President
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content3@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  Christin Spigai
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  Chief HR Officer
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content4@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  Rakesh Gupta
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  Chief Financial Officer
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start justify-center gap-3">
              <div className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content5@3x.png')] bg-cover bg-no-repeat bg-[top]">
                <img
                  className="w-[18px] h-[18px] relative hidden"
                  alt=""
                  src="./arrow-left-right-fill2.svg"
                />
                <div className="relative [text-decoration:underline] font-medium hidden">
                  Upload a CV file
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start text-left text-base text-white">
                <div className="self-stretch relative leading-6 font-medium">
                  Christin Spigai
                </div>
                <div className="self-stretch relative text-sm leading-5 text-dark-grey">
                  President
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <button className="cursor-pointer [border:none] py-0 px-2 bg-white h-[42px] rounded-[3.2px] shrink-0 flex items-center justify-center box-border gap-1">
        <img className="h-6 w-6 relative" alt="" src="./Schedule-Icon.svg" />
        <div className="flex items-start py-[2.8px] px-[3px]">
          <div className="relative text-[11.2px] leading-[16.1px] font-medium font-['Spline_Sans'] text-charcoal text-center">
            Schedule interview
          </div>
        </div>
      </button>
    </div>
  );
};

export default PieChart as FunctionComponent<PieChartType>;
