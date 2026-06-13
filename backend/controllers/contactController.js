const Contact = require('../models/Contact');
const { sendContactAcknowledgement } = require('../utils/emailService');

/**
 * POST /api/contact
 */
exports.submitContact = async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);

    // Send acknowledgement email (non-blocking)
    if (contact.email) {
      sendContactAcknowledgement({
        email: contact.email,
        name: contact.name,
        subject: contact.subject,
      }).catch((err) => console.error('Contact email error:', err.message));
    }

    res.status(201).json({
      success: true,
      message: 'Thank you! We\'ll get back to you within 24 hours.',
      data: contact,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/contact (admin)
 */
exports.getAllContacts = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = status ? { status } : {};

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Contact.countDocuments(query);

    res.json({
      success: true,
      count: contacts.length,
      total,
      data: contacts,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/contact/:id/status
 */
exports.updateContactStatus = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, adminNotes: req.body.notes, respondedAt: new Date() },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }

    res.json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};
