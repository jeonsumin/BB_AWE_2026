import {useEffect, useState} from "react";
import { debugStore } from "./debug-store";
import DebugPanel from "./debug-panel.tsx";

let initialized = false;

export default function DebugProvider({ children }:any) {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        if (initialized) return;
        initialized = true;

        debugStore.subscribe(setLogs);

        const types = ['log', 'warn', 'error'];

        types.forEach((type) => {
            const original = console[type];

            console[type] = (...args:any[]) => {
                debugStore.addLog({
                    type,
                    message: args,
                    time: new Date().toLocaleTimeString(),
                });

                original(...args);
            };
        });

        // ✅ 글로벌 에러
        window.addEventListener('error', (e) => {
            debugStore.addLog({
                type: 'error',
                message: [e.message],
                time: new Date().toLocaleTimeString(),
            });
        });

        window.addEventListener('unhandledrejection', (e) => {
            debugStore.addLog({
                type: 'error',
                message: ['Unhandled Promise', e.reason],
                time: new Date().toLocaleTimeString(),
            });
        });

        // ✅ 네트워크 인터셉트
        // setupNetworkInterceptor(debugStore);
    }, []);

    const isDebug =
        process.env.NODE_ENV === 'development' ||
        window.location.search.includes('debug=true');

    return (
        <>
            {children}
            {isDebug && <DebugPanel logs={logs} onClear={() => debugStore.clear()} />}
        </>
    );
}
