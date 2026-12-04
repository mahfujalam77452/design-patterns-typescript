import { NotificationCreator } from "./NotificationCreator.js";
import { PushNotification } from "../products/PushNotification.js";
import type { Notification } from "../products/Notification.js";

export class PushNotificationCreator extends NotificationCreator {
    public createNotification(): Notification {
        return new PushNotification();
    }
}