import OtpInput from 'react-otp-input';
import {useOtp} from "shared/ui/otp/useOtp.ts";
import {Button} from "components/Button.tsx";
import {useSelector} from "react-redux";
import {currentTranslation} from "app/store/slice/lang-slice.ts";

export const Otp = (props: any) => {
    const t = useSelector(currentTranslation);
    const otp = useOtp(props.isAdditional);

    return (
        <div className="flex flex-col justify-center w-full items-center ">
            <OtpInput
                value={otp.otp}
                onChange={otp.onChange}
                numInputs={4}
                inputStyle={{
                    borderColor: otp.isFailed ? 'red' : '',
                }}
                renderInput={(props) =>
                    <input
                        {...props}
                        className="!size-20 !rounded-md !gap-3 !m-1 space-x-2 text-3xl bg-white focus:border-[#B432F5] border-[#E6E1D6] !border-2 no-caret "
                        inputMode={"numeric"}
                        type={"password"}
                    />
                }
            />
            <div className="h-[53px]">
                {otp.isFailed &&
                    <div className="w-full text-center text-sm text-red-500 font-bold pt-2">{t('00_Comm_028')} </div>}
            </div>

            <div className="items-center w-full fixed bottom-10 px-4">
                <Button disabled={!otp.isActive} onClick={otp.onSubmit}>
                    {t("00_Comm_011")}
                </Button>
            </div>
        </div>
    )
}
