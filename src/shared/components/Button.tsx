import { type ButtonHTMLAttributes } from "react";

import { cn } from "@/shared/utils/cn";

import { buttonClasses, type ButtonStyleOptions } from "./button-classes";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleOptions {}

export function Button({ variant, size, fullWidth, className, type = "button", ...rest }: ButtonProps) {
    return <button type={type} className={cn(buttonClasses({ variant, size, fullWidth }), className)} {...rest} />;
}
