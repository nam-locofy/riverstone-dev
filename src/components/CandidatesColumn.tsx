import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type CandidatesColumnType = {
  className?: string;
  candidatesText?: string;
  candidatesCount?: string;
  candidatesCount1?: string;
  candidatesCount2?: string;
  candidatesCount3?: string;
  candidatesCount4?: string;

  /** Style props */
  candidatesColumnWidth?: CSSProperties["width"];
  candidatesColumnFlex?: CSSProperties["flex"];
  candidatesColumnMinWidth?: CSSProperties["minWidth"];
  candidatesHeaderPadding?: CSSProperties["padding"];
  candidatesRowPadding?: CSSProperties["padding"];
  candidatesRowPadding1?: CSSProperties["padding"];
  candidatesRowPadding2?: CSSProperties["padding"];
  candidatesRowBorderBottom?: CSSProperties["borderBottom"];
};

const CandidatesColumn = ({
  className = "",
  candidatesColumnWidth,
  candidatesColumnFlex,
  candidatesColumnMinWidth,
  candidatesHeaderPadding,
  candidatesText,
  candidatesCount,
  candidatesCount1,
  candidatesRowPadding,
  candidatesCount2,
  candidatesRowPadding1,
  candidatesCount3,
  candidatesRowPadding2,
  candidatesRowBorderBottom,
  candidatesCount4,
}: CandidatesColumnType) => {
  const candidatesColumnStyle: CSSProperties = useMemo(() => {
    return {
      width: candidatesColumnWidth,
      flex: candidatesColumnFlex,
      minWidth: candidatesColumnMinWidth,
    };
  }, [candidatesColumnWidth, candidatesColumnFlex, candidatesColumnMinWidth]);

  const candidatesHeaderStyle: CSSProperties = useMemo(() => {
    return {
      padding: candidatesHeaderPadding,
    };
  }, [candidatesHeaderPadding]);

  const candidatesRowStyle: CSSProperties = useMemo(() => {
    return {
      padding: candidatesRowPadding,
    };
  }, [candidatesRowPadding]);

  const candidatesRow1Style: CSSProperties = useMemo(() => {
    return {
      padding: candidatesRowPadding1,
    };
  }, [candidatesRowPadding1]);

  const candidatesRow2Style: CSSProperties = useMemo(() => {
    return {
      padding: candidatesRowPadding2,
      borderBottom: candidatesRowBorderBottom,
    };
  }, [candidatesRowPadding2, candidatesRowBorderBottom]);

  return (
    <div
      className={`w-[113px] border-neutral-600 border-solid border-r-[1px] box-border flex flex-col items-start text-left text-sm text-white font-['Spline_Sans'] ${className}`}
      style={candidatesColumnStyle}
    >
      <div
        className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 pb-2 pl-5 pr-[19px]"
        style={candidatesHeaderStyle}
      >
        <div className="relative leading-5 font-medium">{candidatesText}</div>
      </div>
      <div className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
        <div className="relative leading-5">{candidatesCount}</div>
      </div>
      <div className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2">
        <div className="relative leading-5">{candidatesCount1}</div>
      </div>
      <div
        className="self-stretch bg-[rgba(255,255,255,0)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2"
        style={candidatesRowStyle}
      >
        <div className="relative leading-5">{candidatesCount2}</div>
      </div>
      <div
        className="self-stretch bg-[rgba(223,225,226,0.1)] border-neutral-600 border-solid border-b-[1px] flex items-center pt-2.5 px-5 pb-2"
        style={candidatesRow1Style}
      >
        <div className="relative leading-5">{candidatesCount3}</div>
      </div>
      <div
        className="self-stretch bg-[rgba(255,255,255,0)] flex items-center py-2.5 px-5"
        style={candidatesRow2Style}
      >
        <div className="relative leading-5">{candidatesCount4}</div>
      </div>
    </div>
  );
};

export default CandidatesColumn as FunctionComponent<CandidatesColumnType>;
