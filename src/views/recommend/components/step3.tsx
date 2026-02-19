import { currentTranslation } from "app/store/slice/lang-slice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import { Button } from "shared/ui";
import {appStateSelector} from "app/store/slice/app-slice.ts";

type StepProps = {
	onClick: () => void;
};

export const Step3 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);
	const [recommend, setRecommend] = useState<string>("3");
	const result = useSelector(appStateSelector);

	useEffect(() => {
		//..선택값
		setRecommend("4");

		console.log('result ::: ', result)
	}, []);

	return (
		<div>
			<img src="/assets/images/step3.png" alt="Step 3" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]  mb-[40px]">
					<div className="flex flex-col  gap-[4px]">
						{/* 카피덱 */}
						<div className="text-center  leading-[150%] text-[#4A4946] font-medium">
							당신의 관심에 따른 추천 공간은
						</div>
						<div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
							“Conducting Art of Care”
						</div>
					</div>
					<p className="text-center  leading-[150%] text-[#4A4946]">{t("join_202")}</p>
					<img src={`/assets/images/step3_recommend_${recommend}.png`} alt="Step 3 Map" />
					{/* 카피덱 */}
					<div className="text-center  leading-[150%] text-[#4A4946]">
						함께 머무는 거실과 나만의 공간이
						<br />한 라운지 안에 펼쳐집니다.
						<br />
						LG ThinQ AI는 가족의 일상과
						<br />
						정서를 균형 있게 연결합니다.
						<br />
						<br />
						각기 다른 몰입의 순간들이
						<br />
						자연스럽게 이어지는 스마트 리빙의
						<br />
						Essence를 경험해보세요.
					</div>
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
