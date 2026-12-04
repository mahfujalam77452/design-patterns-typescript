import type { Notification } from "./Notification.js";

export class PushNotification implements Notification {
    send(message: string): void {
        console.log(`Push Notification: ${message}`);
    }
}