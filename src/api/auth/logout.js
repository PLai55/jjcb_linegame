import apiService from '@/api/apiService';

// const logout = async (token) => {
const logout = async () => {
    const url = '/member/authorize/logout';
    // 先不帶 header，401 之後直接強制導向登入頁，待後續確認是否需要帶 token
    // const headers = {
    //     Authorization: `Bearer ${token}`
    // };

    return apiService.POST(url, {}, {});
};

export default logout;
