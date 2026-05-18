const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();
const Booking = require('./models/Booking');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

app.post('/api/book', upload.single('passport_img'), async (req, res) => {
    try {
        const { fullname, email, travelers, dep_date, suit_color, zone } = req.body;
        const travelClass = req.body.class;
        const addons = Array.isArray(req.body.addons) ? req.body.addons : [req.body.addons].filter(Boolean);
        const diet = Array.isArray(req.body.diet) ? req.body.diet : [req.body.diet].filter(Boolean);

        const newBooking = new Booking({
            fullname,
            email,
            travelers,
            dep_date,
            suit_color,
            travelClass,
            addons,
            zone,
            diet,
            passportPath: req.file ? req.file.path : 'No file uploaded'
        });

        await newBooking.save();
        console.log('New Booking Saved:', fullname);
        res.status(201).json({ message: 'Booking saved to the galaxy!' });
    } catch (error) {
        console.error('Save Error:', error);
        res.status(500).json({ error: 'Interstellar transmission failed.' });
    }
});

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/neon5_db';
const HOST = process.env.HOST || '0.0.0.0';

async function startServer() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');
        app.listen(PORT, HOST, () => {
            const url = HOST === '0.0.0.0' ? `http://localhost:${PORT}` : `http://${HOST}:${PORT}`;
            console.log(`Server running on ${url}`);
        });
    } catch (err) {
        console.error('MongoDB Connection Error:', err);
        process.exit(1);
    }
}

startServer();
