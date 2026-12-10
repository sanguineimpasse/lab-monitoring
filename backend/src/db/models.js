import { DataTypes } from "sequelize";
import sequelize from "../db.js";

//MODELS
export const Room = sequelize.define(
  'Room',
  {
    name:{
      type: DataTypes.STRING,
      allowNull: false
    },
    roomcode:{
      type: DataTypes.STRING,
      allowNull: false
    }
  }
);

export const Computer = sequelize.define(
  'Computer',
  {
    name:{
      type: DataTypes.STRING,
      allowNull: false
    },
    room:{
      type: DataTypes.STRING, //should refer to Room instead
      allowNull: true
    },
  }
);

export const MaintenanceRecord = sequelize.define(
  'MaintenanceRecord',
  {
    computer:{
      type: DataTypes.STRING,
      allowNull: false,
    },
    assignedTo:{
      type: DataTypes.STRING,
      allowNull: false,
    },
    type:{
      type: DataTypes.STRING,
      allowNull: false,
    },
    remarks:{
      type: DataTypes.STRING,
      allowNull: true,
    },
    status:{
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    assignedTime:{
      type: DataTypes.STRING, //store as ISO strings hehez
      allowNull:false,      
    },
    pickupTime:{
      type: DataTypes.STRING,
      allowNull: true,
    },
    completedTime:{
      type: DataTypes.STRING,
      allowNull: true,
    },
  }
);