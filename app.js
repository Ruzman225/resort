const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Booking = require('./models/Booking');
const app = express();

// Middleware
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));

// Database Connection
const dbURI = 'mongodb+srv://ruzman:mongodb741@cluster0.e9rjhhh.mongodb.net/resortDB?retryWrites=true&w=majority';
mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB Atlas'))
    .catch((err) => console.log(err));

// --- ROUTES ---

// 1. HOME PAGE
app.get('/', (req, res) => {
    res.render('index');
});

// 2. BOOKING FORM
app.get('/book', (req, res) => {
    res.render('book');
});

// 3. CREATE BOOKING (Save to DB)
app.post('/bookings', async (req, res) => {
    const booking = new Booking(req.body);
    try {
        await booking.save();
        res.redirect('/bookings');
    } catch (err) {
        res.status(400).send("Error saving booking");
    }
});

// 4. READ ALL BOOKINGS (Admin Dashboard)
app.get('/bookings', async (req, res) => {
    const bookings = await Booking.find();
    res.render('bookings', { bookings: bookings });
});

// 5. SHOW EDIT PAGE (New!)
app.get('/bookings/edit/:id', async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    res.render('edit', { booking: booking });
});

// 6. UPDATE BOOKING (Save Changes) (New!)
app.post('/bookings/update/:id', async (req, res) => {
    try {
        await Booking.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/bookings');
    } catch (err) {
        res.send(err);
    }
});

// 7. DELETE / CHECK-OUT
app.get('/bookings/delete/:id', async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.redirect('/bookings');
    } catch (err) {
        res.send(err);
    }
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});