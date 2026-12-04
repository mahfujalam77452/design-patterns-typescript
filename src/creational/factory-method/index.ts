import { EmailNotificationCreator } from "./creators/EmailNotificationCreator.js";
import { SMSNotificationCreator } from "./creators/SMSNotificationCreator.js";
import { PushNotificationCreator } from "./creators/PushNotificationCreator.js";

import { NotificationService } from "./services/NotificationService.js";

// Email Notification
const emailCreator = new EmailNotificationCreator();
const emailService = new NotificationService(emailCreator);

emailService.notify("Welcome to our application!");


console.log("----------------------------");


// SMS Notification
const smsCreator = new SMSNotificationCreator();
const smsService = new NotificationService(smsCreator);

smsService.notify("Your OTP is 123456");


console.log("----------------------------");


// Push Notification
const pushCreator = new PushNotificationCreator();
const pushService = new NotificationService(pushCreator);

pushService.notify("You have a new message");