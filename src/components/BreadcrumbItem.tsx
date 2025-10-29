import { FunctionComponent } from "react";

export type BreadcrumbItemType = {
  className?: string;
  showIconLeft?: boolean;
  itemLabel?: string;
  showIconRight?: boolean;

  /** Variant props */
  size?: string;
  state?: string;
};

const BreadcrumbItem = ({
  className = "",
  size = "Small",
  state = "Default",
  showIconLeft = false,
  itemLabel = "Filter by:",
  showIconRight = false,
}: BreadcrumbItemType) => {
  return (
    <div
      className={`flex items-center gap-1 text-left text-sm text-neutral-500 font-['Spline_Sans'] ${className}`}
    >
      {!!showIconLeft && (
        <img
          className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative shrink-0"
          alt=""
          src="./bank-fill1.svg"
        />
      )}
      <div className="flex items-center p-[3px] shrink-0">
        <div className="relative leading-5">{itemLabel}</div>
        <div className="h-3.5 w-px relative bg-neutral-600 hidden" />
      </div>
      {!!showIconRight && (
        <img
          className="cursor-pointer [border:none] p-0 bg-[transparent] h-5 w-5 relative shrink-0"
          alt=""
          src="./bank-fill1.svg"
        />
      )}
    </div>
  );
};

export default BreadcrumbItem as FunctionComponent<BreadcrumbItemType>;
