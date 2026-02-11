import {ButtonHTMLAttributes} from "react";

export type ButtonVariant = "primary" | "secondary" | "destructive" | "gradientOutline";

export interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    isLoading?: boolean;
    hasCheck?: boolean;
    action?: boolean;
}
