import {currentTranslation} from "app/store/slice/lang-slice";
import {useState, useRef, useEffect} from "react";
import {useSelector} from "react-redux";
import {useModal} from "shared/hook";
import {Button} from "shared/ui";
import {setReward} from "shared/api/awe.api.ts";

const Reword = () => {
    const currentCode = '0312'
    const t = useSelector(currentTranslation);
    const {modalClose} = useModal();
    const [isCode, setIsCode] = useState<Boolean>(false);
    const [code, setCode] = useState<string[]>([]);
    const [isValidation, setIsValidation] = useState<Boolean>(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const initCode = async () => {


        const inputCode = code.join('');

        console.log(currentCode, inputCode);
        //코드 맞지 않을때
        if (inputCode !== currentCode) {
            setCode([]);
            inputRefs.current[0]?.focus();
            setIsValidation(true);
            return;
        }


        //맞을때
        setReward()
            .then(() => {
                window.dispatchEvent(new CustomEvent("reword-complete"));
                modalClose();
            })
    };

    const inputChange = (index: number, value: string) => {
        if (value && !/^\d$/.test(value)) return;

        const newCode = [...code];

        if (value) {
            newCode[index] = value;
        } else {
            newCode.splice(index, 1);
        }

        setCode(newCode);

        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const keyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace") {
            const newCode = [...code];

            if (code[index]) {
                newCode.splice(index, 1);
                setCode(newCode);
            } else if (index > 0) {
                newCode.splice(index - 1, 1);
                setCode(newCode);
                inputRefs.current[index - 1]?.focus();
            }
        }
    };

    useEffect(() => {
        if (isValidation && code.length > 0) {
            setIsValidation(false);
        }

        if (code.length === 4) {
            setIsCode(true);
        } else {
            setIsCode(false);
        }
    }, [code, isValidation]);

    return (
        <div className="bg-[#F0ECE4] min-h-full pb-[40px] relative">
            <div className="pt-10 px-4">
                <div className="flex flex-col items-center gap-[16px]">
                    <p className="text-center font-semibold leading-[130%] text-[20px] text-[#000000]">
                        {t("result_101")}
                    </p>
                    <p className="text-center  text-lg-gray-2">{t("result_102")}</p>
                </div>
                <div className="mt-[24px] flex justify-center gap-[8px]">
                    {[0, 1, 2, 3].map((index) => (
                        <input
                            key={index}
                            ref={(el) => {
                                inputRefs.current[index] = el;
                            }}
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]*"
                            maxLength={1}
                            value={code[index] ? "*" : ""}
                            onChange={(e) => inputChange(index, e.target.value)}
                            onKeyDown={(e) => keyDown(index, e)}
                            className={`w-[76px] h-[80px] text-center text-[20px] border-2 rounded-[8px] bg-white focus:outline-none focus:border-[#FD312E] ${isValidation ? "border-[#FD312E]" : "border-[#E6E1D6]"}`}
                        />
                    ))}
                </div>
                {isValidation && (
                    <div className="text-center text-[#FD312E] text-[14px] font-semibold mt-[8px]">
                        {t("result_103")}
                    </div>
                )}

                <div
                    style={{
                        position: "absolute",
                        bottom: 40,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "calc(100% - 40px)",
                    }}
                >
                    <Button onClick={initCode} className="w-full h-[54px]" disabled={!!!isCode || !!isValidation}>
                        {t("comm_007")}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Reword;
