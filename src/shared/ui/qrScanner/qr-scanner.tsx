import {useQrScan} from "./useQrScan.ts";

export const QrScanner = () => {
    const {videoRef} = useQrScan();

    return (
        <div className="flex flex-col w-full h-[100dvh] justify-center bg-black/70">
            <div className="flex w-full h-[360px] justify-center">
                <video ref={videoRef} height={360} style={{objectFit:'cover', width:'100%'}}></video>
            </div>
        </div>
    )

}