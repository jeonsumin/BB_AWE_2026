import {currentTranslation} from "app/store/slice/lang-slice";
import {useSelector} from "react-redux";
import {Link} from "react-router-dom";
import {ROUTES} from "shared/config/routes";
import {Button} from "shared/ui";

export const Welcome = () => {
    const t = useSelector(currentTranslation);

    return (
        <div className="h-screen overflow-y-auto scrollbar bg-black ">
            <header
                className={`h-[50px] w-full max-w-[var(--maxWidth)] mx-auto flex items-center justify-center top-0 sticky z-50 `}
            >
                <img src="/assets/images/logo.svg" alt={"logo"}/>
            </header>
            <div className="flex flex-col py-3.5 items-center space-y-5">
                <div className="flex flex-col  text-white text-center text-base font-semibold w-full px-4 absolute" >
                    <p>AWE 2026</p>
                    <p>LG展台参观之旅</p>
                    <p>LG 부스에 오신 여러분을 환영합니다.
                        일상에 스며드는 LG AI 가전과 함께,
                        혁신적인 LG전자를 만나보세요.</p>
                </div>
                    <img src="/assets/images/bg_main.png" alt=""/>

                <Link className="w-full px-5" to={ROUTES.RECOMMEND}>
                    <Button className="w-full">{t("comm_001")}</Button>
                </Link>
            </div>
        </div>
    );
};
