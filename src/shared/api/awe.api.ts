import $axios from "shared/utils/axios.ts";

export const checkQr = async () => {
    return await $axios.post("/check_qr");
}

export const checkReward = async () => {
    return await $axios.post("/check_reward");
}

export const setEx = async (type: string) => {
    return await $axios.post("/set_ex", {'qr': type})
}

export const setReward = async () => {
    return await $axios.post("/set_reward");
}