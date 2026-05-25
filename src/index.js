export default class Storage {
    constructor(prefix = 'app_', storage = 'localStorage') {
        this.storage = this._selectStorage(storage);
        this.prefix = prefix;
    }

    _selectStorage(storage) {
        switch (storage) {
            case 'localStorage':
                return localStorage;
            case 'sessionStorage':
                return sessionStorage;
            default:
                return localStorage;
        }
    }

    _key(name) {
        return `${this.prefix}${name}`
    }

    get(key) {
        const row = this.storage.getItem(this._key(key))
        if (row == null) {
            console.error('По этому ключу ничего не найдено ' + key)
            return;
        }
        const data = JSON.parse(row);
        if (data.value == null ) {
            console.warn('Нет данных')
            return;
        }
        if (data.ttl != null && Date.now() - data.timestamp <= data.ttl){
            this.remove(key)
            return;
        }
        return data.value;
    }

    set(key, value, ttl = null) {
        const data = {
            value,
            timestamp: Date.now(),
            ttl
        }
        this.storage.setItem(this._key(key), JSON.stringify(data))
    }

    remove(key) {
        this.storage.removeItem(this._key(key))
    }

    clear() {
        for (let i = 0; i < this.storage.length; i++) {
            const key = this.storage.key(i);
            if (key && key.startsWith(this.prefix)) {
                localStorage.removeItem(this._key(key));
            }
        }
    }
}