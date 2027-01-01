/** Sends email through the SMTP server in SMTP_URL, such as smtps://user:password@smtp.example.com. */
export const canMail = () => Boolean(process.env.SMTP_URL && process.env.MAIL_FROM);

export async function sendResetLink({ name, email }, link, minutes) {
  // Loaded when first needed, so the server also runs where no email is set up.
  const { createTransport } = await import('nodemailer');
  await createTransport(process.env.SMTP_URL).sendMail({
    from: process.env.MAIL_FROM,
    to: { name, address: email },
    subject: 'Reset your SkillFort password',
    text: `Hello ${name},\n\nChoose a new password for your SkillFort account here:\n${link}\n\nThe link works once, for ${minutes} minutes. If you did not ask for it, ignore this email. Your password stays the same.\n\nSkillFort`,
  });
}
