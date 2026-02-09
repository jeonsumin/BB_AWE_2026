import { currentTranslation } from 'app/store/slice/lang-slice';
import { CalendarDays,MapPin } from 'lucide-react';
import {useSelector} from "react-redux";


export const Promotion = () => {
    const t = useSelector(currentTranslation);
    return (
        <div className="flex flex-col items-center w-full bg-black h-[100dvh] text-white overflow-hidden">
            <main className="flex flex-col items-center text-center max-w-[960px] space-y-10 overflow-y-auto scrollbar">

                <img src="/assets/images/og_image.png" alt="og_image" className="w-full"/>

                <div className="flex flex-col gap-6">
                    <h1>{t('pc_001')}</h1>
                    <h1>{t('pc_002')}</h1>
                </div>

                <div className="w-full max-w-[680px] rounded-2xl bg-white/12 py-12 px-6 space-y-10 mb-30">
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-center gap-2">
                            <CalendarDays width={22}/>
                            <h1>{t('pc_003')}</h1>
                        </div>
                        <h1>{t('pc_004')}</h1>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-center gap-2">
                            <MapPin width={22}/>
                            <h1>{t('pc_005')}</h1>
                        </div>
                        <h1>{t('pc_006')}</h1>
                    </div>
                </div>
            </main>
        </div>
    )
}