
import { useState } from 'react';

export default function DebugPanel({ logs, onClear, onReport }: any) {
    const [open, setOpen] = useState(false);

    return (
        <>
            <div
                onClick={() => setOpen(!open)}
                style={{
                    position: 'fixed',
                    bottom: 20,
                    right: 20,
                    width: 55,
                    height: 55,
                    borderRadius: '50%',
                    background: '#ff4757',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 99999,
                    fontWeight: 'bold',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
                }}
            >
                DBG
            </div>

            {open && (
                <div
                    style={{
                        position: 'fixed',
                        bottom: 90,
                        left: 10,
                        right: 10,
                        maxHeight: '60%',
                        background: '#0b0b0b',
                        color: '#00ff9c',
                        padding: 12,
                        borderRadius: 12,
                        overflow: 'auto',
                        zIndex: 99999,
                        fontSize: 12,
                    }}
                >

                    <div className={"flex gap-2"}>
                        <button onClick={onClear} className={"bg-blue-300 text-foreground font-bold rounded-xs px-5"}>Clear</button>
                        <button
                            onClick={onReport}
                            className={"bg-[#ffa502] text-black rounded-xs px-5 font-bold"}
                        >
                            🚨 버그 신고 보내기
                        </button>
                    </div>

                    {logs.map((log: any, i: number) => (
                        <div key={i} style={{ marginTop: 8 }}>
                            <b>[{log.type}]</b> {log.time}
                            <pre>{JSON.stringify(log.message, null, 2)}</pre>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}