import React from "react";

export interface ButtonProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: React.MouseEventHandler<HTMLElement>;
}
