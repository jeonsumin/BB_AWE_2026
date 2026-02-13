class DebugStore {
    logs: any[] = [];
    listeners = new Set();
    maxLogs = 300;

    subscribe(listener: any) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((l: any) => l(this.logs));
    }

    addLog(log: any) {
        this.logs = [...this.logs.slice(-this.maxLogs), log];
        this.notify();
    }

    clear() {
        this.logs = [];
        this.notify();
    }
}

export const debugStore = new DebugStore();