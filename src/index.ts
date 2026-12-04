import { UserService } from "./users/UserService.js";
import { EmailService } from "./notifications/EmailService.js";
import { ReportService } from "./reports/ReportService.js";

const userService = new UserService();
const emailService = new EmailService();
const reportService = new ReportService();

// Create user
userService.createUser(
    "Mahfuj",
    "mahfuj@example.com"
);

// Send welcome email
emailService.sendWelcomeEmail(
    "mahfuj@example.com"
);

// Generate report
reportService.generateRegistrationReport(
    "Mahfuj"
);