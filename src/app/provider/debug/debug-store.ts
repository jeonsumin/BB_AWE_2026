// ===============================
// debug-store.ts
// 기존 로그 기능 + error/network/breadcrumb 저장 + bug report 생성
// ===============================

class DebugStore {
    logs: any[] = [];
    errors: any[] = [];
    networks: any[] = [];
    breadcrumbs: any[] = [];

    listeners = new Set<any>();

    maxLogs = 300;
    maxBreadcrumbs = 40;

    sessionId = crypto.randomUUID();

    subscribe(listener: any) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach((l: any) => l(this.logs));
    }

    addLog(log: any) {
        this.logs = [...this.logs.slice(-this.maxLogs), log];
        this.notify(); // 🔥 floating view 유지 핵심
    }

    addError(error: any) {
        this.errors.push(error);
        this.addLog({
            type: 'error',
            message: [error.message],
            time: new Date().toLocaleTimeString(),
        });
    }

    addNetwork(net: any) {
        this.networks.push(net);

        this.addLog({
            type: 'network',
            message: net,
            time: new Date().toLocaleTimeString(),
        });
    }

    leaveBreadcrumb(action: string) {
        this.breadcrumbs.push({
            action,
            time: Date.now(),
        });

        this.breadcrumbs = this.breadcrumbs.slice(-this.maxBreadcrumbs);

        this.addLog({
            type: 'breadcrumb',
            message: action,
            time: new Date().toLocaleTimeString(),
        });
    }

    clear() {
        this.logs = [];
        this.notify();
    }

    createBugReport() {
        return {
            sessionId: this.sessionId,
            timestamp: Date.now(),

            lastError: this.errors[-1],
            recentNetworks: this.networks.slice(-10),
            breadcrumbs: this.breadcrumbs,

            env: {
                userAgent: navigator.userAgent,
                url: location.href,
                viewport: `${window.innerWidth}x${window.innerHeight}`,
            },
        };
    }

    sendBugReport() {
        /**
         * TODO: 로그 수집 API 구현 후 활성화
         *      어떤 버그인지 내용 추가할 수 있게 수정
        const report = this.createBugReport();

        try {

            navigator.sendBeacon(
                '/api/report-bug',
                JSON.stringify(report)
            );

            this.addLog({
                type: 'bug-report',
                message: 'Bug report sent',
                time: new Date().toLocaleTimeString(),
            });
        } catch (e) {
            this.addLog({
                type: 'error',
                message: ['Bug report failed', e],
                time: new Date().toLocaleTimeString(),
            });
        }
        */
    }
}

export const debugStore = new DebugStore();

