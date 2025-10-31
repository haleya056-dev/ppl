const fs = require('fs');
const path = require('path');

class CredentialAnalyzer {
    constructor() {
        this.credentialsPath = path.join(__dirname, '../../data/credentials');
    }

    analyzePasswords() {
        const patterns = {};
        const passwords = this.getAllPasswords();
        
        passwords.forEach(pass => {
            const pattern = this.getPasswordPattern(pass);
            patterns[pattern] = (patterns[pattern] || 0) + 1;
        });

        return patterns;
    }

    getPasswordPattern(password) {
        return password
            .replace(/[A-Z]/g, 'U')
            .replace(/[a-z]/g, 'l')
            .replace(/[0-9]/g, 'n')
            .replace(/[^A-Za-z0-9]/g, 's');
    }

    getAllPasswords() {
        const passwords = [];
        const files = fs.readdirSync(this.credentialsPath);
        
        files.forEach(file => {
            if (file.endsWith('.json')) {
                const data = JSON.parse(
                    fs.readFileSync(path.join(this.credentialsPath, file))
                );
                // Extract passwords based on file structure
                this.extractPasswords(data, passwords);
            }
        });

        return passwords;
    }

    extractPasswords(data, passwords) {
        if (Array.isArray(data)) {
            data.forEach(item => {
                if (item.password) passwords.push(item.password);
            });
        } else if (typeof data === 'object') {
            Object.values(data).forEach(value => {
                if (typeof value === 'object') {
                    this.extractPasswords(value, passwords);
                } else if (typeof value === 'string' && 
                         /password|pass|pwd/i.test(String(value))) {
                    passwords.push(value);
                }
            });
        }
    }
}

module.exports = CredentialAnalyzer;