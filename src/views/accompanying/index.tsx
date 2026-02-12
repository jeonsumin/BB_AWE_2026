import { currentTranslation } from "app/store/slice/lang-slice";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "shared/constance/images";
import { useLayout } from "shared/hook";
import { Button } from "shared/ui";
import { qrSave } from "shared/utils/qrSave";

const Accompanying = () => {
	const t = useSelector(currentTranslation);
	const [isScan, setIsScan] = useState(false);
	const navigate = useNavigate();
	useLayout({
		hasFooter: false,
		routeName: t("zone7_001"),
	});

	const sessionItems = [
		{
			title: t("zone7_005"),
			time: t("zone7_011"),
		},
		{
			title: t("zone7_006"),
			time: t("zone7_012"),
		},
		{
			title: t("zone7_007"),
			time: t("zone7_013"),
		},
		{
			title: t("zone7_008"),
			time: t("zone7_014"),
		},
		{
			title: t("zone7_009"),
			time: t("zone7_015"),
		},
		{
			title: t("zone7_010"),
			time: t("zone7_016"),
		},
	];

	return (
		<div className="bg-[#F0ECE4] min-h-[calc(100dvh-50px)] pb-[40px]">
			<img src={IMAGES.ACCOMPANYING} alt="Accompanying" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]">
					<img src={IMAGES.LOGO_FURON} alt="Logo Furon" />
					<div className="text-center  leading-[150%] text-[#4A4946]">{t("zone7_002")}</div>
				</div>
				<p className="mt-[40px] text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
					{t("comm_004")}
				</p>
				<div className="rounded-[24px] overflow-hidden mt-[24px] mb-[40px]">
					<div>
						<img src={IMAGES.STAMP_ZONE_1} alt="Stamp Zone" />
					</div>
					<div className="flex flex-col gap-[24px] pt-[24px] pb-[40px] bg-[#ffffff]">
						<div className="flex flex-col gap-[8px] items-center">
							<div className="font-semibold rounded-[60px] bg-[#F0ECE4] py-1 px-3 w-fit">
								{t("comm_005")}
							</div>
							<p className="text-center leading-[150%] text-[#4A4946]">{t("zone7_003")}</p>
							<div className="w-full px-[24px]">
								<div className="" style={{ borderTop: "1px solid #E6E1D6" }}>
									{sessionItems.map((item, idx) => (
										<div
											key={idx}
											className="flex items-center justify-center gap-[16px] py-[12px] px-[10px] border-b border-solid border-[#E6E1D6]"
										>
											<div className="font-bold w-[100px] text-center bg-[linear-gradient(111deg,#FD312E_29.77%,#F914EB_58.97%,#B432F5_71.18%,#8227FF_82.86%)] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-transparent">
												{item.title}
											</div>
											<div className="w-[144px]">{item.time}</div>
										</div>
									))}
								</div>
							</div>
						</div>

						<div className="flex flex-col gap-[8px] items-center">
							<div className="font-semibold rounded-[60px] bg-[#F0ECE4] py-1 px-3 w-fit">
								{t("comm_006")}
							</div>
							<p className="text-center leading-[150%] text-[#4A4946]">{t("zone7_004")}</p>
						</div>
					</div>
				</div>
				<div>
					<Button
						onClick={() => {
							//setIsScan(true)

							//임시
							qrSave("accompanying", true, navigate);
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

export default Accompanying;
