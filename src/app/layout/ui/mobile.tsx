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
        <div className="w-full max-w-[var(--maxWidth)]">
            <div className="max-w-screen-sm mx-auto absolute w-full bg-white scrollbar-hide ">
                {layout.hasHeader && headerSlot}
                <div className="w-full scrollbar modal-container-view"
                     style={{height: "calc(100dvh - 50px)"}}>
                    <main>
                        <Outlet/>
                    </main>
                </div>
            </div>
            {layout.hasFooter && navigationSlot}
        </div>
    );
};
