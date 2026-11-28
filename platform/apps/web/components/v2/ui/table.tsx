"use client";

/*
 * Adapted from shadcn/ui `table` (radix-nova registry, dependency of the official `dashboard-01` block).
 * shadcn/ui — MIT License — Copyright (c) 2023 shadcn.
 *
 * WHY NOT components/ui/table.tsx: that shared primitive hard-codes `aria-label="Scrollable table"` on its scroll
 * region, so a page with several tables would expose several identically named regions. It cannot be changed here
 * (V2-SHELL-01 must not edit shared primitives), so this V2 table takes a required, specific `label` for its region.
 *
 * Kept from the shared version (UI-QA-002): the scroll container is keyboard-focusable (`tabIndex=0`,
 * `role="region"`, visible focus ring) so keyboard-only users can scroll a table that overflows horizontally.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

function Table({
  className,
  label,
  ...props
}: React.ComponentProps<"table"> & {
  /**
   * Subject of the table, e.g. "Open work items". Required: no generic default. The scroll region is named
   * "<label> table" so it never shares a name with the enclosing section landmark (axe `landmark-unique`).
   */
  label: string;
}) {
  return (
    <div
      data-slot="table-container"
      role="region"
      aria-label={`${label} table`}
      tabIndex={0}
      className="relative w-full overflow-x-auto rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <table data-slot="table" className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b [&_tr]:border-border", className)} {...props} />;
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
  return <tr data-slot="table-row" className={cn("border-b border-border", className)} {...props} />;
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      scope="col"
      className={cn("h-10 px-3 text-left align-middle text-xs font-medium whitespace-nowrap text-muted-foreground", className)}
      {...props}
    />
  );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
  return <td data-slot="table-cell" className={cn("px-3 py-2.5 align-middle", className)} {...props} />;
}

export { Table, TableHeader, TableBody, TableHead, TableRow, TableCell };
