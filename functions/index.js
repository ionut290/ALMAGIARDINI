const { initializeApp } = require('firebase-admin/app');
const { FieldValue } = require('firebase-admin/firestore');
const { defineSecret } = require('firebase-functions/params');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const logger = require('firebase-functions/logger');
const nodemailer = require('nodemailer');

initializeApp();
const gmailAppPassword = defineSecret('ALMAGIARDINI_GMAIL_APP_PASSWORD');
const sender = 'almagiardiniweb@gmail.com';

exports.sendRequestEmail = onDocumentCreated({
  document: 'mail/{mailId}',
  region: 'europe-west1',
  secrets: [gmailAppPassword],
}, async (event) => {
  const snapshot = event.data;
  if (!snapshot) return;
  const mail = snapshot.data();
  const to = typeof mail.to === 'string' ? mail.to.trim() : '';
  const subject = typeof mail.message?.subject === 'string' ? mail.message.subject.trim() : '';
  const text = typeof mail.message?.text === 'string' ? mail.message.text : '';
  if (!to || !subject || !text || text.length > 6000) {
    await snapshot.ref.update({ status: 'failed', error: 'Dati e-mail incompleti', failedAt: FieldValue.serverTimestamp() });
    logger.warn('Richiesta e-mail non valida', { mailId: event.params.mailId });
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: sender, pass: gmailAppPassword.value() },
    });
    const result = await transporter.sendMail({
      from: `ALMAGIARDINI <${sender}>`,
      to,
      subject: subject.slice(0, 180),
      text,
    });
    await snapshot.ref.update({
      status: 'sent',
      sentAt: FieldValue.serverTimestamp(),
      providerMessageId: result.messageId || null,
    });
  } catch (error) {
    await snapshot.ref.update({
      status: 'failed',
      error: String(error?.message || 'Invio non riuscito').slice(0, 300),
      failedAt: FieldValue.serverTimestamp(),
    });
    logger.error('Invio e-mail ALMAGIARDINI non riuscito', { mailId: event.params.mailId });
  }
});
