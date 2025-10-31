// This file would typically be the actual html2canvas library
// Since we can't include the full library, here's a minimal integration wrapper

class HTML2CanvasWrapper {
    constructor() {
        this.initialized = false;
        this.init();
    }
    
    async init() {
        // Check if html2canvas is available
        if (typeof html2canvas === 'undefined') {
            console.warn('html2canvas not loaded, screenshots disabled');
            return false;
        }
        
        this.initialized = true;
        console.log('✅ html2canvas initialized');
        return true;
    }
    
    async captureElement(element = document.body, options = {}) {
        if (!this.initialized) {
            throw new Error('html2canvas not initialized');
        }
        
        const defaultOptions = {
            scale: 0.8,
            useCORS: true,
            allowTaint: true,
            logging: false,
            backgroundColor: '#ffffff'
        };
        
        const mergedOptions = { ...defaultOptions, ...options };
        
        try {
            const canvas = await html2canvas(element, mergedOptions);
            return canvas;
        } catch (error) {
            console.error('html2canvas capture failed:', error);
            throw error;
        }
    }
    
    async captureToDataURL(element = document.body, format = 'image/jpeg', quality = 0.7) {
        try {
            const canvas = await this.captureElement(element);
            return canvas.toDataURL(format, quality);
        } catch (error) {
            console.error('Failed to capture to DataURL:', error);
            return null;
        }
    }
}

// Global instance
window.html2canvasHelper = new HTML2CanvasWrapper();