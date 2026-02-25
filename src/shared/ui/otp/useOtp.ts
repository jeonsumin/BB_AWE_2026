import {useCallback, useEffect, useState} from "react";
import {useModal} from "shared/config/ModalProvider";
import {useDispatch} from "react-redux";
import {updateReward} from "shared/api/reward";
import {AppDispatch} from "store/store";
import {fetchReward} from "store/appSlice";


export const useOtp = (props: boolean) => {
    const OPT_PASSWORD = "0905";
    const [otp, setOtp] = useState("");
    const [isFailed, setIsFailed] = useState(false);
    const [isActive, setIsActive] = useState(false);

    const dispatch: AppDispatch = useDispatch();
    const modal = useModal();

    const onChange = (otp: string) => {
        setOtp(otp);
    }

    const onSubmit = useCallback(() => {

        updateReward({[props ? 'add_reward' : 'reward']: "Y"}).then(() => {
            dispatch(fetchReward());
            modal.allClear();
        })
    }, [dispatch])

    useEffect(() => {
        setIsActive(otp.length == 4)
        if (otp.length == 4) {
            setIsFailed(OPT_PASSWORD !== otp)
        } else {
            setIsFailed(false)
        }
        setIsActive(OPT_PASSWORD === otp)
    }, [otp]);

    return {otp, isActive, isFailed, onChange, onSubmit,}
}
