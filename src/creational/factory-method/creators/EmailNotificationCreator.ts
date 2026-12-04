import { NotificationCreator } from "./NotificationCreator.js";
import { EmailNotification } from "../products/EmailNotification.js";
import type { Notification } from "../products/Notification.js";

export class EmailNotificationCreator extends NotificationCreator {
    public createNotification(): Notification {
        return new EmailNotification();
    }
}