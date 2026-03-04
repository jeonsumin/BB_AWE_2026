import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { Button } from "shared/ui";

type StepProps = {
	onClick: () => void;
};

export const Step1 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);

	return (
		<div className="h-[calc(100dvh-100px)] relative">
			<img src="/assets/images/step1_1.png" alt="Step 1" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px] text-lg-gray-2">
					<p className="text-center font-bold text-2xl text-black font-fz-da-hei-b02s">{t("join_001")}</p>
					<p className="text-center">{t("join_002")}</p>
					<p className="text-center">{t("join_003")}</p>
				</div>
			</div>
			<div className="px-4 absolute bottom-0 w-full">
				<Button onClick={onClick} className="w-full">
					{t("comm_002")}
				</Button>
			</div>
		</div>
	);
};
