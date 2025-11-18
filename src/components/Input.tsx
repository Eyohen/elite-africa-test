import { cn } from "@/lib/utils";
import { Input } from "./ui/input";
import * as React from "react";

const BillInput = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ type, placeholder, className, ...props }, ref) => {
    return (
      <Input
        type={type}
        placeholder={placeholder}
        ref={ref}
        {...props}
        className={cn(
          "flex py-[13px] px-[14.82px] gap-[7.412px] self-stretch flex-col rounded-lg focus-visible:ring-blue-500 focus-visible:ring-2  outline-0 h-11 focus-visible:border-transparent placeholder:text-xs md:placeholder:text-sm text-[#4E515880]",
          className ?? ""
        )}
      />
    );
  }
);
BillInput.displayName = "BillInput";

export default BillInput;
