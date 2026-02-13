import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { IMAGES } from "shared/constance/images";
import { useLayout } from "shared/hook";

const LgThinqAi = () => {
	const t = useSelector(currentTranslation);
	useLayout({
		hasFooter: false,
		routeName: t("zone2_001"),
	});

	return (
		<div className="bg-[#F0ECE4] min-h-[calc(100dvh-50px)]">
			<img src={IMAGES.LG_THINQ_AI} alt="LG ThinQ AI" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]">
					<img src={IMAGES.LOGO_FURON} alt="Logo Furon" />
					<p className="text-center  leading-[150%] text-[#4A4946]">{t("zone2_002")}</p>
				</div>
			</div>
		</div>
	);
};

export default LgThinqAi;
