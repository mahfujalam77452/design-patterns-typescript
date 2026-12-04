import type { Notification } from "./Notification.js";

export class EmailNotification implements Notification {
    send(message: string): void {
        console.log(`Email Notification: ${message}`);
    }
}