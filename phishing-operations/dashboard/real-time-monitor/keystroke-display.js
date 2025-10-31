class KeystrokeMonitor {
    constructor(victimId) {
        this.victimId = victimId;
        this.keystrokes = [];
    }

    addKeystroke(key) {
        this.keystrokes.push({
            key,
            timestamp: new Date().toISOString()
        });
    }

    exportData() {
        return {
            victimId: this.victimId,
            keystrokes: this.keystrokes
        };
    }
}

module.exports = KeystrokeMonitor;