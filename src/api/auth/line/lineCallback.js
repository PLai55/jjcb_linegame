import apiService from '@/api/apiService';

export const lineCallback = async (
    lineCode,
    userDeviceId,
    userPlatform,
    currentHost,
    promotionLink
) => {
    const url = promotionLink
        ? `/member/authorize/line/token?code=${lineCode}&deviceID=${userDeviceId}&platform=${userPlatform}&domain=${currentHost}&promotionLink=${promotionLink}`
        : `/member/authorize/line/token?code=${lineCode}&deviceID=${userDeviceId}&platform=${userPlatform}&domain=${currentHost}`;

    return apiService.GET(url);
};
