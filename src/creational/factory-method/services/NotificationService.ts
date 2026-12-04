import type { NotificationCreator } from "../creators/NotificationCreator.js";

export class NotificationService {
    constructor(
        private notificationCreator: NotificationCreator
    ) {}

    public notify(message: string): void {
        this.notificationCreator.sendNotification(message);
    }
}