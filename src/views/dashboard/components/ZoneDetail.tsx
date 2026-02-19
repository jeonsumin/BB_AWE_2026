import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";

import { ZONE_CONFIGS, ZoneConfigType } from "shared/constance/zoneConfig";
import { Button } from "shared/ui";
import {useNavigate} from "react-router-dom";
import { ROUTES } from "shared/constance/routes";
import {useModal} from "shared/hook";

type ZoneDetailProps = {
	zoneId: string;
};

const ZoneDetail = ({ zoneId }: ZoneDetailProps) => {
	const { modalClose } = useModal();
	const navigate = useNavigate();
	const t = useSelector(currentTranslation);


	const config: ZoneConfigType | undefined = ZONE_CONFIGS[zoneId];

	const qrScan = () => {
		// if (config.qrKey) {
		// 	qr(config.qrKey, true);
		// 	modalClose();
		// }
		modalClose();
		navigate({
			pathname: ROUTES.QR_SCAN,
		});
	};

	return (
		<div className="bg-[#F0ECE4] min-h-[100dvh] pb-[100px]">
			<img src={config.headerImage} alt={t(config.titleKey)} className="w-full" />
			<div className="pt-10 px-4">
				<div className="flex flex-col items-center gap-[24px]">
					<img src="/assets/images/furon.png" alt="Logo Furon" />
					<p className="text-center leading-[150%] text-[#4A4946]">{t(config.descriptionKey)}</p>
				</div>

				{config.hasStampSection && (
					<>
						<div className="mt-[40px] text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
							{t("comm_004")}
						</div>
						<div className="rounded-[24px] overflow-hidden mt-[24px] mb-[40px]">
							<div>
								<img src={config.stampImage} alt="Stamp Zone" className="w-full" />
							</div>
							<div className="flex flex-col gap-[24px] pt-[24px] pb-[40px] bg-[#ffffff]">
								{config.stampMethods?.map((method, index) => (
									<div key={index} className="flex flex-col gap-[8px] items-center">
										{method.labelKey && (
											<div className="font-semibold rounded-[60px] bg-[#F0ECE4] py-1 px-3 w-fit">
												{t(method.labelKey)}
											</div>
										)}
										<p className="text-center leading-[150%] text-[#4A4946] px-4">
											{t(method.descriptionKey)}
										</p>

										{method.sessionData && (
											<div className="w-full px-[24px]">
												<div style={{ borderTop: "1px solid #E6E1D6" }}>
													{method.sessionData.map((session, idx) => (
														<div
															key={idx}
															className="flex items-center justify-center gap-[16px] py-[12px] px-[10px] border-b border-solid border-[#E6E1D6]"
														>
															<div className="font-bold w-[100px] text-center bg-[linear-gradient(111deg,#FD312E_29.77%,#F914EB_58.97%,#B432F5_71.18%,#8227FF_82.86%)] bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] text-transparent">
																{t(session.titleKey)}
															</div>
															<div className="w-[144px]">{t(session.timeKey)}</div>
														</div>
													))}
												</div>
											</div>
										)}
									</div>
								))}
							</div>
						</div>
						<div>
							<Button onClick={qrScan} className="w-full h-[54px]">
								{t("comm_003")}
							</Button>
						</div>
					</>
				)}
			</div>
		</div>
	);
};

export default ZoneDetail;
