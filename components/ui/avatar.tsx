import * as React from "react";
import { cn } from "@/lib/utils";

const sizeMap = {
  xs: "h-[18px] w-[18px] text-[8px]",
  sm: "h-[22px] w-[22px] text-[9.5px]",
  default: "h-7 w-7 text-[11px]",
  lg: "h-9 w-9 text-sm",
};

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  color: string;
  size?: keyof typeof sizeMap;
}

function Avatar({ name, color, size = "default", className, ...props }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-bold text-white",
        sizeMap[size],
        className
      )}
      style={{ background: color }}
      title={name}
      {...props}
    >
      {initials}
    </div>
  );
}

export { Avatar };
