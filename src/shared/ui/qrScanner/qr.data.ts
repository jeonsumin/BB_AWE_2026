import QrScanner from "qr-scanner";

export const createScanner = (
	videoElement: HTMLVideoElement,
	{
		onDecodeError = () => {
		}
		, highlightScanRegion = true
		, onDecode = (_: QrScanner.ScanResult, __: QrScanner
	) => {}}
) => {
	const qrScanner: QrScanner = new QrScanner(videoElement, (result) => onDecode(result, qrScanner), {
		highlightScanRegion,
		onDecodeError,
		highlightCodeOutline: true,
	});

	qrScanner.setInversionMode('both');

	// return {
	//     start: () => qrScanner.start(),
	//     stop: () => qrScanner.stop(),
	// };

	return qrScanner;
}
