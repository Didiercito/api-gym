const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Booking = sequelize.define('Booking', {
    date: {
      type: DataTypes.DATEONLY, 
      allowNull: false,
    },
    slotTime: {
      type: DataTypes.STRING, 
      allowNull: false,
    },
  }, {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['locationId', 'date', 'slotTime'],
      },
      {
        fields: ['userId'],
      }
    ]
  });

  return Booking;
};
