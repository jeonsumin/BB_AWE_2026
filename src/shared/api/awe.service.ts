import {checkQr, setSurvey} from "shared/api/awe.api";
import {getQr} from "shared/api/mock/awe.mock";

const IS_MOCK = import.meta.env.VITE_APP_API_MOCK === 'true';

export const aweService = {
    selectQr: () => IS_MOCK ? getQr() : checkQr(),
}
