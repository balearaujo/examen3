import { DataTypes, type Model } from "sequelize";
import sequelizeConnection from '../conf/sequelize.connection.ts'
//poner despues los rangos entre numeros
const sequelize = sequelizeConnection.getSequelize()

interface OfferI extends Model{
    id: number;
    name: string;
    description: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date
};


const Offer = sequelize.define<OfferI>(
    'Offer', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull:false
    },
    code: {
        type: DataTypes.STRING,
        allowNull:false,
        unique: true
    },

    discountPercentage: {
        type: DataTypes.INTEGER,
        allowNull:false,
    },

    isUsed: {
        type:DataTypes.BOOLEAN,
        allowNull:false,
        defaultValue: false
    }
}, {timestamps: true});

export default Offer;