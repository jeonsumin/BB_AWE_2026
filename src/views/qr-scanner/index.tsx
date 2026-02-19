import { useNavigate} from "react-router-dom";
import { ROUTES } from "shared/constance/routes";
import {useLayout} from "shared/hook";
import { QrScanner } from "shared/ui/qrScanner/qr-scanner";

export const QrScan = () => {

    const navigate = useNavigate();

    useLayout({
        hasHeader: false,
        hasFooter: false,
    })

    return (
        <div className="w-full">
            <QrScanner />
            <div className="absolute flex justify-center bottom-0 w-full items-center py-10">
                <img src="/assets/images/btn_circle.svg" alt="btn_circle" onClick={() => navigate(ROUTES.DASHBOARD)}/>
            </div>
        </div>
    )
}
