import express from 'express';
import mongoose from 'mongoose';
import { User } from './models/User.js';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors({
    origin: 'http://frontend:5173', // Adjust if your frontend runs on a different port
}));

const PORT = 3000;
const MONGO_URL = process.env.MONGODB_URL || 'mongodb://mongo_db:27017/exampleDocker';


// Routes
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// Example: create a user
app.post('/users', async (req, res) => {
    const user = new User(req.body);
    try {
        const saved = await user.save();
        res.json(saved);
    } catch (err: unknown) {
        res.status(400).json({ error: (err as Error).message });
    }
});

// Example: get all users
app.get('/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

mongoose.connect(MONGO_URL)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
    })
    .catch(err => console.error('❌ MongoDB connection error:', err));
