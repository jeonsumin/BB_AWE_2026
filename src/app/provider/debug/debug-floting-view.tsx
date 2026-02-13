import { useState } from "react";
import { useDebug } from "./useDebug";

export default function DebugFloatingView() {
    const [open, setOpen] = useState(false);
    const { store, reportBug } = useDebug();

    return (
        <>
            <div
                onClick={() => setOpen(!open)}
                style={{
                    position: "fixed",
                    bottom: 20,
                    right: 20,
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    background: "red",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 99999,
                    fontWeight: "bold",
                }}
            >
                BUG
            </div>

            {open && (
                <div
                    style={{
                        position: "fixed",
                        bottom: 100,
                        left: 10,
                        right: 10,
                        maxHeight: "60%",
                        overflow: "auto",
                        background: "#111",
                        color: "#00ff9c",
                        padding: 12,
                        borderRadius: 12,
                        zIndex: 99999,
                    }}
                >
                    <h3>Last Error</h3>
                    <pre>
            {JSON.stringify(store.errors.at(-1), null, 2)}
          </pre>

                    <button onClick={reportBug}>
                        🚨 버그 신고 보내기
                    </button>
                </div>
            )}
        </>
    );
}
