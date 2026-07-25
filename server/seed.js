import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import {
  User,
  Campaign,
  Donation,
  Comment,
  Subscriber
} from './models/index.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/crowdfund';

const daysFromNow = (n) => new Date(Date.now() + n * 86400000);

const LOREM =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const campaignsData = [
  {
    title: 'Schooling Special Needs Children Education',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Education',
    image: '/images/project-pic1.jpg',
    gallery: [
      '/images/large-pic1.jpg',
      '/images/large-pic2.jpg',
      '/images/large-pic3.jpg',
      '/images/large-pic4.jpg',
      '/images/large-pic5.jpg',
      '/images/large-pic6.jpg'
    ],
    goalAmount: 5000000,
    raisedAmount: 4500000,
    supporters: 2422,
    endDate: daysFromNow(52),
    featured: true,
    creator: { name: 'Ranjan Gupta', avatar: '/images/avatar-avatar1.jpg', location: 'Patna, Bihar, India', rating: 3, campaigns: 12 },
    team: [
      { name: 'Monish Kumar Das', avatar: '/images/avatar-avatar1.jpg' },
      { name: 'Longtila Sangtam', avatar: '/images/avatar-avatar2.jpg' },
      { name: 'Papai Som', avatar: '/images/avatar-avatar3.jpg' },
      { name: 'Nayan Shil', avatar: '/images/avatar-avatar4.jpg' }
    ],
    tags: ['Education', 'Children']
  },
  {
    title: 'New vaccine for cattle calf loss learned',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Education',
    image: '/images/project-pic1.jpg',
    goalAmount: 20000,
    raisedAmount: 14542,
    supporters: 320,
    endDate: daysFromNow(43),
    featured: true,
    creator: { name: 'Ranjan Gupta', avatar: '/images/avatar-avatar1.jpg', location: 'Patna, Bihar, India', rating: 3, campaigns: 12 },
    tags: ['Medical', 'Animals']
  },
  {
    title: "He Created the Web. Now He's Out to Remake",
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Technology',
    image: '/images/project-pic2.jpg',
    goalAmount: 70000,
    raisedAmount: 35542,
    supporters: 410,
    endDate: daysFromNow(63),
    featured: true,
    creator: { name: 'Longtila Sangtam', avatar: '/images/avatar-avatar2.jpg', location: 'Dimapur, Nagaland, India', rating: 3, campaigns: 12 },
    tags: ['Technology', 'Web']
  },
  {
    title: '4 Things parents learned for they jids in 2020',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Health',
    image: '/images/project-pic3.jpg',
    goalAmount: 36000,
    raisedAmount: 20542,
    supporters: 254,
    endDate: daysFromNow(23),
    featured: true,
    creator: { name: 'Ravi Ranjan', avatar: '/images/avatar-avatar3.jpg', location: 'Mohali, Punjab, India', rating: 3, campaigns: 12 },
    tags: ['Health', 'Family']
  },
  {
    title: 'Partnering to create a community',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Health',
    image: '/images/project-pic4.jpg',
    goalAmount: 21000,
    raisedAmount: 17542,
    supporters: 198,
    endDate: daysFromNow(35),
    creator: { name: 'Misbaul Islam Laskar', avatar: '/images/avatar-avatar4.jpg', location: 'Guwahati, Assam, India', rating: 3, campaigns: 12 },
    tags: ['Community']
  },
  {
    title: 'Primary School Build for Children',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Education',
    image: '/images/project-pic5.jpg',
    goalAmount: 42000,
    raisedAmount: 19542,
    supporters: 176,
    endDate: daysFromNow(47),
    creator: { name: 'Kimazungla', avatar: '/images/avatar-avatar5.jpg', location: 'Agartala, Tripura, India', rating: 3, campaigns: 12 },
    tags: ['Education', 'Children']
  },
  {
    title: 'Best & Less published their supplier lists',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Business',
    image: '/images/project-pic6.jpg',
    goalAmount: 27000,
    raisedAmount: 18354,
    supporters: 154,
    endDate: daysFromNow(75),
    creator: { name: 'Santosh Reddy', avatar: '/images/avatar-avatar6.jpg', location: 'Bengaluru, Karnataka, India', rating: 3, campaigns: 12 },
    tags: ['Business']
  },
  {
    title: 'Online legal advice for asylum seekers in Greece',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Health',
    image: '/images/project1-pic2.jpg',
    goalAmount: 70000,
    raisedAmount: 56000,
    supporters: 620,
    endDate: daysFromNow(45),
    featured: true,
    creator: { name: 'KK Sharma', avatar: '/images/avatar-avatar2.jpg', location: 'Delhi, India', rating: 4, campaigns: 8 },
    tags: ['Legal', 'Community']
  },
  {
    title: 'Things parents learned for their kids in 2020',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Technology',
    image: '/images/project1-pic3.jpg',
    goalAmount: 70000,
    raisedAmount: 63000,
    supporters: 720,
    endDate: daysFromNow(45),
    featured: true,
    creator: { name: 'Tom Wilson', avatar: '/images/avatar-avatar3.jpg', location: 'Kerala, India', rating: 4, campaigns: 6 },
    tags: ['Technology', 'Family']
  },
  {
    title: 'Beautiful color for designers & students',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Medical',
    image: '/images/project1-pic4.jpg',
    goalAmount: 20000,
    raisedAmount: 15562,
    supporters: 132,
    endDate: daysFromNow(15),
    creator: { name: 'Raghu', avatar: '/images/avatar-avatar1.jpg', location: 'Arunachal Pradesh, India', rating: 3, campaigns: 12 },
    tags: ['Design', 'Education']
  },
  {
    title: 'Providing free health checkup camps in villages',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Medical',
    image: '/images/project1-pic5.jpg',
    goalAmount: 48000,
    raisedAmount: 28657,
    supporters: 265,
    endDate: daysFromNow(45),
    creator: { name: 'Tian', avatar: '/images/avatar-avatar2.jpg', location: 'Kerala, India', rating: 4, campaigns: 12 },
    tags: ['Medical', 'Community']
  },
  {
    title: 'Fashion for a cause - handloom revival',
    excerpt: 'Alienum phaedrum torquatos nec eu, vis detraxit periculis ex..',
    category: 'Fashion',
    image: '/images/project1-pic1.jpg',
    goalAmount: 70000,
    raisedAmount: 56345,
    supporters: 315,
    endDate: daysFromNow(30),
    creator: { name: 'Tsuiph R. Yimchunger', avatar: '/images/avatar-avatar3.jpg', location: 'Manipur, India', rating: 3, campaigns: 12 },
    tags: ['Fashion']
  },
  /* success stories (completed) */
  {
    title: 'Samcung Okulus Rivt PC - Powered VR Gaming Headset',
    excerpt: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    category: 'Technology',
    image: '/images/large-pic4.jpg',
    goalAmount: 20000000,
    raisedAmount: 24553852,
    totalFunded: 24553852.24,
    supporters: 5230,
    endDate: daysFromNow(-30),
    status: 'completed',
    creator: { name: 'Hendric Anderson', avatar: '/images/avatar-avatar1.jpg', location: 'New York, London', rating: 3, campaigns: 12 }
  },
  {
    title: 'Super Bass Headset by Beast Monster Technology Development',
    excerpt: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    category: 'Technology',
    image: '/images/large-pic5.jpg',
    goalAmount: 8000000,
    raisedAmount: 9425552,
    totalFunded: 9425552.43,
    supporters: 3115,
    endDate: daysFromNow(-60),
    status: 'completed',
    creator: { name: 'Bella Simalungun', avatar: '/images/avatar-avatar2.jpg', location: 'New York, London', rating: 3, campaigns: 12 }
  },
  {
    title: 'Mega Drone Stabilizier',
    excerpt: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    category: 'Technology',
    image: '/images/large-pic6.jpg',
    goalAmount: 60000000,
    raisedAmount: 79412552,
    totalFunded: 79412552.9,
    supporters: 9640,
    endDate: daysFromNow(-90),
    status: 'completed',
    creator: { name: 'Dedi Cahyadi', avatar: '/images/avatar-avatar3.jpg', location: 'New York, London', rating: 3, campaigns: 12 }
  }
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected. Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Campaign.deleteMany({}),
    Donation.deleteMany({}),
    Comment.deleteMany({}),
    Subscriber.deleteMany({})
  ]);

  const passwordHash = await bcrypt.hash('password123', 10);
  const demoUser = await User.create({
    name: 'Demo User',
    email: 'demo@akcel.com',
    password: passwordHash,
    avatar: '/images/avatar-avatar1.jpg',
    role: 'fundraiser'
  });

  const campaigns = await Campaign.create(
    campaignsData.map((c) => ({
      ...c,
      story: `${LOREM}\n\n${LOREM}`,
      creator: { ...c.creator, user: demoUser._id }
    }))
  );

  const main = campaigns[0];
  await Donation.create([
    { campaign: main._id, name: 'Kimazungla', email: 'kima@mail.com', amount: 18812, avatar: '/images/avatar-avatar5.jpg' },
    { campaign: main._id, name: 'Misbaul Islam Laskar', email: 'misbaul@mail.com', amount: 12564, avatar: '/images/avatar-avatar4.jpg' },
    { campaign: main._id, name: 'Ravi Ranjan', email: 'ravi@mail.com', amount: 10225, avatar: '/images/avatar-avatar3.jpg' },
    { campaign: main._id, name: 'Longtila Sangtam', email: 'longtila@mail.com', amount: 900, avatar: '/images/avatar-avatar2.jpg' }
  ]);

  const parent = await Comment.create({
    campaign: main._id,
    name: 'Ranjan Gupta',
    email: 'ranjan@mail.com',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    avatar: '/images/avatar-avatar1.jpg'
  });
  await Comment.create([
    {
      campaign: main._id,
      parent: parent._id,
      name: 'Longtila Sangtam',
      email: 'longtila@mail.com',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      avatar: '/images/avatar-avatar2.jpg'
    },
    {
      campaign: main._id,
      name: 'Ravi Ranjan',
      email: 'ravi@mail.com',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      avatar: '/images/avatar-avatar3.jpg'
    },
    {
      campaign: main._id,
      name: 'Misbaul Islam Laskar',
      email: 'misbaul@mail.com',
      content:
        'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      avatar: '/images/avatar-avatar4.jpg'
    }
  ]);

  console.log(`Seeded ${campaigns.length} campaigns, demo user demo@akcel.com / password123`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
