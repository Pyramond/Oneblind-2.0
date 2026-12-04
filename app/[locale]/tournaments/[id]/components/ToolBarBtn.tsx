import { ReactNode } from "react";
import { ArrowRightIcon } from "@radix-ui/react-icons";

interface Props {
  size: "large" | "medium";
  title: string;
  description?: string;
  variant?: "dafault" | "danger";
  className?: string;
  info?: string;
  icon: ReactNode;
  onClick?: () => void;
}

export default function ToolBarBtn({
  size,
  title,
  description,
  variant,
  className,
  info,
  icon,
  onClick,
}: Props): ReactNode {
  let style: string =
    "w-full bg-zinc-800 border-2 border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600 hover:cursor-pointer";
  let textStyle: string = "text-zinc-800 dark:text-zinc-200";
  let subTextStyle: string = "text-gray-500";
  let iconStyle: string = "";

  if (variant === "danger") {
    style =
      "group w-full bg-zinc-900 border-2 border-red-600 hover:bg-red-600 hover:cursor-pointer";
    textStyle = "text-red-300 group-hover:text-white";
    subTextStyle = textStyle;
    iconStyle = textStyle;
  }

  if (size === "large")
    return (
      <div onClick={onClick} className={`${className} ${style}`}>
        <div className={"flex flex-row justify-between items-center m-3"}>
          <div className={`[&_svg]:size-8 ${iconStyle}`}>{icon}</div>
          <p className={`${subTextStyle} text-2xl`}>{info}</p>
        </div>
        <div className={"m-3"}>
          <p className={`font-bold ${textStyle} text-3xl`}>{title}</p>
          <p className={subTextStyle}>{description}</p>
        </div>
      </div>
    );

  if (size === "medium")
    return (
      <div
        onClick={onClick}
        className={`${className} flex flex-row justify-between items-center p-3 w-full bg-zinc-900 border-2 border-zinc-700 hover:bg-zinc-800 hover:border-zinc-600 hover:cursor-pointer`}
      >
        <div className={`[&_svg]:size-8 ${iconStyle}`}>{icon}</div>
        <p className={`font-bold ${textStyle} text-xl`}>{title}</p>
        <ArrowRightIcon />
      </div>
    );
}
