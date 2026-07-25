import { Router } from 'express';
import { Campaign, Donation, Comment } from '../models/index.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (req, res) => {
  try {
    const { category, search, sort = 'newest', featured, status } = req.query;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(24, parseInt(req.query.limit) || 6);

    const query = {};
    if (category && category !== 'All') query.category = new RegExp(`^${category}$`, 'i');
    if (featured === 'true') query.featured = true;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { excerpt: new RegExp(search, 'i') },
        { tags: new RegExp(search, 'i') }
      ];
    }

    const total = await Campaign.countDocuments(query);
    const campaigns = await Campaign.find(query)
      .sort({ createdAt: sort === 'oldest' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ campaigns, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/categories', async (_req, res) => {
  try {
    const stats = await Campaign.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    res.json(stats.map((s) => ({ name: s._id, count: s.count })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/success-stories', async (_req, res) => {
  try {
    const stories = await Campaign.find({ status: 'completed' }).sort({ totalFunded: -1 }).limit(6);
    res.json(stories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const byId = id.match(/^[0-9a-fA-F]{24}$/);
    const campaign = byId ? await Campaign.findById(id) : await Campaign.findOne({ slug: id });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found' });

    const [topDonors, comments] = await Promise.all([
      Donation.find({ campaign: campaign._id }).sort({ amount: -1 }).limit(4),
      Comment.find({ campaign: campaign._id }).sort({ createdAt: 1 })
    ]);

    res.json({ campaign, topDonors, comments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, excerpt, story, category, image, goalAmount, endDate } = req.body;
    if (!title || !category || !goalAmount || !endDate) {
      return res.status(400).json({ message: 'title, category, goalAmount and endDate are required' });
    }
    const campaign = await Campaign.create({
      title,
      excerpt,
      story,
      category,
      image: image || '/images/project-pic1.jpg',
      goalAmount,
      endDate,
      creator: {
        user: req.user._id,
        name: req.user.name,
        avatar: req.user.avatar
      }
    });
    res.status(201).json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/donations', async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) return res.status(404).json({ message: 'Campaign not found' });

    const { name, email, phone, address, pancard, amount } = req.body;
    const value = Number(amount);
    if (!name || !email || !value || value < 1) {
      return res.status(400).json({ message: 'name, email and a positive amount are required' });
    }

    const donation = await Donation.create({
      campaign: campaign._id,
      name,
      email,
      phone,
      address,
      pancard,
      amount: value
    });

    campaign.raisedAmount += value;
    campaign.supporters += 1;
    await campaign.save();

    res.status(201).json({ donation, campaign });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/comments', async (req, res) => {
  try {
    const campaign = await Campaign.findById(req.params.id);
    if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
    const { name, email, content, parent } = req.body;
    if (!name || !email || !content) {
      return res.status(400).json({ message: 'name, email and content are required' });
    }
    const comment = await Comment.create({
      campaign: campaign._id,
      name,
      email,
      content,
      parent: parent || null
    });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
