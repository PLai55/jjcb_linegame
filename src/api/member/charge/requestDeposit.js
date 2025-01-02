import apiService from '@/api/apiService';

export const requestDeposit = async (serviceID, amount, token) => {
    const url = '/payment/deposit';
    const data = {
        serviceID: serviceID,
        amount: amount
    };
    const headers = {
        Authorization: `Bearer ${token}`
    };

    return apiService.POST(url, data, headers);
};
