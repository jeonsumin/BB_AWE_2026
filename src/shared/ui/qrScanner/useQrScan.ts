import {useEffect, useRef, useState} from "react";
import QrScanner from "qr-scanner";
import {createScanner} from "shared/utils/utils";
import {useModal} from "shared/config/ModalProvider";
import {useLocation, useNavigate, useSearchParams} from "react-router-dom";
import {useSelector} from "react-redux";
import {appSelector} from "store/appSlice";
import {ROUTES} from "shared/config/routes";
import {currentTranslation} from "app/store/slice/lang-slice.ts";
import {selectZone, updateZone} from "api/zone";

export const useQrScan = () => {

    const t = useSelector(currentTranslation);
    const modal = useModal();
    const zone = useSelector(appSelector);
    const navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams();


    const [isScan, setIsScan] = useState(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const scannerRef = useRef<QrScanner | null>(null);


    useEffect(() => {

        if (videoRef.current)
            scannerRef.current = createScanner(videoRef.current, {
                highlightScanRegion: false,
                onDecode: (result, scannr) => {
                    const scanUrl = new URL(result.data);
                    const params = scanUrl.searchParams;
                    const movement = params.get('movement')
                    navigate({
                        pathname: ROUTES.THINQ,
                        search: `?movement=${movement}`
                    })
                    // selectZone().then(res => {
                    //     const zoneExists = res.data.filter((zone: any) => zone.ZONE === movement);
                    //     scannerRef.current?.stop();
                    //     if (zoneExists[0].IS_CLEAR === "Y") {
                    //         modal.showAlert({
                    //             message: t("00_Comm_010"),
                    //         })
                    //     }
                    //     navigate({
                    //         pathname: ROUTES.THINQ,
                    //         search: `?movement=${movement}`
                    //     })
                    // })

                }
            })

        scannerRef.current?.start();


        return () => {
            scannerRef.current?.stop();
        }
    }, []);

    return {videoRef, isScan}
}