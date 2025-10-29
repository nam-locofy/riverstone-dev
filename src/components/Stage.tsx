import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type StageType = {
  className?: string;
  stageName?: string;
  stageCount?: string;

  /** Style props */
  ellipseDivBackgroundColor?: CSSProperties["backgroundColor"];
};

const Stage = ({
  className = "",
  ellipseDivBackgroundColor,
  stageName,
  stageCount,
}: StageType) => {
  const ellipseDivStyle: CSSProperties = useMemo(() => {
    return {
      backgroundColor: ellipseDivBackgroundColor,
    };
  }, [ellipseDivBackgroundColor]);

  return (
    <section
      className={`flex-1 flex flex-col items-start gap-[13px] z-[0] shrink-0 text-center text-base text-white font-['Spline_Sans'] ${className}`}
    >
      <div className="self-stretch flex items-center justify-between gap-5">
        <div className="flex items-center gap-3">
          <div
            className="h-[9px] w-[9px] relative rounded-[50%] bg-[#cc79ff]"
            style={ellipseDivStyle}
          />
          <div className="relative leading-6 font-medium">{stageName}</div>
          <div className="h-[18px] w-[18px] rounded-[5px] border-neutral-700 border-solid border-[1px] box-border flex flex-col items-center justify-center py-1.5 px-[5px] text-[10px]">
            <div className="relative tracking-[0.6px] leading-[18px]">
              {stageCount}
            </div>
          </div>
        </div>
        <img
          className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative"
          alt=""
          src="./More-icon2.svg"
        />
      </div>
      <div className="self-stretch h-[697px] relative rounded-[10px] bg-[rgba(91,38,166,0.4)]" />
    </section>
  );
};

export default Stage as FunctionComponent<StageType>;
