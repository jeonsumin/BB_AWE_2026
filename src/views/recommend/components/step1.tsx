import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { IMAGES } from "shared/constance/images";
import { Button } from "shared/ui";

type StepProps = {
	onClick: () => void;
};

export const Step1 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);

	return (
		<div>
			<img src={IMAGES.STEP1} alt="Step 1" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px] mb-[66px]">
					<div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
						{t("join_001")}
					</div>
					<p className="text-center leading-[150%] text-[#4A4946]">{t("join_002")}</p>
					<p className="text-center leading-[150%] text-[#4A4946]">{t("join_003")}</p>
				</div>
				<div>
					<Button onClick={onClick} className="w-full">
						{t("comm_002")}
					</Button>
				</div>
			</div>
		</div>
	);
};
