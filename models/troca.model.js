const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Troca = sequelize.define('Troca', {
  status: {
    type: DataTypes.ENUM('Pendente', 'Aceita', 'Rejeitada', 'Concluída'),
    allowNull: false,
    defaultValue: 'Pendente'
  }
});

module.exports = Troca;