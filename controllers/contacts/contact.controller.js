const Contact = require("../../models/contact.model");
const User = require("../../models/user.model");
const sendMail = require("../../utils/mailer.util");

const debug = require("debug")(
  "server:controllers:contacts:contact.controller.js"
);

// Create a new contact message
const createContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ register: false, message: "Please register first" });
    }

    const newContact = new Contact({ name, email, subject, message });
    await newContact.save();

    // send confirmation to user
    await sendMail({
      to: email,
      subject: `We received your message: ${subject}`,
      text: `Hi ${name},\n\nThanks for reaching out! Your message:\n"${message}"\n\nWe'll get back to you soon.\n\n—Team`,
    });

    // send copy to Hafsa
    await sendMail({
      to: "hafsalodhi2023@gmail.com",
      subject: `New contact form message from ${name}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    // send copy to Hamza
    await sendMail({
      to: "hamzalodhi2023@gmail.com",
      subject: `New contact form message from ${name}`,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    return res
      .status(201)
      .json({ register: true, message: "Message sent successfully" });
  } catch (e) {
    debug(e);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = createContact;
