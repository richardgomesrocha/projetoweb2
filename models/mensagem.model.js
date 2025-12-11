const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Mensagem = sequelize.define('Mensagem', {
  texto: {
    type: DataTypes.TEXT,
    allowNull: false
  }
});

module.exports = Mensagem;