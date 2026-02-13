import {useSelector} from "react-redux";
import {currentTranslation} from "app/store/slice/lang-slice";
import {getZones} from "shared/constance/zoneItem";
import {useModal} from "shared/hook";
import ZoneDetail from "./ZoneDetail";

type zoneProps = {
    id: string;
    isClear?: boolean;
    recommend?: boolean;
    content?: boolean;
};

const Zone = ({id, isClear = false, recommend = false, content = true}: zoneProps) => {
    const {showModal} = useModal();
    const t = useSelector(currentTranslation);
    const zones = getZones(t);

    const zoneItem = zones.find((zone) => zone.id === id);

    const ModalMove = () => {
        if (isClear) return;

        showModal({
            title: zoneItem?.description || "",
            body: <ZoneDetail zoneId={id}/>,
            isLogo: false,
        });
    };

    return (
        <div onClick={content ? ModalMove : undefined} className="relative rounded-[8px] overflow-hidden">
            <img src={zoneItem?.src} alt={zoneItem?.title}/>
            {content && (
                <>
					<span
                        className={`absolute top-[8px] left-[8px] flex items-center justify-center font-bold text-[12px] text-[#ffffff] w-[18px] h-[18px] rounded-[40px] z-10 ${isClear ? "bg-[#999999]" : "bg-[linear-gradient(129deg,#FD312E_21.48%,#F914EB_61.91%,#B432F5_78.82%,#8227FF_94.99%)]"}`}
                    >
						{id}
					</span>
                    <div
                        className={`absolute bottom-[12px] left-[8px] ${isClear ? "text-[#999999]" : "text-[#ffffff]"} z-20`}
                    >
                        <p className={`font-semibold  [text-shadow:0_4px_6px_rgba(0,0,0,0.25)] leading-[16px]`}>
                            {zoneItem?.title}
                        </p>
                        <p className={`text-[10px] leading-[10px] `}>{zoneItem?.description}</p>
                    </div>
                    {recommend && (
                        <span
                            className="absolute top-[8px] right-[8px] bg-[#ffffff] py-[4px] px-[6px] rounded-[60px] text-[10px] font-semibold text-[#FD312E] leading-[10px]">
							{t("dashboard_004")}
						</span>
                    )}
                    {isClear &&
                        <>
                            <div className="absolute top-0 left-0 w-full h-full bg-[#535353]/40 backdrop-blur-xs"></div>
                            <span
                                className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] break-normal text-[#ffffff] font-semibold text-[28px]">
                                {t("dashboard_005")}
                            </span>
                        </>
                    }
                </>
            )}
        </div>
    );
};

export default Zone;
