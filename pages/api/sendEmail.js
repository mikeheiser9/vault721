import sgMail from '@sendgrid/mail';

const apiKey =
  process.env.SENDGRID_API_KEY || process.env.NEXT_PUBLIC_SENDGRID_API;
if (apiKey) {
  sgMail.setApiKey(apiKey);
}

export default async function handler(req, res) {
  if (!apiKey) {
    return res.status(500).send('SendGrid is not configured.');
  }
  if (req.method === 'POST') {
    const { fullName, email, phone, message } = req.body;

    const content = {
      to: 'mike@vault721.io',
      from: 'mike@vault721.io',
      subject: 'New Contact Form Submission',
      text: `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
      html: `<p>Name: ${fullName}</p><p>Email: ${email}</p><p>Phone: ${phone}</p><p>Message: ${message}</p>`,
    };

    try {
      await sgMail.send(content);
      res.status(200).send('Message sent successfully.');
    } catch (error) {
      console.error('Error sending email', error);
      res.status(500).send('Error sending email.');
    }
  } else {
    res.status(405).end();
  }
}
