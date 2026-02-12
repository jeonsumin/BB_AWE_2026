import { currentTranslation } from "app/store/slice/lang-slice";
import { useState } from "react";
import { useSelector } from "react-redux";
import { IMAGES } from "shared/constance/images";
import { Button } from "shared/ui";

type StepProps = {
	onClick: () => void;
};

export const Step2 = ({ onClick }: StepProps) => {
	const t = useSelector(currentTranslation);
	const [selectedItems, setSelectedItems] = useState<string[]>([]);

	const checkedItem = [
		{
			value: "00",
			label: t("join_103"),
		},
		{
			value: "01",
			label: t("join_104"),
		},
		{
			value: "02",
			label: t("join_105"),
		},
		{
			value: "03",
			label: t("join_106"),
		},
		{
			value: "04",
			label: t("join_107"),
		},
		{
			value: "05",
			label: t("join_108"),
		},
		{
			value: "06",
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

	return (
		<div>
			<img src={IMAGES.STEP2} alt="Step 2" />
			<div className="pt-10 px-4 ">
				<div className="flex flex-col  items-center gap-[4px]">
					<p className="text-center text-[#4A4946] text-base font-normal leading-[150%] tracking-[-0.32px]">
						{t("join_101")}
					</p>
					<p className="text-center text-[#262626] text-sm font-semibold leading-[150%] tracking-[-0.28px]">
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
					<Button onClick={!isComplete ? () => {} : onClick} className="w-full" disabled={!isComplete}>
						{t("comm_002")}
					</Button>
				</div>
			</div>
		</div>
	);
};
