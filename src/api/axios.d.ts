import 'axios';

declare module 'axios' {
    export interface AxiosInstance {
        GET: (url: string, customHeaders?: object) => Promise<any>;
        POST: (url: string, data?: object, customHeaders?: object) => Promise<any>;
        PUT: (url: string, data?: object, customHeaders?: object) => Promise<any>;
        DELETE: (url: string, customHeaders?: object) => Promise<any>;
    }
}
