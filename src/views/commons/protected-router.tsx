import {useEffect} from "react";

export const ProtectedRouter = () => {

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