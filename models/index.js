
const sequelize = require('../config/database');

const Usuario = require('./usuario.model');
const Item = require('./item.model');
const Categoria = require('./categoria.model');
const Endereco = require('./endereco.model');
const Mensagem = require('./mensagem.model');
const Troca = require('./troca.model');

Usuario.hasMany(Item, { foreignKey: 'usuarioId', onDelete:'CASCADE' });

Item.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Categoria.hasMany(Item, { foreignKey: 'categoriaId' });
Item.belongsTo(Categoria, { foreignKey: 'categoriaId' });

Usuario.hasOne(Endereco, { foreignKey: 'usuarioId', onDelete:'CASCADE' });
Endereco.belongsTo(Usuario, { foreignKey: 'usuarioId' });

Usuario.hasMany(Mensagem, { foreignKey: 'remetenteId', as: 'MensagensEnviadas' });
Usuario.hasMany(Mensagem, { foreignKey: 'destinatarioId', as: 'MensagensRecebidas' });

Mensagem.belongsTo(Usuario, { foreignKey: 'remetenteId', as: 'Remetente' });
Mensagem.belongsTo(Usuario, { foreignKey: 'destinatarioId', as: 'Destinatario' });

Item.hasMany(Troca, { foreignKey: 'itemOfertadoId', as: 'Ofertas' });
Item.hasMany(Troca, { foreignKey: 'itemDesejadoId', as: 'Desejos' });

Troca.belongsTo(Item, { foreignKey: 'itemOfertadoId', as: 'ItemOfertado' });
Troca.belongsTo(Item, { foreignKey: 'itemDesejadoId', as: 'ItemDesejado' });


const db = {
  sequelize,
  Usuario,
  Item,
  Categoria,
  Endereco,
  Mensagem,
  Troca
};

module.exports = db;