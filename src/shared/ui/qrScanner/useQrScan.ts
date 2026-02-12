import { useEffect, useRef, useState } from "react";
import QrScanner from "qr-scanner";
import { createScanner } from "shared/utils/utils";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "shared/constance/routes";

export const useQrScan = () => {
	const navigate = useNavigate();

	const [isScan, setIsScan] = useState(false);

	const videoRef = useRef<HTMLVideoElement>(null);
	const scannerRef = useRef<QrScanner | null>(null);

	useEffect(() => {
		if (videoRef.current)
			scannerRef.current = createScanner(videoRef.current, {
				highlightScanRegion: false,

				onDecode: (result, scannr) => {
					try {
						const scanUrl = new URL(result.data);
						const params = scanUrl.searchParams;
						const movement = params.get("movement");

						// 스캐너 정지
						scannerRef.current?.stop();

						// 페이지 이동 (movement 파라미터에 따라)
						if (movement) {
							navigate({
								pathname: ROUTES.DASHBOARD, // 또는 적절한 경로로 변경
								search: `?movement=${movement}`,
							});
						}
					} catch (error) {
						console.error("QR 코드 파싱 에러:", error);
					}
				},
			});

		scannerRef.current?.start();

		return () => {
			scannerRef.current?.stop();
		};
	}, []);

	return { videoRef, isScan };
};
