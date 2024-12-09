// 用法範例
// initial key 時，請用解構赋值的方式取得 data
// const { data: myKey } = useLocalStorage('my_key', defaultValue);
// myKey.value = newValue;

// 刪除全部 localStorage
// useLocalStorage.clearAll();

// 刪除特定 key 的 localStorage
// useLocalStorage.delete('my_key');

// 讀取特定 key 的 localStorage
// const myKey = useLocalStorage.read('my_key');

// 覆寫特定 key 的 localStorage
// useLocalStorage.write('my_key', newValue);

import { ref, watch } from 'vue';

export function useLocalStorage(key, defaultValue) {
    const storedValue = localStorage.getItem(key);
    const data = ref(storedValue ? JSON.parse(storedValue) : defaultValue);

    watch(
        data,
        (newValue) => {
            if (newValue === null || newValue === undefined) {
                localStorage.removeItem(key);
            } else {
                localStorage.setItem(key, JSON.stringify(newValue));
            }
        },
        { deep: true }
    );

    return { data };
    // const handler = {
    //     get(target, prop) {
    //         if (prop === 'value') {
    //             throw new Error(
    //                 'useLocalStorage 錯誤: 請用解構赋值的方式取得 data, 請勿直接取得 value'
    //             );
    //         }
    //         return target[prop];
    //     },
    //     set(target, prop, value) {
    //         if (prop === 'value') {
    //             throw new Error(
    //                 'useLocalStorage 錯誤: 請用解構赋值的方式取得 data, 請勿直接取得 value'
    //             );
    //         }
    //         target[prop] = value;
    //         return true;
    //     }
    // };

    // const proxy = new Proxy(
    //     {
    //         data
    //     },
    //     handler
    // );

    // return proxy;
}

useLocalStorage.clearAll = function () {
    localStorage.clear();
};

useLocalStorage.delete = function (key) {
    localStorage.removeItem(key);
};

useLocalStorage.read = function (key) {
    const value = localStorage.getItem(key);
    if (value === null) {
        throw new Error(`useLocalStorage 錯誤: key "${key}" 不存在`);
    }
    return JSON.parse(value);
};

useLocalStorage.write = function (key, value) {
    if (value === null || value === undefined) {
        localStorage.removeItem(key);
    } else {
        localStorage.setItem(key, JSON.stringify(value));
    }
};
