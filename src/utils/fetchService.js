import { showReminder } from '@/components/play-now/popup/popupService';
import { useUserInfoStore } from '@/stores/useUserInfoStore';
import constant from '@/utils/constant';
import axios from 'axios';

const fetchService = axios.create({
    baseURL: '/api/v1'
});

fetchService.interceptors.request.use((config) => {
    const uStore = useUserInfoStore();
    const token = uStore.officialProfile.token;
    if (token) {
        config.headers['pToken'] = token;
    }
    return config;
});

fetchService.interceptors.response.use(
    (response) => response,
    (error) => {
        const uStore = useUserInfoStore();
        // 重複登入
        if (
            error.response &&
            error.response.data.code === constant.ResponseCode.ErrorCodeErrorJWT
        ) {
            uStore.isDuplicateLogin = true;
            console.error('重複登入');
        }

        if (error.status === constant.ResponseCode.ErrorCodeManyRequest) {
            showReminder(
                constant.ErrorCodeMessage[
                    constant.ResponseCode.ErrorCodeManyRequest
                ]
            );
        }

        if (
            error.response.data.code ===
            constant.ResponseCode.ErrorCodeAccountDisabled
        ) {
            showReminder(constant.ErrorCodeMessage[error.response.data.code]);
        }
        return Promise.reject(error);
    }
);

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
