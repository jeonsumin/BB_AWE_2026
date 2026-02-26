import {checkQr} from "shared/api/awe.api.ts";
import {getQr} from "shared/api/mock/awe.mock.ts";

const IS_MOCK = import.meta.env.VITE_APP_API_MOCK === 'true';

export const aweService = {
    selectQr: IS_MOCK ? getQr() : checkQr()
}
