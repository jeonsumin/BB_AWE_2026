import {ButtonProps} from "./button.types.ts";
import clsx from "clsx";
import {Check} from 'lucide-react';

const variantStyle: any = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    destructive: "bg-muted text-muted-foreground",
    gradientOutline: "custom_button flex justify-between text-start text-base  leading-none"
};

export const Button = ({
                           variant = "primary",
                           hasCheck = false,
                           action = false,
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
                className,
                hasCheck && "options",
                action && "action"
            )}
            {...props}
        >
            {children}
            {
                hasCheck &&
                (action
                        ? <img src={`/assets/images/icn_check2.svg`} alt="icn_check2" />
                        : <Check className="action" stroke={'#E6E1D6'}/>
                )

            }
        </button>
    );
};
