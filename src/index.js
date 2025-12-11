require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./db'); 

const authRoutes = require('./routes/auth.routes');
const locationRoutes = require('./routes/locations.routes');
const bookingRoutes = require('./routes/bookings.routes');
const seedDatabase = require('./seed/gyms'); 

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); 

app.use('/api/auth', authRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (_req, res) => {
  res.send('API de Gimnasio funcionando correctamente!');
});

const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Conexión a la base de datos MySQL establecida correctamente.');

    await db.sequelize.sync({ alter: true }); 
    console.log('Modelos sincronizados con la base de datos.');

    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error);
  }
};

startServer();