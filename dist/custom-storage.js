class $e77feb0aa7cafcbf$export$9f5abbff6b750a66 {
    constructor(prefix = 'app_', storage = 'localStorage'){
        this.storage = this._selectStorage(storage);
        this.prefix = prefix;
    }
    _selectStorage(storage) {
        switch(storage){
            case 'localStorage':
                return localStorage;
            case 'sessionStorage':
                return sessionStorage;
            default:
                return localStorage;
        }
    }
    _key(name) {
        return `${this.prefix}${name}`;
    }
    get(key) {
        const row = this.storage.getItem(this._key(key));
        if (row == null) {
            console.error("\u041F\u043E \u044D\u0442\u043E\u043C\u0443 \u043A\u043B\u044E\u0447\u0443 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E " + key);
            return;
        }
        const data = JSON.parse(row);
        if (data.value == null) {
            console.warn("\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445");
            return;
        }
        if (data.ttl != null && Date.now() - data.timestamp > data.ttl) {
            this.remove(key);
            return;
        }
        return data.value;
    }
    set(key, value, ttl = null) {
        const data = {
            value: value,
            timestamp: Date.now(),
            ttl: ttl
        };
        this.storage.setItem(this._key(key), JSON.stringify(data));
    }
    remove(key) {
        this.storage.removeItem(this._key(key));
    }
    clear() {
        for(let i = 0; i < this.storage.length; i++){
            const key = this.storage.key(i);
            if (key && key.startsWith(this.prefix)) localStorage.removeItem(this._key(key));
        }
    }
}


export {$e77feb0aa7cafcbf$export$9f5abbff6b750a66 as CustomStorage};
//# sourceMappingURL=custom-storage.js.map
