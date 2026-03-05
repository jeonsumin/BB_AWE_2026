import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "shared/config/routes";
import { Button } from "shared/ui";
import BianNumber from "shared/ui/bianNumber";
import { useEffect } from "react";
import { aweService } from "shared/api/awe.service";
import { getToken } from "shared/api/awe.api";
import { cookie } from "shared/utils/cookies";

export const Welcome = () => {
	const t = useSelector(currentTranslation);
	const navigate = useNavigate();
	const isProd = import.meta.env.MODE === "development";

	const submit = () => {
		aweService.userInfo().then((response: any) => {
			console.log(response);
			if (response.status !== 200) {
				if (!isProd) {
					window.location.href = "https://lgawe.cn/api/scan";
				} else {
					cookie.set("user-token", "abc01234");
				}
			} else {
				cookie.set("user-token", response.data);

				if (response.result.SURVEY_RESULT) {
					navigate(ROUTES.DASHBOARD);
					return;
				}
			}

			navigate(ROUTES.RECOMMEND);
		});
	};

	return (
		<div className="h-screen overflow-y-auto scrollbar bg-black relative">
			<header
				className={`h-[50px] w-full max-w-[var(--maxWidth)] mx-auto flex items-center justify-center z-50 `}
			>
				<img src="/assets/images/logo2.svg" alt={"logo"} />
			</header>
			<div className="flex flex-col items-center">
				<div className="absolute text-white text-center text-base font-semibold w-full h-[calc(100dvh*(508/740))] bg-[url('/assets/images/bg_main.png')] bg-cover bg-center bg-no-repeat top-[14.86vh] inset-x-0"></div>
				<div className="text-white text-center text-base z-7 mt-6">
					<p className="text-[32px] w-full font-fz-da-hei-b02s leading-9">{t("main_001")}</p>
					<p className="absolute left-1/2 -translate-x-1/2 top-[41%] z-1 text-[28px] w-full [text-shadow:0_0_20px_#000,0_0_60px_#000] font-fz-da-hei-b02s">
						{t("join_001")}
					</p>

					<p className="absolute top-[calc(100dvh*540/740)] left-1/2 -translate-x-1/2 z-1 w-full">
						{t("main_002")}
					</p>
				</div>
				<div className="absolute bottom-0 w-full px-5 py-10 z-1 font-fz-lan-ting-hei-s-db-gb">
					<Button className="w-full" onClick={submit}>
						{t("comm_001")}
					</Button>
				</div>
			</div>
			<div className="absolute inset-x-0 top-20 h-[calc(100dvh*(152/740))] bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0)_100%)] z-6"></div>
			<div className="absolute inset-x-0  bottom-0 h-[42.85%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000_54.25%)]"></div>
			<BianNumber />
		</div>
	);
};
