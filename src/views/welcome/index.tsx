import { currentTranslation } from "app/store/slice/lang-slice";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ROUTES } from "shared/config/routes";
import { Button } from "shared/ui";
import BianNumber from "shared/ui/bianNumber";

export const Welcome = () => {
	const t = useSelector(currentTranslation);

	return (
		<div className="h-screen overflow-y-auto scrollbar bg-black relative">
			<header
				className={`h-[50px] w-full max-w-[var(--maxWidth)] mx-auto flex items-center justify-center z-50 `}
			>
				<img src="/assets/images/logo2.svg" alt={"logo"} />
			</header>
			<div className="flex flex-col items-center">
				<div className="relative text-white text-center text-base font-semibold w-full h-[calc(100vh-176px)] bg-[url('/assets/images/bg_main.png')] bg-cover bg-center bg-no-repeat">
					<div className="pt-6 flex flex-col items-center gap-2 text-[22px] w-full">{t("main_001")}</div>
					<p className="absolute left-1/2 -translate-x-1/2 top-[41%] z-1 text-[28px] w-full">
						{t("join_001")}
					</p>
					<p className="absolute bottom-6 left-1/2 -translate-x-1/2 z-1 w-full">{t("main_002")}</p>
				</div>
				<div className="w-full px-5 py-10 z-1">
					<Link to={ROUTES.RECOMMEND}>
						<Button className="w-full">{t("comm_001")}</Button>
					</Link>
				</div>
			</div>
			<div className="absolute inset-x-0  bottom-0 h-[42.85%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000_54.25%)]"></div>
			<BianNumber />
		</div>
	);
};
