import {useSelector} from "react-redux";
import {currentTranslation} from "app/store/slice/lang-slice";
import {ZONE} from "../model/zoneItem.ts";
import {useModal} from "shared/hook";
import ZoneDetail from "./ZoneDetail";

type zoneProps = {
    id: string;
    isClear?: boolean;
    recommend?: boolean;
    content?: boolean;
};

const Zone = ({id, isClear = false, recommend = false}: zoneProps) => {
    const {showModal} = useModal();
    const t = useSelector(currentTranslation);
    const zoneItem = ZONE[id];


    const ModalMove = () => {
        if (isClear) return;

        showModal({
            title: zoneItem?.title || "",
            body: <ZoneDetail zoneId={id}/>,
            isLogo: false
        });
    };

    return (
        <div onClick={ModalMove} className="relative rounded-[8px] overflow-hidden">
            {recommend && (
                <span
                    className="absolute top-[8px] right-[8px] bg-[#ffffff] py-[4px] px-[6px] rounded-[60px] text-[10px] font-semibold text-[#FD312E] leading-[10px]">
							{t("dashboard_004")}
						</span>
            )}

            {isClear
                ? <>
                    <img src={`${zoneItem?.src}_completed.png`} alt={`${zoneItem?.src}_completed`}/>
                </>
                :<>
                    <img src={`${zoneItem?.src}.png`} alt={`${zoneItem?.src}`}/>
                </>
            }

        </div>
    );
};

export default Zone;
