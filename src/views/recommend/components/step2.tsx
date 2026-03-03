import {setState} from "app/store/slice/app-slice";
import {currentTranslation} from "app/store/slice/lang-slice";
import {useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {Button} from "shared/ui";
import {convertLabel} from "views/recommend/model/recommend";
import {setSurvey} from "shared/api/awe.api";
import {useModal} from "shared/hook";
import {useNavigate} from "react-router-dom";
import {ROUTES} from "shared/config/routes";
import {aweService} from "shared/api/awe.service";

type StepProps = {
    onClick: (value: string) => void;
};

export const Step2 = ({onClick}: StepProps) => {
    const t = useSelector(currentTranslation);
    const navigate = useNavigate();
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const {showAlert, alertClose} = useModal();
    const dispatch = useDispatch<AppDispatch>();

    const checkedItem = [
        {
            value: "KC_1",
            label: t("join_103"), // 냉장고
        },
        {
            value: "KC_2",
            label: t("join_104"), // 식세기
        },
        {
            value: "LD_1",
            label: t("join_105"), // 세탁기
        },
        {
            value: "LV_2",
            label: t("join_106"), // 모니터
        },
        {
            value: "LV_1",
            label: t("join_107"), //공청기
        },
        {
            value: "LD_2",
            label: t("join_108"), // 스타일러
        },
        {
            value: "AI",
            label: t("join_109"),
        },
    ];

    const itemClick = (value: string) => {
        setSelectedItems((prev) => {
            if (prev.includes(value)) {
                return prev.filter((item) => item !== value);
            } else {
                if (prev.length < 3) {
                    return [...prev, value];
                }
                return prev;
            }
        });
    };

    const isSelected = (value: string) => selectedItems.includes(value);
    const isComplete = selectedItems.length === 3;


    const getResult = (selectedValues: any) => {
        // 1. 그룹 추출
        const groups = selectedValues.map((val: any) => {
            if (val === "AI") return "AI";
            return val.split("_")[0]; // KC_1 → KC
        });

        // 2. 개수 세기
        const countMap: any = {};
        groups.forEach((g: any) => {
            countMap[g] = (countMap[g] || 0) + 1;
        });

        const counts: any = Object.values(countMap);
        const max = Math.max(...counts);

        // 3. 가장 많은 그룹 찾기
        const topGroups = Object.keys(countMap).filter(
            (key) => countMap[key] === max
        );

        // 4. 동률 처리
        if (topGroups.length === 1) {
            console.log(topGroups)
            return topGroups[0];
        }

        // 1:1:1 같은 동률일 경우
        if (topGroups.includes("AI")) {
            return "AI";
        }

        return "FM";
    };
    const onSubmit = () => {
        if (!isComplete) return;

        const res = getResult(selectedItems);

        dispatch(setState({"recommend": res}))
        const survey = checkedItem.filter(f => selectedItems.includes(f.value))
        const param = {
            survey,
            result: convertLabel[res]
        }
        // console.log(param);
        aweService.updateSurvey(param)
            .then((response: any) => {
                if (response.status === 200) onClick(res);

                if (response.status === 409) {
                    showAlert({
                        title: "서베이",
                        message: "참여한 이력이 있습니다.",
                        onConfirm: () => {
                            alertClose();
                            navigate(ROUTES.DASHBOARD);
                        }
                    })
                }

            })


    }

    return (
        <div>
            <img src="/assets/images/step2.png" alt="Step 2"/>
            <div className="pt-10 px-4 ">
                <div className="flex flex-col  items-center gap-[4px]">
                    <p className="text-center text-lg-gray-2 text-base font-normal tracking-[-0.32px]">
                        {t("join_101")}
                    </p>
                    <p className="text-center text-[#262626] text-sm font-semibold tracking-[-0.28px]">
                        {t("join_102")}
                    </p>
                </div>

                <div className="pt-[24px] pb-[24px] flex flex-col gap-[6px]">
                    {checkedItem.map((item) => (
                        <Button
                            key={item.value}
                            hasCheck
                            action={isSelected(item.value)}
                            onClick={() => itemClick(item.value)}
                            className="text-[16px]"
                        >
                            {item.label}
                        </Button>
                    ))}
                </div>
                <div>
                    <Button
                        onClick={onSubmit}
                        className="w-full"
                        disabled={!isComplete}
                    >
                        {t("comm_002")}
                    </Button>
                </div>
            </div>
        </div>
    );
};
