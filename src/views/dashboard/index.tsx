import { currentTranslation } from "app/store/slice/lang-slice";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { IMAGES } from "shared/constance/images";
import { ROUTES } from "shared/constance/routes";
import { useLayout } from "shared/hook";
import { cookie } from "shared/utils/cookies";

const Dashboard = () => {
	const t = useSelector(currentTranslation);
	const navigate = useNavigate();
	const [clearStatus, setClearStatus] = useState({
		conducting: false,
		lgFitMax: false,
		orchestrating: false,
		curating: false,
		accompanying: false,
	});

	useLayout({
		hasFooter: false,
	});

	useEffect(() => {
		setClearStatus({
			conducting: !!cookie.get("conducting"),
			lgFitMax: !!cookie.get("lgFitMax"),
			orchestrating: !!cookie.get("orchestrating"),
			curating: !!cookie.get("curating"),
			accompanying: !!cookie.get("accompanying"),
		});
	}, []);

	useEffect(() => {
		const allCleared = Object.values(clearStatus).every((status) => status === true);
		if (allCleared) navigate(ROUTES.SUCCESS_INFO);
	}, [clearStatus, navigate]);

	const zoneClick = (zoneName: keyof typeof clearStatus, route: string) => {
		console.log(route);
		if (!clearStatus[zoneName]) navigate(route);
	};

	return (
		<div>
			<div className="pt-10 px-4 pb-10 bg-[#F0ECE4] flex flex-col gap-[24px]">
				<div className="text-center  leading-[150%] text-[#4A4946]">{t("dashboard_001")}</div>
				<div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
					{t("dashboard_002")}
				</div>
				<div className="flex flex-col gap-[16px]">
					<div>
						<img src={IMAGES.DASHBOARD_MAP_0} alt="Dashboard Map 0" />
					</div>
					<div className="flex gap-[8px]">
						<div onClick={() => navigate(ROUTES.ATTRACTION)}>
							<img src={IMAGES.DASHBOARD_MAP_1} alt="Dashboard Map 1" />
						</div>
						<div onClick={() => navigate(ROUTES.LG_THINQ_AI)}>
							<img src={IMAGES.DASHBOARD_MAP_2} alt="Dashboard Map 2" />
						</div>
					</div>
				</div>
			</div>
			<div className="pt-[32px] px-4 pb-[80px] bg-[#ffffff] flex flex-col gap-[24px]">
				<div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
					{t("dashboard_003")}
				</div>
				<div className="flex flex-col gap-[16px]">
					<div onClick={() => zoneClick("conducting", ROUTES.CONDUCTING)}>
						<img
							src={clearStatus.conducting ? IMAGES.DASHBOARD_AUTH_CLEAR_1 : IMAGES.DASHBOARD_AUTH_1}
							alt="Dashboard Map 1"
						/>
					</div>
					<div className="flex flex-col gap-[16px]">
						<div className="flex gap-[12px]">
							<div onClick={() => zoneClick("lgFitMax", ROUTES.LG_FIT_MAX)}>
								<img
									src={clearStatus.lgFitMax ? IMAGES.DASHBOARD_AUTH_CLEAR_2 : IMAGES.DASHBOARD_AUTH_2}
									alt="Dashboard Map 2"
								/>
							</div>
							<div onClick={() => zoneClick("orchestrating", ROUTES.ORCHESTRATING)}>
								<img
									src={
										clearStatus.orchestrating
											? IMAGES.DASHBOARD_AUTH_CLEAR_3
											: IMAGES.DASHBOARD_AUTH_3
									}
									alt="Dashboard Map 3"
								/>
							</div>
						</div>
						<div className="flex gap-[12px]">
							<div onClick={() => zoneClick("curating", ROUTES.CURATING)}>
								<img
									src={clearStatus.curating ? IMAGES.DASHBOARD_AUTH_CLEAR_4 : IMAGES.DASHBOARD_AUTH_4}
									alt="Dashboard Map 4"
								/>
							</div>
							<div onClick={() => zoneClick("accompanying", ROUTES.ACCOMPANYING)}>
								<img
									src={
										clearStatus.accompanying
											? IMAGES.DASHBOARD_AUTH_CLEAR_5
											: IMAGES.DASHBOARD_AUTH_5
									}
									alt="Dashboard Map 5"
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
