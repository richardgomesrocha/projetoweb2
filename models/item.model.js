const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Item = sequelize.define('Item', {
  nome: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipo: {
    type: DataTypes.ENUM('Doação', 'Troca'),
    allowNull: false
  },
  descricao: {
    type: DataTypes.TEXT
  }
});

module.exports = Item;