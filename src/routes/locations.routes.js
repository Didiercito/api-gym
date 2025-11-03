const express = require('express');
const router = express.Router();
const { 
  getAllLocations, 
  getLocationById, 
  getLocationSlots 
} = require('../controllers/locations.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect);

router.get('/', getAllLocations);

router.get('/:id', getLocationById);

router.get('/:id/slots', getLocationSlots);

module.exports = router;
