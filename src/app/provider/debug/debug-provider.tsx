import {useEffect, useState} from 'react';
import {debugStore} from './debug-store';
import DebugPanel from './debug-panel';
import {cookie} from "shared/utils/cookies";

let initialized = false;

export default function DebugProvider({children}: any) {
    const [logs, setLogs] = useState<any[]>([]);

    useEffect(() => {
        if (initialized) return;
        initialized = true;

        debugStore.subscribe(setLogs);

        const types = ['log', 'warn', 'error'];

        types.forEach((type: any) => {
            // @ts-ignore
            const original = console[type];

            // @ts-ignore
            console[type] = (...args: any[]) => {
                debugStore.addLog({
                    type,
                    message: args,
                    time: new Date().toLocaleTimeString(),
                });

                original(...args);
            };
        });

        // 글로벌 에러
        window.addEventListener('error', (e) => {
            debugStore.addError({
                message: e.message,
                stack: e.error?.stack,
            });
        });

        window.addEventListener('unhandledrejection', (e: any) => {
            debugStore.addError({
                message: 'Unhandled Promise',
                stack: e.reason?.stack,
            });
        });

        /**
         * fetch intercept
        const originalFetch = window.fetch;

        window.fetch = async (...args) => {
            const start = performance.now();

            try {
                const res = await originalFetch(...args);

                if (!res.ok) {
                    debugStore.addNetwork({
                        url: args[0],
                        status: res.status,
                        duration: Math.round(performance.now() - start),
                    });
                }

                return res;
            } catch (err: any) {
                debugStore.addNetwork({
                    url: args[0],
                    error: err.message,
                });

                throw err;
            }
        };
         */

        let pressTimer: any;
        const startPress = () => {
            pressTimer = setTimeout(() => {
                if(cookie.get("debug")){
                    cookie.remove("debug");
                    window.location.reload();
                    return;
                }
                cookie.set("debug", true);
                window.location.reload();
            }, 5000)
        }

        const cancelPress = () => {
            clearTimeout(pressTimer);
        }

        window.addEventListener("mousedown", startPress);
        window.addEventListener("touchstart", startPress);

        window.addEventListener("mouseup", cancelPress);
        window.addEventListener("mouseleave", cancelPress);
        window.addEventListener("touchend", cancelPress);

        return () => {
            window.removeEventListener("mousedown", startPress);
            window.removeEventListener("touchstart", startPress);
            window.removeEventListener("mouseup", cancelPress);
            window.removeEventListener("mouseleave", cancelPress);
            window.removeEventListener("touchend", cancelPress);
        };


    }, []);

    const isDebug =
        process.env.NODE_ENV === 'development' ||
        window.location.search.includes('debug=true') ||
        cookie.get("debug")
    ;

    return (
        <>
            {children}
            {isDebug && (
                <DebugPanel
                    logs={logs}
                    onClear={() => debugStore.clear()}
                    onReport={() => debugStore.sendBugReport()}
                />
            )}
        </>
    );
}
