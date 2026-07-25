import { Router } from 'express';
import {
  Contact,
  Subscriber,
  FundraiserApplication,
  Referral,
  Campaign,
  Donation
} from '../models/index.js';

const router = Router();

/* POST /api/contact */
router.post('/contact', async (req, res) => {
  try {
    const { firstName, lastName, email, phone, message } = req.body;
    if (!firstName || !email || !message) {
      return res.status(400).json({ message: 'firstName, email and message are required' });
    }
    await Contact.create({ firstName, lastName, email, phone, message });
    res.status(201).json({ message: 'Thank you! Your message has been sent.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* POST /api/newsletter */
router.post('/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) return res.json({ message: 'You are already subscribed!' });
    await Subscriber.create({ email });
    res.status(201).json({ message: 'Thank you for subscribing!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* POST /api/fundraisers — become-a-fundraiser wizard submission */
router.post('/fundraisers', async (req, res) => {
  try {
    const { firstName, email } = req.body;
    if (!firstName || !email) {
      return res.status(400).json({ message: 'firstName and email are required' });
    }
    const application = await FundraiserApplication.create(req.body);
    res.status(201).json({
      message: 'Application received! Our team will contact you shortly.',
      application
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* POST /api/referrals — refer a friend */
router.post('/referrals', async (req, res) => {
  try {
    const { name, email, phone, campaign } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    await Referral.create({ name, email, phone, campaign: campaign || null });
    res.status(201).json({ message: 'Thanks! We will reach out to your friend.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* GET /api/stats — homepage counters */
router.get('/stats', async (_req, res) => {
  try {
    const [campaigns, completed, donationAgg, supporters] = await Promise.all([
      Campaign.countDocuments(),
      Campaign.countDocuments({ status: 'completed' }),
      Donation.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]),
      Donation.countDocuments()
    ]);
    res.json({
      campaigns,
      completedProjects: completed,
      totalDonations: donationAgg[0]?.total || 0,
      supporters
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
