import {currentTranslation} from "app/store/slice/lang-slice";
import {useEffect} from "react";
import {useSelector} from "react-redux";

import {Button} from "shared/ui";
import {appStateSelector} from "app/store/slice/app-slice.ts";
import {Recommend} from "../model/recommend.ts";

type StepProps = {
    onClick: () => void;
};

export const Step3 = ({onClick}: StepProps) => {
    const t = useSelector(currentTranslation);
    const result = useSelector(appStateSelector);
    const recommend = Recommend[result.recommend];

    useEffect(() => {
        console.log('recommend ::: ', result.recommend)
    }, []);

    return (
        <div>
            <img src={`/assets/images/step_${result.recommend}.png`} alt="Step 3"/>
            <div className="pt-10 px-4">
                <div className="flex flex-col items-center gap-[24px]  mb-[40px]">
                    <div className="flex flex-col  gap-[4px]">
                        {/* 카피덱 */}
                        <div className="text-sm text-center font-semibold">
                            당신의 관심에 따른 추천 공간은
                        </div>
                        <div className="text-center font-bold text-2xl text-foreground">
                            {t(recommend.title)}
                        </div>
                    </div>
                    <p className="text-center text-lg-gray-2">
                        {t("join_202")}
                    </p>
                    <img src={`/assets/images/step3_recommend_${result.recommend}.png`} alt="Step 3 Map"/>
                    {/* 카피덱 */}
                    <div className="text-center  text-lg-gray-2">
                        {
                            recommend.section.map((sec: string) => t(sec))
                        }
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
