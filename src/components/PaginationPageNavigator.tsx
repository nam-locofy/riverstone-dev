import { FunctionComponent } from "react";

export type PaginationPageNavigatorType = {
  className?: string;

  /** Variant props */
  state?: string;
};

const PaginationPageNavigator = ({
  className = "",
  state = "Default",
}: PaginationPageNavigatorType) => {
  return (
    <div className={`flex items-start p-1 shrink-0 ${className}`}>
      <img
        className="cursor-pointer [border:none] p-0 bg-[transparent] h-6 w-6 relative object-cover"
        alt=""
        src="./arrow-chevron-right1@2x.png"
      />
    </div>
  );
};

export default PaginationPageNavigator as FunctionComponent<PaginationPageNavigatorType>;
