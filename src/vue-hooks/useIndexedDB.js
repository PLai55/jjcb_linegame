import { ref, onMounted } from 'vue';

// // 用法範例
// const { init, add, get, remove, clear, storageInfo } = useIndexedDB('myDB', 1);
// // 初始化
// await init([{ name: 'users', keyPath: 'id' }]);

// // 新增
// await add('users', { id: 1, name: 'John' });

// // 讀取
// const user = await get('users', 1);

// // 查看空間
// console.log(`已用: ${storageInfo.value.usage} bytes`);
// console.log(`總額: ${storageInfo.value.quota} bytes`);

export function useIndexedDB(dbName, version = 1) {
    const db = ref(null);
    const storageInfo = ref({ usage: 0, quota: 0 });

    const init = async (stores) => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(dbName, version);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
                db.value = request.result;
                resolve(db.value);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                stores.forEach(({ name, keyPath }) => {
                    if (!db.objectStoreNames.contains(name)) {
                        db.createObjectStore(name, { keyPath });
                    }
                });
            };
        });
    };

    const add = async (storeName, data) => {
        console.log('INDEXEDDB Adding data:', data);

        if (!db.value) throw new Error('Database not initialized');
        return new Promise((resolve, reject) => {
            const transaction = db.value.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.add(data);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    };

    const get = async (storeName, key) => {
        if (!db.value) throw new Error('Database not initialized');
        return new Promise((resolve, reject) => {
            const transaction = db.value.transaction(storeName, 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.get(key);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    };

    const getAll = async (storeName) => {
        if (!db.value) throw new Error('Database not initialized');
        return new Promise((resolve, reject) => {
            const transaction = db.value.transaction(storeName, 'readonly');
            const store = transaction.objectStore(storeName);
            const request = store.getAll();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    };

    const remove = async (storeName, key) => {
        if (!db.value) throw new Error('Database not initialized');
        return new Promise((resolve, reject) => {
            const transaction = db.value.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.delete(key);

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    };

    const clear = async (storeName) => {
        if (!db.value) throw new Error('Database not initialized');
        return new Promise((resolve, reject) => {
            const transaction = db.value.transaction(storeName, 'readwrite');
            const store = transaction.objectStore(storeName);
            const request = store.clear();

            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
        });
    };

    const updateStorageInfo = async () => {
        if ('storage' in navigator && 'estimate' in navigator.storage) {
            const estimate = await navigator.storage.estimate();
            storageInfo.value = {
                usage: estimate.usage || 0,
                quota: estimate.quota || 0
            };
        }
    };

    onMounted(() => {
        updateStorageInfo();
    });

    return {
        init,
        add,
        get,
        getAll,
        remove,
        clear,
        storageInfo,
        updateStorageInfo
    };
}
