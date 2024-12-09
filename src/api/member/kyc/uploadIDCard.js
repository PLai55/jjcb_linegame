import apiService from '@/api/apiService';
const url = '/file/file/upload';

const uploadIDCardFront = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'memberIDCardFront');

    const headers = {
        Authorization: `Bearer ${token}`,
        ContentType: 'multipart/form-data'
    };

    return apiService.POST(url, formData, headers);
};

const uploadIDCardBack = async (file, token) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'memberIDCardBack');

    const headers = {
        Authorization: `Bearer ${token}`,
        ContentType: 'multipart/form-data'
    };

    return apiService.POST(url, formData, headers);
};

export { uploadIDCardBack, uploadIDCardFront };
