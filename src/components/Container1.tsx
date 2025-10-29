import {
  FunctionComponent,
  useMemo,
  type CSSProperties,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";

export type Container1Type = {
  className?: string;
  icon?: string;
  title?: string;
  count?: string;

  /** Style props */
  iconHeight?: CSSProperties["height"];
  iconWidth?: CSSProperties["width"];
  countMargin?: CSSProperties["margin"];

  /** Action props */
  onDarkContainerClick?: () => void;
};

const Container1 = ({
  className = "",
  onDarkContainerClick,
  icon,
  iconHeight,
  iconWidth,
  title,
  count,
  countMargin,
}: Container1Type) => {
  const iconStyle: CSSProperties = useMemo(() => {
    return {
      height: iconHeight,
      width: iconWidth,
    };
  }, [iconHeight, iconWidth]);

  const countStyle: CSSProperties = useMemo(() => {
    return {
      margin: countMargin,
    };
  }, [countMargin]);

  const navigate = useNavigate();

  const onContainerClick = useCallback(() => {
    navigate("/emplai-candidates-management");
  }, [navigate]);

  return (
    <div
      className={`h-[74px] flex-1 rounded-[10px] bg-neutral-black border-[#373737] border-solid border-[1px] box-border flex items-center py-0 pl-0 pr-[22px] gap-6 cursor-pointer text-left text-xl text-white font-['Spline_Sans'] ${className}`}
      onClick={onDarkContainerClick}
    >
      <div className="self-stretch w-[11px] relative rounded-tl-[10px] rounded-tr-none rounded-br-none rounded-bl-[10px] [background:linear-gradient(266.07deg,_#2241e0,_#6a2bbc)]" />
      <div className="flex-1 flex items-center gap-[22px]">
        <img
          className="h-[30px] w-[30px] relative"
          alt=""
          src={icon}
          style={iconStyle}
        />
        <div className="h-[74px] flex-1 flex flex-col items-start justify-center">
          <div className="self-stretch flex items-center justify-between gap-0">
            <h3 className="m-0 flex-1 relative text-[length:inherit] leading-[30px] font-medium font-[inherit]">
              {title}
            </h3>
            <div
              className="relative text-[32px] leading-[48px] font-medium"
              style={countStyle}
            >
              {count}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Container1 as FunctionComponent<Container1Type>;
