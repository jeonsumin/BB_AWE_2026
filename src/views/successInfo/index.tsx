import { currentTranslation } from "app/store/slice/lang-slice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { useLayout, useModal } from "shared/hook";
import { Button } from "shared/ui";
import { cookie } from "shared/utils/cookies";
import Reword from "./components/Reword";

const SuccessInfo = () => {
	const t = useSelector(currentTranslation);
	const { showModal } = useModal();
	const navigate = useNavigate();
	const [isSuccess, setIsSuccess] = useState<Boolean>(false);

	useLayout({
		hasFooter: false,
	});

	const codePage = () => {
		if (!isSuccess) {
			showModal({
				title: t("result_003"),
				body: <Reword />,
				isLogo: false,
			});
		}
	};

	useEffect(() => {
		const checkReword = () => {
			const rewordYn = cookie.get("reword");
			if (rewordYn) {
				setIsSuccess(true);
			}
		};

		checkReword();

		const rewordComplete = () => {
			setIsSuccess(true);
		};

		window.addEventListener("reword-complete", rewordComplete);

		return () => {
			window.removeEventListener("reword-complete", rewordComplete);
		};
	}, []);

	return (
		<div className="bg-[#F0ECE4] min-h-[calc(100dvh-50px)] pb-[40px] relative">
			<img src="/assets/images/success_info.png" alt="SUCCESS_INFO" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[16px]">
					<p className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
						{t("result_001")}
					</p>
					<p className="text-center  leading-[150%] text-[#4A4946]">{t("result_002")}</p>
				</div>
				<div className="mt-[24px]">
					<img src="/assets/images/success_info_map.png" alt="SUCCESS_INFO_MAP" />
				</div>

				<div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[calc(100%-40px)]">
					<Button onClick={codePage} className="w-full h-[54px]" disabled={!!isSuccess}>
						{!isSuccess ? t("result_003") : t("result_201")}
					</Button>
				</div>
			</div>
		</div>
	);
};

export default SuccessInfo;
