import React from "react";
import { Link } from "react-router-dom";

type BianProps = {
	deviceType?: "mobile" | "desktop";
};

const BianNumber = ({ deviceType = "mobile" }: BianProps) => (
	<Link
		to={"https://beian.miit.gov.cn/#/Integrated/index"}
		target="_blank"
		className={`text-center 
            leading-[100%] 
            underline 
            decoration-solid 
            underline-offset-auto 
            [text-decoration-skip-ink:none] 
            [text-underline-position:from-font]
            text-lg-gray-2
			z-50
			mx-auto min-w-[50%] flex justify-center py-5
			font-fz-da-hei-b02s
			${deviceType === "mobile" ? "bottom-4 text-[12px]" : "bottom-15 text-[16px]"}
			`}
	>
		吉ICP备2025035284号-3
	</Link>
);

export default BianNumber;
