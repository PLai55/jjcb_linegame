import { useUserInfoStore } from '@/stores/useUserInfoStore';
import { useAuthStore } from '@/stores/useAuthStore';
import constant from '@/utils/constant';
import axios from 'axios';

const fetchService = axios.create({
    baseURL: '/goapi'
});

fetchService.interceptors.request.use((config) => {
    // const uStore = useUserInfoStore();
    // const token = uStore.officialProfile.token;
    const authStore = useAuthStore();
    const token = authStore.token;
    console.log('token', `${token}`);
    if (token) {
        config.headers['pToken'] = token;
    }
    return config;
});

fetchService.interceptors.response.use((response) => {
    const { code } = response.data;

    if (code === constant.responseCode.Success) {
        return response; // 成功直接返回
    }

    // 其他情況下根據回應碼處理
    switch (code) {
        case constant.responseCode.ErrorJWT:
            console.error('JWT 錯誤，請重新登入');
            break;
        case constant.responseCode.ErrorPermission:
            console.error('權限不足');
            break;
        default:
            console.error('未知錯誤');
    }

    return Promise.reject(new Error(`Response Code: ${code}`));
});

/**
 * 通用請求方法
 * @param {string} method - HTTP 方法（GET、POST、PUT、DELETE 等）
 * @param {string} url - 請求的 URL
 * @param {object} data - 請求的數據
 * @param {object} customHeaders - 自定義標頭
 * @returns {Promise} - 返回的數據
 */
fetchService.request = async function (
    method,
    url,
    data = {},
    customHeaders = {}
) {
    try {
        const response = await this({
            method,
            url,
            data,
            headers: {
                Authorization: customHeaders.Authorization
                    ? customHeaders.Authorization
                    : '',
                'Content-Type': customHeaders.ContentType
                    ? customHeaders.ContentType
                    : 'application/json'
            }
        });

        return response.data;
    } catch (error) {
        if (error.response && error.response.status === 401) {
            console.error(
                `${method.toUpperCase()} ${url} API Error 401: Unauthorized`
            );
            // API 401 皆強制登出，導向登入頁
            console.log('loign-error');
            //window.location.href = '/play-now/login';
        } else if (error.response && error.response.status === 413) {
            console.error(
                `${method.toUpperCase()} ${url} API Error 413: Payload Too Large`
            );
            throw error;
        } else {
            console.error(`${method.toUpperCase()} ${url} API Error:`, error);
            throw error;
        }
    }
};

/**
 * 創建 HTTP 方法函數
 * @param {string} method - HTTP 方法（GET、POST、PUT、DELETE 等）
 * @returns {function} - 對應的 HTTP 方法函數
 */
function createHttpMethod(method) {
    return function (url, dataOrHeaders = {}, customHeaders = {}) {
        const data = ['post', 'put'].includes(method) ? dataOrHeaders : {};
        const headers = { ...customHeaders };
        const params = ['get', 'delete'].includes(method) ? dataOrHeaders : {};

        return fetchService.request(method, url, data, {
            ...headers,
            ...params
        });
    };
}

// 定義各種 HTTP 方法
fetchService.GET = createHttpMethod('get');
fetchService.POST = createHttpMethod('post');
fetchService.PUT = createHttpMethod('put');
fetchService.DELETE = createHttpMethod('delete');

export default fetchService;
