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
			console.log('welcome :: ',response);
			if (response.status !== 200) {
				if (!isProd) {
					window.location.href = "https://lgawe.cn/api/scan";
				} else {
					cookie.set("user-token", "abc01234");
				}
			} else {
				cookie.set("user-token", response.data);

				if (response.result !== null) {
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
			<div className="flex flex-col items-center w-full" style={{ height: "calc(100dvh - 50px)" }}>
				<div className="absolute text-white text-center text-base font-semibold w-full h-[calc(100dvh*(400/740))] bg-[url('/assets/images/bg_main.png')] bg-cover bg-center bg-no-repeat top-[14.86vh] inset-x-0"></div>
				<div className="w-full text-white text-center text-base z-7 mt-6">
					<h1 className="text-[32px] w-full font-fz-da-hei-b02s leading-9">{t("main_001")}</h1>
					<p className="mt-[111px] text-[28px] font-fz-da-hei-b02s">{t("join_001")}</p>
					<p className="mt-[167px]">{t("main_002")}</p>
				</div>
					<div className="w-full px-5 z-1 font-fz-lan-ting-hei-s-db-gb mt-[64px]">
						<Button className="w-full" onClick={submit}>
							{t("comm_001")}
						</Button>
					</div>
			<BianNumber />
			</div>
			<div className="absolute inset-x-0 top-20 h-[calc(100dvh*(152/740))] bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0)_100%)] z-6"></div>
			<div className="absolute inset-x-0  bottom-0 h-[42.85%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000_54.25%)]"></div>
		</div>
	);
};
