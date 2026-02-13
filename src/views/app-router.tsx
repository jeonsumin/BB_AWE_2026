import { BrowserView, MobileView, TabletView } from "react-device-detect";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ModalProvider } from "app/provider";
import { Components } from "views/demo";
import { ProtectedRouter } from "views/commons/protected-router.tsx";
import { Welcome } from "views/welcome";
import { ROUTES } from "shared/constance/routes.ts";
import { Promotion } from "views/promotion";
import { CheckIn } from "views/check-in";
import { PageLayout } from "app/layout";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchTranslations, currentLang } from "app/store/slice/lang-slice";
import Survey from "./recommend";
import Dashboard from "./dashboard";
import Attraction from "./attraction";
import LgThinqAi from "./lgThinqAi";
import Conducting from "./conducting";
import LgFitMax from "./lgFitMax";
import Orchestrating from "./orchestrating";
import Curating from "./curating";
import Accompanying from "./accompanying";
import SuccessInfo from "./successInfo";
import Reword from "./reword";

export const AppRouter = () => {
	const dispatch: AppDispatch = useDispatch();
	const lang = useSelector(currentLang);

	useEffect(() => {
		dispatch(fetchTranslations());
	}, []);

	// 언어별 클래스
	useEffect(() => {
		document.body.className = `lang-${lang.toLowerCase()}`;
	}, [lang]);

	return (
		<BrowserRouter>
			<ModalProvider>
				{/* 데스트 탑 */}
				<BrowserView>
					<Routes>
						<Route path="/components" element={<Components />}></Route>
						<Route path="/promotion" element={<Promotion />}></Route>
						<Route path="*" element={<Navigate to="/promotion" />} />
					</Routes>
				</BrowserView>

				{/* 타블렛 */}
				<TabletView>
					<Routes>
						<Route path="/" element={<Components />}></Route>
						<Route path="*" element={<Navigate to="/" />} />
					</Routes>
				</TabletView>

				{/* 모바일 */}
				<MobileView>
					<Routes>
						<Route path="/components" element={<Components />}></Route>
						<Route index path={ROUTES.WELCOME} element={<Welcome />} />
						<Route element={<PageLayout />}>
							<Route path={ROUTES.SURVEY} element={<Survey />} />
							<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
							<Route path={ROUTES.ATTRACTION} element={<Attraction />} />
							<Route path={ROUTES.LG_THINQ_AI} element={<LgThinqAi />} />
							<Route path={ROUTES.CONDUCTING} element={<Conducting />} />
							<Route path={ROUTES.LG_FIT_MAX} element={<LgFitMax />} />
							<Route path={ROUTES.ORCHESTRATING} element={<Orchestrating />} />
							<Route path={ROUTES.CURATING} element={<Curating />} />
							<Route path={ROUTES.ACCOMPANYING} element={<Accompanying />} />
							<Route path={ROUTES.SUCCESS_INFO} element={<SuccessInfo />} />
							<Route path={ROUTES.REWORD} element={<Reword />} />

							<Route path={"/"} element={<ProtectedRouter />}></Route>
						</Route>
						<Route path="*" element={<Navigate to="/" />} />
					</Routes>
				</MobileView>
			</ModalProvider>
		</BrowserRouter>
	);
};
