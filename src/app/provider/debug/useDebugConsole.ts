import {useEffect, useRef, useState} from 'react';

export function useDebugConsole(enabled = true) {
    const [logs, setLogs] = useState([]);
    const originalConsole = useRef({});

    useEffect(() => {
        if (!enabled) return;

        const types = ['log', 'warn', 'error'];

        types.forEach((type: any) => {
            originalConsole.current[type] = console[type];

            console[type] = (...args) => {
                setLogs((prev) => [
                    ...prev,
                    {
                        type,
                        message: args.map((a) =>
                            typeof a === 'object'
                                ? JSON.stringify(a, null, 2)
                                : String(a)
                        ),
                        time: new Date().toLocaleTimeString(),
                    },
                ]);

                originalConsole.current[type](...args);
            };
        });

        return () => {
            types.forEach((type) => {
                console[type] = originalConsole.current[type];
            });
        };
    }, [enabled]);

    const clearLogs = () => setLogs([]);

    return {logs, clearLogs};
}
