const { Location } = require('../db');

function generateSlots(open, close) {
  const slots = [];
  let hour = parseInt(open.split(':')[0]);
  const end = parseInt(close.split(':')[0]);

  while (hour < end) {
    const next = hour + 1;
    slots.push(
      `${hour.toString().padStart(2, "0")}:00 - ${next.toString().padStart(2, "0")}:00`
    );
    hour++;
  }
  return slots;
}

const locationsData = [
  {
    name: "Gym Center - Centro",
    description: "El gimnasio más completo en el corazón de la ciudad. Equipos de última generación y clases de spinning.",
    imageUrl: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba",
    openTime: "06:00:00",
    closeTime: "22:00:00",
    slots: generateSlots("06:00", "22:00")
  },
  {
    name: "FitZone - Norte",
    description: "Amplio espacio para crossfit y levantamiento de pesas. Contamos con entrenadores personales.",
    imageUrl: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    openTime: "07:00:00",
    closeTime: "23:00:00",
    slots: generateSlots("07:00", "23:00")
  },
  {
    name: "Salas de Estudio 'El Silencio'",
    description: "Ambiente climatizado, internet de alta velocidad y cubículos privados. Ideal para concentrarte.",
    imageUrl: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    openTime: "08:00:00",
    closeTime: "20:00:00",
    slots: generateSlots("08:00", "20:00")
  },
  {
    name: "Powerhouse Gym - Sur",
    description: "Enfocado en powerlifting y culturismo. Las mejores máquinas de peso libre.",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    openTime: "05:00:00",
    closeTime: "23:00:00",
    slots: generateSlots("05:00", "23:00")
  }
];

const seedDatabase = async () => {
  try {
    const existing = await Location.findOne();
    if (existing) {
      console.log('Seed ya ejecutado. La tabla tiene datos.');
      return;
    }

    console.log('-> Insertando datos de locaciones...');
    await Location.bulkCreate(locationsData);
    console.log('-> ¡Seed de locaciones completado exitosamente!');

  } catch (error) {
    console.error('❌ Error durante el seed:', error);
  }
};

module.exports = seedDatabase;