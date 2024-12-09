import apiService from '@/api/apiService';

export const verifyPhone = async (
    phone,
    idCardFrontUrl,
    idCardBackUrl,
    ID,
    token
) => {
    const url = '/member/member/bank/phone';
    const data = {
        phone,
        idCardFront: idCardFrontUrl,
        idCardBack: idCardBackUrl,
        idCardNo: ID
    };

    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
