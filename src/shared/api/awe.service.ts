import {checkQr, getToken, setSurvey} from "shared/api/awe.api";
import {getQr, updateSurvey, userInfo} from "shared/api/mock/awe.mock";

const IS_MOCK = import.meta.env.VITE_APP_API_MOCK === 'true';

export const aweService = {
    selectQr: () => IS_MOCK ? getQr() : checkQr(),
    updateSurvey: (params: any) => IS_MOCK ? updateSurvey() : setSurvey(params),
    userInfo: () => IS_MOCK ? userInfo() : getToken(),
}
