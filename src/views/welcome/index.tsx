import {Button} from "shared/ui";
import {currentTranslation} from "app/store/slice/lang-slice";
import {useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {ROUTES} from "shared/constance/routes.ts";

export const Welcome = () => {
    const t = useSelector(currentTranslation);

    return (
        <div className="h-screen overflow-y-auto scrollbar bg-black ">
            <div className="flex flex-col py-3.5 items-center space-y-5">
                <img src="/assets/images/bg_main.png" alt=""/>
                <div className="flex flex-col  text-white text-center text-base font-semibold w-full px-4">
                    <p>{t("01_main_001")}</p>
                    <p>{t("01_main_002")}</p>
                    <p>{t("01_main_003")}</p>
                </div>
                <Link  className="w-full px-5" to={ROUTES.CHECK_IN}>
                    <Button  className="w-full">
                        {t("00_Comm_043")}
                    </Button>
                </Link>
            </div>
        </div>
    )
}