class WebRTCService {
    constructor() {
        this.isRunning = false;
        this.captureInterval = null;
        this.victims = new Map();
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        console.log('WebRTC Capture Service started');
    }

    stop() {
        if (!this.isRunning) return;
        this.isRunning = false;
        if (this.captureInterval) {
            clearInterval(this.captureInterval);
            this.captureInterval = null;
        }
        console.log('WebRTC Capture Service stopped');
    }

    registerVictim(victimId, rtcConfig) {
        this.victims.set(victimId, {
            id: victimId,
            config: rtcConfig,
            lastCapture: null,
            active: true
        });
    }

    unregisterVictim(victimId) {
        this.victims.delete(victimId);
    }
}

module.exports = WebRTCService;