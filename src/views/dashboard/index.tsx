import {currentTranslation} from "app/store/slice/lang-slice";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {Navigate} from "react-router-dom";
import {ROUTES} from "shared/config/routes";
import Zone from "./components/Zone";
import {Loading} from "shared/ui";
import {aweService} from "shared/api/awe.service";

const Dashboard = () => {
    const t = useSelector(currentTranslation);
    const [loading, setLoading] = useState<boolean>(false);
    const [zoneItems, setClearStatus] = useState([
            {id: "Conducting Art of Care", isClear: false, recommend: false},
            {id: "FitMax", isClear: false, recommend: false},
            {id: "Orchestrating Culinary Harmony", isClear: false, recommend: false},
            {id: "Curating the Essence of Living", isClear: false, recommend: false},
            {id: "Accompanying Your Future", isClear: false, recommend: false}
        ]
    );

    const allCleared = Object.values(zoneItems).every((status) => status.isClear);

    const fetchData = async () => {
        aweService.selectQr()
            .then((response: any) => {
                console.log(response)
                const qrList: string[] = JSON.parse(response.data.qr || "[]");
                const recommend: string | null = response.data.recommend;

                setClearStatus((prev) =>
                    prev.map(item => ({
                        ...item,
                        isClear: qrList.includes(item.id),
                        recommend: recommend === item.id
                    }))
                );
                setLoading(false);

            })
    }
    useEffect(() => {
        setLoading(true);

        fetchData();
    }, []);

    if (allCleared) return <Navigate to={ROUTES.SUCCESS_INFO} replace/>

    if (loading) return <Loading/>

    return (
        <div>
            <div className="pt-10 px-4 pb-10 bg-lg-gray-6 flex flex-col gap-[24px]">
                <div className="text-center  text-lg-gray-2">{t("dashboard_001")}</div>
                <div className="text-center font-semibold text-xl text-foreground">
                    {t("dashboard_002")}
                </div>
                <img src='/assets/images/dashboard_id_0.gif' alt='dashboard_id_0.png'/>

                <div className="flex gap-[8px]">
                    <Zone id="1"/>
                    <Zone id="2"/>
                </div>
            </div>
            <div className="pt-[32px] px-4 pb-[80px] flex flex-col gap-[24px]">
                <div className="text-center font-semibold text-xl text-foreground">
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
