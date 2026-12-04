import { NotificationCreator } from "./NotificationCreator.js";
import { SMSNotification } from "../products/SMSNotification.js";
import type { Notification } from "../products/Notification.js";

export class SMSNotificationCreator extends NotificationCreator {
    public createNotification(): Notification {
        return new SMSNotification();
    }
}