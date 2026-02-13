import { cookie } from "./cookies";

export const qrSave = (key: string, value: boolean) => {
	cookie.set(key, value);
	alert("QR스캔 완료");

	// 커스텀 이벤트 발생 - 다른 컴포넌트에서 쿠키 업데이트 감지 가능
	window.dispatchEvent(
		new CustomEvent("qr-scanned", {
			detail: { key, value },
		}),
	);
};
