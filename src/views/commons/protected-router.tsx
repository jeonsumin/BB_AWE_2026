import {Navigate} from "react-router-dom";
import {isTablet} from "react-device-detect";
import {useEffect} from "react";

export const ProtectedRouter = () => {

    //TODO:: token check
    // if (isTablet) return <Navigate to={"/promotion"} replace/>

    const topScroll = () => {
        const scrollableMain = document.querySelector("main.scrollbar"); // 클래스명 기준으로 선택

        if (scrollableMain) {
            scrollableMain.scrollTo(0, 0);
        } else {
            console.warn("scrollable <main> not found, fallback to window");
            window.scrollTo(0, 0); // fallback (필요시)
        }
    }

    useEffect(() => {
        topScroll();
    }, []);

    return null;
}