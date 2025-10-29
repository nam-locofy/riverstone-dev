import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type ContainerType = {
  className?: string;
  arrowLeftRightFill?: string;
  name1?: string;
  position?: string;

  /** Style props */
  contentBackgroundImage?: CSSProperties["backgroundImage"];
};

const Container = ({
  className = "",
  contentBackgroundImage,
  arrowLeftRightFill,
  name1,
  position,
}: ContainerType) => {
  const contentStyle: CSSProperties = useMemo(() => {
    return {
      backgroundImage: contentBackgroundImage,
    };
  }, [contentBackgroundImage]);

  return (
    <div
      className={`flex-1 flex flex-col items-start justify-center gap-3 min-w-[170px] max-w-[185px] text-center text-sm text-[#9747ff] font-['Spline_Sans'] ${className}`}
    >
      <div
        className="self-stretch h-[171px] rounded flex flex-col items-center justify-center py-16 px-6 box-border gap-2 bg-[url('/public/Content6@3x.png')] bg-cover bg-no-repeat bg-[top]"
        style={contentStyle}
      >
        <img
          className="w-[18px] h-[18px] relative hidden"
          alt=""
          src={arrowLeftRightFill}
        />
        <div className="relative [text-decoration:underline] font-medium hidden">
          Upload a CV file
        </div>
      </div>
      <div className="self-stretch flex flex-col items-start text-left text-base text-white">
        <div className="self-stretch relative leading-6 font-medium">
          {name1}
        </div>
        <div className="self-stretch relative text-sm leading-5 text-dark-grey">
          {position}
        </div>
      </div>
    </div>
  );
};

export default Container as FunctionComponent<ContainerType>;
