"use client";

import * from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";

import { cn } from "./utils";
import { buttonVariants } from "./button";

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months-col sm-row gap-2",
        month-col gap-4",
        caption-center pt-1 relative items-center w-full",
        caption_label-sm font-medium",
        nav-center gap-1",
        nav_button(
          buttonVariants({ variant),
          "size-7 bg-transparent p-0 opacity-50 hover-100",
        ),
        nav_button_previous-1",
        nav_button_next-1",
        table-full border-collapse space-x-1",
        head_row-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
        row-full mt-2",
        cell(
          "relative p-0 text-center text-sm focus-within-within-20 [&([aria-selected])]-accent [&([aria-selected].day-range-end)]-r-md",
          props.mode === "range"
            ? "[&(>.day-range-end)]-r-md [&(>.day-range-start)]-l-md first([aria-selected])]-l-md last([aria-selected])]-r-md"
            ([aria-selected])]-md",
        ),
        day(
          buttonVariants({ variant),
          "size-8 p-0 font-normal aria-selected-100",
        ),
        day_range_start-range-start aria-selected-primary aria-selected-primary-foreground",
        day_range_end-range-end aria-selected-primary aria-selected-primary-foreground",
        day_selected-primary text-primary-foreground hover-primary hover-primary-foreground focus-primary focus-primary-foreground",
        day_today-accent text-accent-foreground",
        day_outside-outside text-muted-foreground aria-selected-muted-foreground",
        day_disabled-muted-foreground opacity-50",
        day_range_middle-selected-accent aria-selected-accent-foreground",
        day_hidden={{
        IconLeft({ className, ...props }) => (
          <ChevronLeft className={cn("size-4", className)} {...props} />
        ),
        IconRight({ className, ...props }) => (
          <ChevronRight className={cn("size-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  );
}

export { Calendar };
