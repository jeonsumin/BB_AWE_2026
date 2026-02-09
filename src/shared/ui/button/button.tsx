import {ButtonProps} from "./button.types.ts";
import clsx from "clsx";

const variantStyle: any = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    destructive: "bg-muted text-muted-foreground",
    outline: "bg-"
};

export const Button = ({
                           variant = "primary",
                           isLoading,
                           className,
                           children,
                           ...props
                       }: ButtonProps) => {
    return (
        <button
            className={clsx(
                "h-[54px] rounded-full font-bold text-xl",
                "disabled:bg-muted-foreground/40",
                variantStyle[variant],
                className
            )}
            {...props}
        >
            {isLoading ? "Loading..." : children}
        </button>
    );
};
