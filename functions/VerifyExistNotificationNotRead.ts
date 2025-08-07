import { NotificationType } from '../Types/NotificationType';
export const VerifyExistNotificationNotRead = (Notification:NotificationType[])=>{
    if(Notification.findIndex((u)=>u.IsRead === 0) === -1) {
        return false;
    }
    return true;
};
