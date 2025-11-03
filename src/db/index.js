const { Sequelize, DataTypes } = require('sequelize');

const DB_NAME = process.env.DB_NAME || 'bookspace_db';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASS = process.env.DB_PASS || 'password'; 
const DB_HOST = process.env.DB_HOST || 'localhost';

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  dialect: 'mysql', 
  logging: false, 
});

const db = {};

db.Sequelize = Sequelize; 
db.sequelize = sequelize; 

db.User = require('../models/user.model.js')(sequelize, DataTypes);
db.Location = require('../models/location.model.js')(sequelize, DataTypes);
db.Booking = require('../models/booking.model.js')(sequelize, DataTypes);


db.User.hasMany(db.Booking, {
  foreignKey: 'userId', 
});
db.Booking.belongsTo(db.User, {
  foreignKey: 'userId',
});

db.Location.hasMany(db.Booking, {
  foreignKey: 'locationId',
});
db.Booking.belongsTo(db.Location, {
  foreignKey: 'locationId',
});

module.exports = db;
