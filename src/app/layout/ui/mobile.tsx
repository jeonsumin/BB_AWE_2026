import {ReactNode} from "react";
import {Outlet} from "react-router-dom";
import {useSelector} from "react-redux";

type Props = {
    headerSlot: ReactNode;
    navigationSlot?: ReactNode;
};

export const Mobile = (props: Props) => {
    const {headerSlot, navigationSlot} = props;
    const layout = useSelector((state: RootState) => state.layout);
    return (
        <div className="w-full h-full text-[var(--bk)] max-w-[var(--maxWidth)]">
            <div className="max-w-screen-sm mx-auto absolute w-full top-0 bg-white scrollbar-hide ">
                {layout.hasHeader && headerSlot}
                <div className="w-full h-[100dvh] scrollbar modal-container-view"
                     style={{height: "calc(100dvh - 40px)"}}>
                    <main>
                        <Outlet/>
                    </main>
                </div>
            </div>
            {layout.hasFooter && navigationSlot}
        </div>
    );
};
