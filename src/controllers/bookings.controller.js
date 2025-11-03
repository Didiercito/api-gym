const { Booking, Location, User } = require('../db');

const getMyBookings = async (req, res) => {
  const userId = req.user.id;

  try {
    const bookings = await Booking.findAll({
      where: { userId: userId },
      include: {
        model: Location,
        attributes: ['name', 'imageUrl'], 
      },
      attributes: ['id', 'date', 'slotTime'], 
      order: [['date', 'ASC']], 
    });

    const formattedBookings = bookings.map(b => ({
      id: b.id,
      date: b.date,
      slotTime: b.slotTime,
      locationName: b.Location.name,
      locationImageUrl: b.Location.imageUrl,
    }));

    res.status(200).json(formattedBookings);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener las reservas.' });
  }
};


const createBooking = async (req, res) => {
  const userId = req.user.id;
  const { locationId, date, slotTime } = req.body;

  if (!locationId || !date || !slotTime) {
    return res.status(400).json({ message: 'Faltan datos para la reserva.' });
  }

  try {
    const newBooking = await Booking.create({
      userId,
      locationId,
      date,
      slotTime,
    });

    res.status(201).json(newBooking);

  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'Este horario ya está reservado.' }); 
    }
    
    if (error.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(404).json({ message: 'La locación especificada no existe.' });
    }

    console.error(error);
    res.status(500).json({ message: 'Error al crear la reserva.' });
  }
};

module.exports = {
  getMyBookings,
  createBooking,
};
