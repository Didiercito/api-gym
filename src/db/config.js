require('dotenv').config();

module.exports = {
    database: {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || 'password', 
        name: process.env.DB_NAME || 'gimnasio_db',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql', 
        
        dialectOptions: {
            ssl: {
                rejectUnauthorized: false, 
            }
        },
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'mi-secreto-por-defecto'
    }
};