const { Sequelize, DataTypes } = require('sequelize');
const config = require('./config'); 

const DB_HOST = config.database.host;
const DB_USER = config.database.user;
const DB_PASS = config.database.password;
const DB_NAME = config.database.name;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
    host: DB_HOST,
    port: config.database.port, 
    dialect: config.database.dialect, 
    logging: false, 
    pool: config.database.pool,
    dialectOptions: config.database.dialectOptions,
});

const db = {};

db.Sequelize = Sequelize; 
db.sequelize = sequelize; 

db.User = require('../models/user.model.js')(sequelize, DataTypes);
db.Location = require('../models/location.model.js')(sequelize, DataTypes);
db.Booking = require('../models/booking.model.js')(sequelize, DataTypes);

db.User.hasMany(db.Booking, { foreignKey: 'userId' });
db.Booking.belongsTo(db.User, { foreignKey: 'userId' });

db.Location.hasMany(db.Booking, { foreignKey: 'locationId' });
db.Booking.belongsTo(db.Location, { foreignKey: 'locationId' });

module.exports = db;