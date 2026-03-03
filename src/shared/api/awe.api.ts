import $axios from "shared/utils/axios";

export const checkQr = async () => {
    return await $axios.post("/check_qr");
}

export const checkReward = async () => {
    return await $axios.post("/check_reward");
}

export const setSurvey = async (survey: any) => {
    return await $axios.post("/set_survey", {...survey});
}

export const setEx = async (type: string) => {
    return await $axios.post("/set_ex", {'qr': type})
}

export const setReward = async () => {
    return await $axios.post("/set_reward");
}

export const getToken = async () => {
    return await $axios.post("/me");
}