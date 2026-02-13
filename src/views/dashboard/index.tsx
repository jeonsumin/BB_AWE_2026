import {currentTranslation} from "app/store/slice/lang-slice";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {ROUTES} from "shared/constance/routes";
import {useLayout} from "shared/hook";
import Zone from "./components/Zone";

type ZoneItem = {
    id: string;
    isClear?: boolean;
    recommend?: boolean;
};

const Dashboard = () => {
    const t = useSelector(currentTranslation);
    const navigate = useNavigate();
    const [clearStatus, setClearStatus] = useState({
        conducting: false,
        lgFitMax: false,
        orchestrating: false,
        curating: false,
        accompanying: false,
    });
    const [zoneItems, setZoneItems] = useState<ZoneItem[]>([]);

    useLayout({
        hasFooter: false,
    });

    useEffect(() => {
        setClearStatus({
            conducting: true,
            lgFitMax: true,
            orchestrating: false,
            curating: true,
            accompanying: true,
        });
    }, []);

    useEffect(() => {
        const qrScanned = (event: Event) => {
            const customEvent = event as CustomEvent<{ key: string; value: boolean }>;
            const {key} = customEvent.detail;

            setClearStatus((prev) => ({
                ...prev,
                [key]: true,
            }));
        };

        window.addEventListener("qr-scanned", qrScanned);

        return () => {
            window.removeEventListener("qr-scanned", qrScanned);
        };
    }, []);

    useEffect(() => {
        const fetchZones = async () => {
            const apiRes: ZoneItem[] = [
                {id: "3", isClear: clearStatus.conducting},
                {id: "4", isClear: clearStatus.lgFitMax},
                {id: "5", isClear: clearStatus.orchestrating},
                {id: "6", isClear: clearStatus.curating, recommend: true},
                {id: "7", isClear: clearStatus.accompanying},
            ];

            setZoneItems(apiRes);
        };

        fetchZones();
    }, [clearStatus]);

    useEffect(() => {
        const allCleared = Object.values(clearStatus).every((status) => status);
        if (allCleared) navigate(ROUTES.SUCCESS_INFO);
    }, [clearStatus, navigate]);

    return (
        <div>
            <div className="pt-10 px-4 pb-10 bg-[#F0ECE4] flex flex-col gap-[24px]">
                <div className="text-center  leading-[150%] text-[#4A4946]">{t("dashboard_001")}</div>
                <div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
                    {t("dashboard_002")}
                </div>
                <img src='/assets/images/dashboard_id_0.png' alt='dashboard_id_0.png'/>

                <div className="flex gap-[8px]">
                    <Zone id="1"/>
                    <Zone id="2"/>
                </div>
            </div>
            <div className="pt-[32px] px-4 pb-[80px] bg-[#ffffff] flex flex-col gap-[24px]">
                <div className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
                    {t("dashboard_003")}
                </div>
                <div className="flex flex-col gap-[16px]">
                    {zoneItems.map((item, index) => {
                        if (index === 0) {
                            return (
                                <Zone key={item.id} id={item.id} isClear={item.isClear} recommend={item.recommend}/>
                            );
                        }

                        if (index % 2 !== 0) {
                            const nextItem = zoneItems[index + 1];
                            return (
                                <div key={item.id} className="flex gap-[8px]">
                                    <Zone id={item.id} isClear={item.isClear} recommend={item.recommend}/>
                                    {nextItem && (
                                        <Zone
                                            id={nextItem.id}
                                            isClear={nextItem.isClear}
                                            recommend={nextItem.recommend}
                                        />
                                    )}
                                </div>
                            );
                        }
                        return null;
                    })}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
