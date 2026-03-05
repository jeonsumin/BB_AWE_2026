import { currentTranslation } from "app/store/slice/lang-slice";
import { useEffect } from "react";
import { useSelector } from "react-redux";

import { Button } from "shared/ui";
import { appStateSelector } from "app/store/slice/app-slice";
import { Recommend } from "../model/recommend";

type StepProps = {
	onClick: () => void;
};

export const Step3 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);
	const result = useSelector(appStateSelector);
	const recommend = Recommend[result.recommend];

	useEffect(() => {
		console.log("recommend ::: ", result.recommend);
		console.log(recommend);
	}, []);

	return (
		<div>
			<img src={`/assets/images/step_${result.recommend}.png`} alt="Step 3" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]  mb-[40px]">
					<div className="flex flex-col  gap-[4px] font-fz-da-hei-b02s">
						<div className="text-sm text-center">{t("join_201")}</div>
						<div className="flex items-center justify-center gap-2">
							<img
								src={`/assets/images/${recommend.id === 4 ? "step_lg_logo" : "step_lg_ai_logo"}.svg`}
								alt="logo"
							/>
							<div className="text-center font-bold text-2xl text-foreground">{t(recommend.title)}</div>
						</div>
					</div>
					<p className="text-center text-lg-gray-2">{t("join_202")}</p>
					<img src={`/assets/images/step3_recommend_${result.recommend}.gif`} alt="Step 3 Map" />
					<div className="text-center  text-lg-gray-2">{t(recommend.desc)}</div>
					{recommend.section && (
						<div className="w-full text-center flex flex-col gap-6">
							<div className=" bg-lg-gray-1 text-white rounded-md py-10 flex flex-col gap-6">
								<img
									src="/assets/images/LG_logo_signature.svg"
									alt="LG_logo_signature"
									className="m-auto"
								/>
								{t(recommend.section[0])}
							</div>
							<p>{t(recommend.section[1] ?? "")}</p>
						</div>
					)}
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
