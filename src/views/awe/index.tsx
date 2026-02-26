import {useEffect} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {ROUTES} from "shared/config/routes.ts";
import {setEx} from "shared/api/awe.api.ts";

export const Awe = () => {
    const [searchParam, _] = useSearchParams();
    const navigate = useNavigate();
    const type = searchParam.get('type');
    useEffect(() => {
        console.log(type)

        setEx(type)
            .then((response) => {
                console.log(response)
            })
            .finally(() => {
                navigate(ROUTES.DASHBOARD);
            })

    }, []);

    return null;
}
