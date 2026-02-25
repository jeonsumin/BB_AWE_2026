import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { Button } from "shared/ui";

type StepProps = {
	onClick: () => void;
};

export const Step1 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);

	return (
		<div>
			<img src="/assets/images/step1.png" alt="Step 1" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px] mb-[66px] text-lg-gray-2">
					<p className="text-center font-bold text-2xl text-black">
						{t("join_001")}
					</p>
					<p className="text-center">{t("join_002")}</p>
					<p className="text-center">{t("join_003")}</p>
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
