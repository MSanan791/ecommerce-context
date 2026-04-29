import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import User from './User.js'; // Import the User model to link them

const Build = sequelize.define('Build', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Custom AI Architecture'
    },
    totalPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    components: {
        type: DataTypes.JSONB, // PostgreSQL magic: Stores the entire array!
        allowNull: false
    }
});

// Establish the Relationship: A User can have many Builds
User.hasMany(Build, { foreignKey: 'userId', onDelete: 'CASCADE' });
Build.belongsTo(User, { foreignKey: 'userId' });

export default Build;