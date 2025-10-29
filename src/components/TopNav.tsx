import { FunctionComponent, useMemo, type CSSProperties } from "react";

export type TopNavType = {
  className?: string;
  questionLine?: string;
  notification2Line?: string;

  /** Style props */
  topNavigationPosition?: CSSProperties["position"];
  topNavigationTop?: CSSProperties["top"];
  topNavigationLeft?: CSSProperties["left"];
  searchLineIconBorder?: CSSProperties["border"];
  searchLineIconPadding?: CSSProperties["padding"];
  searchLineIconBackgroundColor?: CSSProperties["backgroundColor"];
  questionLineIconBorder?: CSSProperties["border"];
  questionLineIconPadding?: CSSProperties["padding"];
  questionLineIconBackgroundColor?: CSSProperties["backgroundColor"];
  settings3LineIconBorder?: CSSProperties["border"];
  settings3LineIconPadding?: CSSProperties["padding"];
  settings3LineIconBackgroundColor?: CSSProperties["backgroundColor"];
  notification2LineIconBorder?: CSSProperties["border"];
  notification2LineIconPadding?: CSSProperties["padding"];
  notification2LineIconBackgroundColor?: CSSProperties["backgroundColor"];
  avatarIconBorder?: CSSProperties["border"];
  avatarIconPadding?: CSSProperties["padding"];
  avatarIconBackgroundColor?: CSSProperties["backgroundColor"];
};

const TopNav = ({
  className = "",
  topNavigationPosition,
  topNavigationTop,
  topNavigationLeft,
  searchLineIconBorder,
  searchLineIconPadding,
  searchLineIconBackgroundColor,
  questionLineIconBorder,
  questionLineIconPadding,
  questionLineIconBackgroundColor,
  settings3LineIconBorder,
  settings3LineIconPadding,
  settings3LineIconBackgroundColor,
  notification2LineIconBorder,
  notification2LineIconPadding,
  notification2LineIconBackgroundColor,
  avatarIconBorder,
  avatarIconPadding,
  avatarIconBackgroundColor,
  questionLine,
  notification2Line,
}: TopNavType) => {
  const topNavigationStyle: CSSProperties = useMemo(() => {
    return {
      position: topNavigationPosition,
      top: topNavigationTop,
      left: topNavigationLeft,
    };
  }, [topNavigationPosition, topNavigationTop, topNavigationLeft]);

  const searchLineIconStyle: CSSProperties = useMemo(() => {
    return {
      border: searchLineIconBorder,
      padding: searchLineIconPadding,
      backgroundColor: searchLineIconBackgroundColor,
    };
  }, [
    searchLineIconBorder,
    searchLineIconPadding,
    searchLineIconBackgroundColor,
  ]);

  const questionLineIconStyle: CSSProperties = useMemo(() => {
    return {
      border: questionLineIconBorder,
      padding: questionLineIconPadding,
      backgroundColor: questionLineIconBackgroundColor,
    };
  }, [
    questionLineIconBorder,
    questionLineIconPadding,
    questionLineIconBackgroundColor,
  ]);

  const settings3LineIconStyle: CSSProperties = useMemo(() => {
    return {
      border: settings3LineIconBorder,
      padding: settings3LineIconPadding,
      backgroundColor: settings3LineIconBackgroundColor,
    };
  }, [
    settings3LineIconBorder,
    settings3LineIconPadding,
    settings3LineIconBackgroundColor,
  ]);

  const notification2LineIconStyle: CSSProperties = useMemo(() => {
    return {
      border: notification2LineIconBorder,
      padding: notification2LineIconPadding,
      backgroundColor: notification2LineIconBackgroundColor,
    };
  }, [
    notification2LineIconBorder,
    notification2LineIconPadding,
    notification2LineIconBackgroundColor,
  ]);

  const avatarIconStyle: CSSProperties = useMemo(() => {
    return {
      border: avatarIconBorder,
      padding: avatarIconPadding,
      backgroundColor: avatarIconBackgroundColor,
    };
  }, [avatarIconBorder, avatarIconPadding, avatarIconBackgroundColor]);

  return (
    <div
      className={`w-[1440px] h-[65px] shadow-[0px_4px_16px_rgba(87,_87,_87,_0.2)] bg-neutral-black flex items-center py-0 pl-[34px] pr-6 box-border ${className}`}
      style={topNavigationStyle}
    >
      <div className="h-10 flex-1 flex items-center justify-between gap-5">
        <img
          className="h-[23.8px] w-[193.8px] relative"
          loading="lazy"
          alt=""
          src="./Group-1597883253.svg"
        />
        <div className="w-[716px] flex flex-col items-start">
          <div className="self-stretch h-10 rounded-xl bg-charcoal flex flex-col items-start justify-center p-5 box-border">
            <div className="self-stretch rounded-xl flex items-start gap-2">
              <img
                className="h-5 w-5 relative"
                alt=""
                src="./search-line1.svg"
                style={searchLineIconStyle}
              />
              <input
                className="w-[calc(100%_-_20px)] [border:none] [outline:none] font-['Spline_Sans'] text-sm bg-[transparent] relative leading-5 text-neutral-500 text-center inline-block"
                placeholder="Search, jump to, and more"
                type="text"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <img
            className="h-6 w-6 relative"
            alt=""
            src={questionLine}
            style={questionLineIconStyle}
          />
          <div className="flex items-center justify-center gap-2.5">
            <div className="flex items-center gap-5">
              <img
                className="h-6 w-6 relative"
                alt=""
                src="./settings-3-line.svg"
                style={settings3LineIconStyle}
              />
              <img
                className="h-6 w-6 relative"
                alt=""
                src={notification2Line}
                style={notification2LineIconStyle}
              />
            </div>
            <img
              className="h-10 w-10 relative rounded-[50%] object-cover"
              alt=""
              src="./Avatar@2x.png"
              style={avatarIconStyle}
            />
            <img
              className="h-6 w-6 relative"
              alt=""
              src="./arrow-drop-down-line-2-1.svg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNav as FunctionComponent<TopNavType>;
