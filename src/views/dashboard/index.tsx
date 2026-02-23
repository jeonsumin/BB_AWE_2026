import {currentTranslation} from "app/store/slice/lang-slice";
import {useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {ROUTES} from "shared/config/routes";
import Zone from "./components/Zone";

const Dashboard = () => {
    const t = useSelector(currentTranslation);
    const navigate = useNavigate();
    const [zoneItems, setClearStatus] = useState([
            {id: "3", isClear: true, recommend: false},
            {id: "4", isClear: false, recommend: false},
            {id: "5", isClear: false, recommend: false},
            {id: "6", isClear: false, recommend: false},
            {id: "7", isClear: false, recommend: false}
        ]
    );

    useEffect(() => {
        const allCleared = Object.values(zoneItems).every((status) => status.isClear);
        if (allCleared) navigate(ROUTES.SUCCESS_INFO);
    }, [navigate]);



    return (
        <div>
            <div className="pt-10 px-4 pb-10 bg-lg-gray-6 flex flex-col gap-[24px]">
                <div className="text-center  text-lg-gray-2">{t("dashboard_001")}</div>
                <div className="text-center font-semibold text-xl text-foreground">
                    {t("dashboard_002")}
                </div>
                <img src='/assets/images/dashboard_id_0.png' alt='dashboard_id_0.png'/>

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
