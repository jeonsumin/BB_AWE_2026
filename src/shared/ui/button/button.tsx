import { ButtonProps } from "./button.types";
import clsx from "clsx";
import { Check } from "lucide-react";

const variantStyle: any = {
	primary: "bg-primary text-primary-foreground",
	secondary: "bg-secondary text-secondary-foreground",
	destructive: "bg-muted text-muted-foreground",
	gradientOutline: "custom_button flex justify-between text-start text-base  leading-none",
};

export const Button = ({
	variant = "primary",
	hasCheck = false,
	action = false,
	className,
	children,
	...props
}: ButtonProps) => (
	<button
		className={clsx(
			"h-[46px] rounded-full font-bold text-xl",
			"disabled:bg-muted-foreground/40",
			variantStyle[variant],
			className,
			hasCheck && "options",
			action && "action",
		)}
		{...props}
	>
		{children}
		{hasCheck &&
			(action ? (
				<img src={`/assets/images/icn_check2.svg`} alt="icn_check2" />
			) : (
				<Check className="action" stroke={"var(--lg-gray-5)"} />
			))}
	</button>
);
