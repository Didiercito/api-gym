const { Location } = require('../db'); // Asegúrate de que esta ruta sea correcta
const locationsData = [
  {
    name: "Gym Center - Centro",
    description: "El gimnasio más completo en el corazón de la ciudad. Equipos de última generación y clases de spinning.",
    imageUrl: "https://www.equipamientointegraldeoficinas.com/wp-content/uploads/imagen-ficha-caso-de-exito-saisa-estudio.jpg",
    openTime: "06:00:00",
    closeTime: "22:00:00"
  },
  {
    name: "FitZone - Norte",
    description: "Amplio espacio para crossfit y levantamiento de pesas. Contamos con entrenadores personales.",
    imageUrl: "https://sportsolutions.com.mx/wp-content/uploads/2021/01/como-renovar-gimnasio-residencial-despues.jpg",
    openTime: "07:00:00",
    closeTime: "23:00:00"
  },
  {
    name: "Salas de Estudio 'El Silencio'",
    description: "Ambiente climatizado, internet de alta velocidad y cubículos privados. Ideal para concentrarte.",
    imageUrl: "https://sportsolutions.com.mx/wp-content/uploads/2021/03/gimnasio-residencial-2.png",
    openTime: "08:00:00",
    closeTime: "20:00:00"
  },
  {
    name: "Powerhouse Gym - Sur",
    description: "Enfocado en powerlifting y culturismo. Las mejores máquinas de peso libre.",
    imageUrl: "https://amroestudiantes.es/wp-content/uploads/2022/07/gym-valencia-amro.jpg",
    openTime: "05:00:00",
    closeTime: "23:00:00"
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