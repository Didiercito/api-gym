const { Location, Booking } = require('../db');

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
      where: { locationId: id, date },
      attributes: ['slotTime'],
    });

    const booked = new Set(bookings.map(b => b.slotTime));

    const available = location.slots.map(slot => ({
      time: slot,
      available: !booked.has(slot),
    }));

    res.status(200).json(available);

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