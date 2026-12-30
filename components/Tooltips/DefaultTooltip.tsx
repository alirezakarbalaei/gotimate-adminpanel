import type { ReactNode } from "react";

interface DefaultTooltipProps {
  children: ReactNode;
  tooltip: ReactNode;
}

const DefaultTooltip = ({ children, tooltip }: DefaultTooltipProps) => {
  return (
    <div className="group relative inline-block">
      {children}
      <span className=" absolute w-[300px] h-auto bg-[#eee] rounded-[15px] p-3 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition bottom-full right-full shadow-md mb-2 ">
        {tooltip}
      </span>
    </div>
  );
};

export default DefaultTooltip;
