import {useEffect} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {ROUTES} from "shared/config/routes";
import {setEx} from "shared/api/awe.api";

export const Awe = () => {
    const [searchParam, _] = useSearchParams();
    const navigate = useNavigate();
    const type = searchParam.get('type')!;
    useEffect(() => {
        console.log(type)

        setEx(type)
            .then((response: any) => {
                console.log(response)
                if (response.status === 200) navigate(ROUTES.DASHBOARD);
                else navigate(ROUTES.HOME);
            })
        // .finally(() => {
        //     navigate(ROUTES.DASHBOARD);
        // })

    }, []);

    return null;
}
