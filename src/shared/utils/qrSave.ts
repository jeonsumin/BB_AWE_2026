import { NavigateFunction } from "react-router-dom";
import { ROUTES } from "shared/constance/routes";
import { cookie } from "./cookies";

//임시 작성
export const qrSave = (key: string, value: boolean, navigate: NavigateFunction) => {
	cookie.set(key, value);
	alert("QR스캔 완료");
	navigate(ROUTES.DASHBOARD);
};
