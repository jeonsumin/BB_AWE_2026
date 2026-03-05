import { currentTranslation } from "app/store/slice/lang-slice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { useLayout, useModal } from "shared/hook";
import { Button, Loading } from "shared/ui";
import Reword from "./components/Reword";
import { checkReward } from "shared/api/awe.api";

const SuccessInfo = () => {
	const t = useSelector(currentTranslation);
	const { showModal } = useModal();
	const [loading, setLoading] = useState<boolean>(false);
	const [isSuccess, setIsSuccess] = useState<boolean>(false);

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
		setLoading(true);

		const rewordComplete = () => {
			setIsSuccess(true);
		};

		window.addEventListener("reword-complete", rewordComplete);
		checkReward().then((response: any) => {
			console.log(response);
			if (response.data.REWARD == "Y") {
				setIsSuccess(true);
			}
			setLoading(false);
		});

		setLoading(false);
		return () => {
			window.removeEventListener("reword-complete", rewordComplete);
		};
	}, []);

	if (loading) return <Loading />;

	return (
		<div className="bg-[#F0ECE4] relative">
			<img src="/assets/images/success_info.png" alt="SUCCESS_INFO" />
			<div className="pt-10 px-4 space-y-6">
				<div className="flex flex-col items-center gap-[16px]">
					<p className="text-center font-semibold leading-[130%] text-[24px] text-black font-fz-da-hei-b02s">
						{t("result_001")}
					</p>
					<p className="text-center  text-lg-gray-2">{t("result_002")}</p>
				</div>
				<div>
					<img src="/assets/images/success_info_map.png" alt="SUCCESS_INFO_MAP" />
				</div>

				<div className="pt-[34px]">
					<Button onClick={codePage} className="w-full h-[54px]" disabled={!!isSuccess}>
						{!isSuccess ? t("result_003") : t("result_201")}
					</Button>
				</div>
			</div>
		</div>
	);
};

export default SuccessInfo;
