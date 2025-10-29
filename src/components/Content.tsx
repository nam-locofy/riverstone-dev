import { FunctionComponent } from "react";

export type ContentType = {
  className?: string;
};

const Content = ({ className = "" }: ContentType) => {
  return (
    <div
      className={`h-[243px] flex-1 rounded bg-[rgba(151,71,255,0.3)] border-[#9747ff] border-dashed border-[1px] box-border flex flex-col items-center justify-center py-16 px-6 gap-2 text-center text-sm text-[#9747ff] font-['Spline_Sans'] ${className}`}
    >
      <img
        className="w-[18px] h-[18px] relative"
        alt=""
        src="./arrow-left-right-fill.svg"
      />
      <div className="relative [text-decoration:underline] font-medium">
        Upload a CV file
      </div>
    </div>
  );
};

export default Content as FunctionComponent<ContentType>;
