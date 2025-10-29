import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type PaginationPageNumberType = {
  className?: string;
  number?: string;
  showPaginationPageNumber?: boolean;

  /** Variant props */
  state?: "Default" | "Selected";

  /** Style props */
  divColor?: CSSProperties["color"];
};

const getPaginationPageNumberStyle = (styleKey: string) => {
  switch (styleKey) {
    case "Selected":
      return "[&]:[border:none] [&]:bg-[transparent] [&]:rounded [&]:[background:linear-gradient(122.94deg,_rgba(231,_222,_240,_0.5),_rgba(209,_218,_242,_0.5))]";
  }
};

const PaginationPageNumber = ({
  className = "",
  state = "Default",
  number = "2",
  showPaginationPageNumber,
  divColor,
}: PaginationPageNumberType) => {
  const variantKey = `${state}`;

  const divStyle: CSSProperties = useMemo(() => {
    return {
      color: divColor,
    };
  }, [divColor]);

  return (
    !!showPaginationPageNumber && (
      <div
        className={`flex items-start p-1 shrink-0 text-center text-sm text-white font-['Spline_Sans'] ${getPaginationPageNumberStyle(variantKey)} ${className}`}
      >
        <div className="flex flex-col items-start py-0.5 px-[9px]">
          <div className="relative leading-5" style={divStyle}>
            {number}
          </div>
        </div>
      </div>
    )
  );
};

export default PaginationPageNumber as FunctionComponent<PaginationPageNumberType>;
