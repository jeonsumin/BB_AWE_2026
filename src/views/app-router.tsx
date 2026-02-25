 import { BrowserView, MobileView, TabletView } from "react-device-detect";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ModalProvider } from "app/provider";
import { Components } from "views/demo";
import { ProtectedRouter } from "views/commons/protected-router.tsx";
import { Welcome } from "views/welcome";
import { ROUTES } from "shared/config/routes.ts";
import { Promotion } from "views/promotion";
import { PageLayout } from "app/layout";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchTranslations } from "app/store/slice/lang-slice";
import Survey from "./recommend";
import Dashboard from "./dashboard";
import SuccessInfo from "./successInfo";
 import { QrScan } from "./qr-scanner";
 import {Awe} from "views/awe";

export const AppRouter = () => {
	const dispatch: AppDispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchTranslations());
	}, []);

	return (
		<BrowserRouter>
			<ProtectedRouter />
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
						<Route path={ROUTES.AWE} element={<Awe />}></Route>
						<Route index path={ROUTES.WELCOME} element={<Welcome />} />
						<Route element={<PageLayout />}>
							<Route path={ROUTES.RECOMMEND} element={<Survey />} />
							<Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
							<Route path={ROUTES.SUCCESS_INFO} element={<SuccessInfo />} />
							<Route path={ROUTES.QR_SCAN} element={<QrScan/>} />
						</Route>
						<Route path="*" element={<Navigate to={ROUTES.WELCOME} />} />
					</Routes>
				</MobileView>
			</ModalProvider>
		</BrowserRouter>
	);
};
