import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.NEXT_PUBLIC_SENDGRID_API);

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { fullName, email, phone, message } = req.body;

    const content = {
      to: 'mike@vault721.io',
      from: 'mike@vault721.io',
      subject: 'New Contact Form Submission',
      text: `Name: ${fullName}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
      html: `<p>Name: ${fullName}</p><p>Email: ${email}</p><p>Phone: ${phone}</p><p>Message: ${message}</p>`
    };

    try {
      await sgMail.send(content);
      res.status(200).send('Message sent successfully.');
    } catch (error) {
      console.error('Error sending email', error);
      res.status(500).send('Error sending email.');
    }
  } else {
    res.status(405).end(); // Method Not Allowed
  }
}