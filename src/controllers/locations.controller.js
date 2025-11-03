const { Location, Booking } = require('../db');
const { Op } = require('sequelize');


const getAllLocations = async (req, res) => {
  try {
    const locations = await Location.findAll({
      attributes: ['id', 'name', 'description', 'imageUrl'], 
    });
    res.status(200).json(locations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener las locaciones.' });
  }
};

const getLocationById = async (req, res) => {
  try {
    const location = await Location.findByPk(req.params.id);

    if (!location) {
      return res.status(404).json({ message: 'Locación no encontrada.' });
    }

    res.status(200).json(location);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener la locación.' });
  }
};

const generateHourlySlots = (openTime, closeTime) => {
  const slots = [];
  let startHour = parseInt(openTime.split(':')[0], 10);
  const endHour = parseInt(closeTime.split(':')[0], 10);

  for (let hour = startHour; hour < endHour; hour++) {
    const nextHour = hour + 1;
    const slotTime = `${String(hour).padStart(2, '0')}:00 - ${String(nextHour).padStart(2, '0')}:00`;
    slots.push(slotTime);
  }
  return slots;
};


const getLocationSlots = async (req, res) => {
  const { id } = req.params;
  const { date } = req.query; 

  if (!date) {
    return res.status(400).json({ message: 'Se requiere una fecha (YYYY-MM-DD).' });
  }

  try {
    const location = await Location.findByPk(id);
    if (!location) {
      return res.status(404).json({ message: 'Locación no encontrada.' });
    }

    const bookings = await Booking.findAll({
      where: {
        locationId: id,
        date: date,
      },
      attributes: ['slotTime'], 
    });

    const bookedSlots = new Set(bookings.map(b => b.slotTime));

    const allPossibleSlots = generateHourlySlots(location.openTime, location.closeTime);

    const availableSlots = allPossibleSlots.map(slotTime => ({
      time: slotTime,
      available: !bookedSlots.has(slotTime), 
    }));

    res.status(200).json(availableSlots);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener los horarios.' });
  }
};


module.exports = {
  getAllLocations,
  getLocationById,
  getLocationSlots,
};
