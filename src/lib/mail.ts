import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

function getTransporter() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT);
    const hasAuth = Boolean(process.env.SMTP_USER && process.env.SMTP_PASS);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number.isNaN(port) ? 587 : port,
      secure: process.env.SMTP_SECURE === "1" || port === 465,
      ...(hasAuth ? { auth: { user: process.env.SMTP_USER!, pass: process.env.SMTP_PASS! } } : {}),
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
}

/** Sends the daily business report email. Returns the SMTP message id. */
export async function sendReportEmail(
  to: string,
  summary: {
    date: string;
    enquiries: { total: number; newCount: number; resolved: number; complaints: number };
    bookings: { total: number; repair: number; digital: number; received: number; processing: number; ready: number; completed: number };
    pendingTotal: number;
    reviews: { submitted: number; awaitingApproval: number };
    notifications: { sent: number; failed: number; skipped: number };
  },
) {
  const info = await getTransporter().sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject: `Daily report — ${summary.date}`,
    text: [
      `Daily business report for ${summary.date}`,
      `Enquiries: ${summary.enquiries.total} (new ${summary.enquiries.newCount}, resolved ${summary.enquiries.resolved}, complaints ${summary.enquiries.complaints})`,
      `New bookings: ${summary.bookings.total} (repair ${summary.bookings.repair}, digital ${summary.bookings.digital})`,
      `Open requests: ${summary.pendingTotal}`,
      `Reviews awaiting approval: ${summary.reviews.awaitingApproval}`,
      `Notifications: ${summary.notifications.sent} sent, ${summary.notifications.failed} failed, ${summary.notifications.skipped} skipped`,
    ].join("\n"),
  });
  return info.messageId;
}
