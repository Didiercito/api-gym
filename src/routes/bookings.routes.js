const express = require('express');
const router = express.Router();
const { 
  getMyBookings, 
  createBooking 
} = require('../controllers/bookings.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/my-bookings', getMyBookings);

router.post('/', createBooking);

module.exports = router;
