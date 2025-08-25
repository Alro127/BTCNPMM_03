import { Sequelize } from "sequelize";

const sequelize = new Sequelize('node_fullstack', 'root', 'qwertyuiop', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false, // Disable logging for cleaner output
});

const connectDB = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log('Connection to the database has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export default connectDB;