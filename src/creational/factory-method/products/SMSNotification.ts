import type { Notification } from "./Notification.js";

export class SMSNotification implements Notification {
    send(message: string): void {
        console.log(`SMS Notification: ${message}`);
    }
}