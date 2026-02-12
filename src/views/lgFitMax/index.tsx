import { currentTranslation } from "app/store/slice/lang-slice";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "shared/constance/images";
import { useLayout } from "shared/hook";
import { Button } from "shared/ui";
import { qrSave } from "shared/utils/qrSave";

const LgFitMax = () => {
	const t = useSelector(currentTranslation);
	const [isScan, setIsScan] = useState(false);
	const navigate = useNavigate();
	useLayout({
		hasFooter: false,
		routeName: t("zone4_001"),
	});

	return (
		<div className="bg-[#F0ECE4] min-h-[calc(100dvh-50px)] pb-[40px]">
			<img src={IMAGES.LG_FIT_MAX} alt="LG Fit&Max" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]">
					<img src={IMAGES.LOGO_FURON} alt="Logo Furon" />
					<p className="text-center  leading-[150%] text-[#4A4946]">{t("zone4_002")}</p>
				</div>
				<div className="mt-[40px] text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
					{t("comm_004")}
				</div>
				<div className="rounded-[24px] overflow-hidden mt-[24px] mb-[40px]">
					<div>
						<img src={IMAGES.STAMP_ZONE} alt="Stamp Zone" />
					</div>
					<div className="flex flex-col gap-[24px] pt-[24px] pb-[40px] bg-[#ffffff]">
						<p className="text-center leading-[150%] text-[#4A4946]">{t("zone4_003")}</p>
					</div>
				</div>
				<div>
					<Button
						onClick={() => {
							//setIsScan(true)

							//임시
							qrSave("lgFitMax", true, navigate);
						}}
						className="w-full h-[54px]"
					>
						{t("comm_003")}
					</Button>
				</div>
			</div>
			{/* {isScan && <QrScanner />} */}
		</div>
	);
};

export default LgFitMax;
