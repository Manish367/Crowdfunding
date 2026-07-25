import mongoose from 'mongoose';

const { Schema, model } = mongoose;

/* ------------------------------- User ---------------------------------- */
const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    avatar: { type: String, default: '/images/avatar-avatar1.jpg' },
    role: { type: String, enum: ['user', 'fundraiser', 'admin'], default: 'user' }
  },
  { timestamps: true }
);
export const User = model('User', userSchema);

/* ----------------------------- Campaign -------------------------------- */
const campaignSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    excerpt: { type: String, default: '' },
    story: { type: String, default: '' },
    category: { type: String, required: true, index: true },
    tags: [{ type: String }],
    image: { type: String, required: true },
    gallery: [{ type: String }],
    goalAmount: { type: Number, required: true, min: 1 },
    raisedAmount: { type: Number, default: 0 },
    supporters: { type: Number, default: 0 },
    endDate: { type: Date, required: true },
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ['active', 'completed', 'draft'], default: 'active' },
    totalFunded: { type: Number, default: 0 }, // for success stories
    creator: {
      user: { type: Schema.Types.ObjectId, ref: 'User' },
      name: { type: String, required: true },
      avatar: { type: String, default: '/images/avatar-avatar1.jpg' },
      location: { type: String, default: '' },
      rating: { type: Number, default: 3 },
      campaigns: { type: Number, default: 1 }
    },
    team: [
      {
        name: String,
        avatar: String
      }
    ]
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

campaignSchema.virtual('percent').get(function () {
  if (!this.goalAmount) return 0;
  return Math.min(100, Math.round((this.raisedAmount / this.goalAmount) * 100));
});

campaignSchema.virtual('daysLeft').get(function () {
  if (!this.endDate) return 0;
  const diff = Math.ceil((this.endDate.getTime() - Date.now()) / 86400000);
  return Math.max(0, diff);
});

campaignSchema.pre('validate', function (next) {
  if (!this.slug && this.title) {
    this.slug =
      this.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Math.random().toString(36).slice(2, 7);
  }
  next();
});
export const Campaign = model('Campaign', campaignSchema);

/* ----------------------------- Donation -------------------------------- */
const donationSchema = new Schema(
  {
    campaign: { type: Schema.Types.ObjectId, ref: 'Campaign', index: true },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    pancard: { type: String, default: '' },
    amount: { type: Number, required: true, min: 1 },
    avatar: { type: String, default: '/images/avatar-avatar5.jpg' }
  },
  { timestamps: true }
);
export const Donation = model('Donation', donationSchema);

/* ------------------------------ Comment -------------------------------- */
const commentSchema = new Schema(
  {
    campaign: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true, index: true },
    parent: { type: Schema.Types.ObjectId, ref: 'Comment', default: null },
    name: { type: String, required: true },
    email: { type: String, required: true },
    content: { type: String, required: true },
    avatar: { type: String, default: '/images/avatar-avatar1.jpg' }
  },
  { timestamps: true }
);
export const Comment = model('Comment', commentSchema);

/* ------------------------------ Contact -------------------------------- */
const contactSchema = new Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, default: '' },
    email: { type: String, required: true },
    phone: { type: String, default: '' },
    message: { type: String, required: true }
  },
  { timestamps: true }
);
export const Contact = model('Contact', contactSchema);

/* ----------------------------- Subscriber ------------------------------ */
const subscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true }
  },
  { timestamps: true }
);
export const Subscriber = model('Subscriber', subscriberSchema);

/* ----------------------- Fundraiser Application ------------------------ */
const fundraiserApplicationSchema = new Schema(
  {
    country: { type: String, default: '' },
    postcode: { type: String, default: '' },
    categories: [{ type: String }],
    firstName: { type: String, required: true },
    lastName: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, required: true },
    targetAmount: { type: Number, default: 0 },
    patient: {
      name: String,
      phone: String,
      condition: String,
      age: String,
      city: String
    },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
  },
  { timestamps: true }
);
export const FundraiserApplication = model('FundraiserApplication', fundraiserApplicationSchema);

/* ------------------------------- Referral ------------------------------ */
const referralSchema = new Schema(
  {
    campaign: { type: Schema.Types.ObjectId, ref: 'Campaign' },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: '' }
  },
  { timestamps: true }
);
export const Referral = model('Referral', referralSchema);
