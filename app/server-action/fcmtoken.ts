import { privateRequest } from './request'
export const saveFcmToken = async (token: string, userId: string) => {
    return privateRequest.patch(`/user/${userId}`, {
        fcmToken: token
    });
};
