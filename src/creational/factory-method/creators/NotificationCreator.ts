import type { Notification } from "../products/Notification.js";

export abstract class NotificationCreator {
    public abstract createNotification(): Notification;

    public sendNotification(message: string): void {
        const notification = this.createNotification();

        notification.send(message);
    }
}