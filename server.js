
const express = require('express');
const exphbs = require('express-handlebars');
const app = express();
const port = 3000;

const db = require('./models'); 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');

app.use(express.static('public'));

app.get('/', (req, res) => res.render('home'));

const toJSON = (data) => {
    if (Array.isArray(data)) {
        return data.map(item => item.toJSON());
    }
    return data.toJSON();
};

app.get('/usuarios', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        res.render('listarUsuarios', { usuarios: toJSON(usuarios) });
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/usuarios/novo', (req, res) => res.render('cadastrarUsuario'));

app.post('/usuarios', async (req, res) => {
    try {
        await db.Usuario.create(req.body); 
        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/usuarios/ver/:id', async (req, res) => {
    try {
        const usuario = await db.Usuario.findByPk(req.params.id, {
            include: [db.Item] 
        });
        if (!usuario) return res.status(404).send('Usuário não encontrado');
        res.render('detalharUsuario', { usuario: toJSON(usuario) });
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/usuarios/editar/:id', async (req, res) => {
    try {
        const usuario = await db.Usuario.findByPk(req.params.id);
        if (!usuario) return res.status(404).send('Usuário não encontrado');
        res.render('editarUsuario', { usuario: toJSON(usuario) });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/usuarios/editar/:id', async (req, res) => {
    try {
        await db.Usuario.update(req.body, { 
        });
        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/usuarios/excluir/:id', async (req, res) => {
    try {
        await db.Usuario.destroy({
            where: { id: req.params.id }
        });

        res.redirect('/usuarios');
    } catch (err) { res.status(500).send(err.message); }
});



app.get('/itens', async (req, res) => {
    try {
        const itens = await db.Item.findAll({
            include: [db.Usuario, db.Categoria] 
        });
       
        res.render('listarItens', { itens: toJSON(itens) });
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/itens/novo', async (req, res) => {
    try {
        const usuarios = await db.Usuario.findAll();
        const categorias = await db.Categoria.findAll();
        res.render('cadastrarItem', { 
            usuarios: toJSON(usuarios), 
            categorias: toJSON(categorias) 
        });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/itens', async (req, res) => {
    try {
        await db.Item.create(req.body);
        res.redirect('/itens');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/itens/:id', async (req, res) => {
    try {
        const item = await db.Item.findByPk(req.params.id, {
            include: [db.Usuario, db.Categoria]
        });
        if (!item) return res.status(404).send('Item não encontrado');
        res.render('detalharItens', { item: toJSON(item) });
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/itens/editar/:id', async (req, res) => {
    try {
        const item = await db.Item.findByPk(req.params.id);
        const usuarios = await db.Usuario.findAll();
        const categorias = await db.Categoria.findAll();
        if (!item) return res.status(404).send('Item não encontrado');
        res.render('editarItem', {
            item: toJSON(item),
            usuarios: toJSON(usuarios),
            categorias: toJSON(categorias)
        });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/itens/editar/:id', async (req, res) => {
    try {
        await db.Item.update(req.body, {
            where: { id: req.params.id }
        });
        res.redirect('/itens');
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/itens/excluir/:id', async (req, res) => {
    try {
        await db.Item.destroy({
            where: { id: req.params.id }
        });
        res.redirect('/itens');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/mensagens', async (req, res) => {
    try {
        const mensagens = await db.Mensagem.findAll({
            include: [
                { model: db.Usuario, as: 'Remetente' },
                { model: db.Usuario, as: 'Destinatario' }
            ]
        });
      
        res.render('listarMensagens', { mensagens: toJSON(mensagens) });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/mensagens', async (req, res) => {
    try {
        await db.Mensagem.create(req.body); 
        res.redirect('/mensagens');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/categorias', async (req, res) => {
    try {
        const categorias = await db.Categoria.findAll();
        res.render('listarCategorias', { categorias: toJSON(categorias) });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/categorias', async (req, res) => {
    try {
        await db.Categoria.create(req.body); 
        res.redirect('/categorias');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/enderecos', async (req, res) => {
    try {
        const enderecos = await db.Endereco.findAll({ include: [db.Usuario] });

        res.render('listarEnderecos', { enderecos: toJSON(enderecos) });
    } catch (err) { res.status(500).send(err.message); }
});
app.post('/enderecos', async (req, res) => {
    try {
        await db.Endereco.create(req.body); 
        res.redirect('/enderecos');
    } catch (err) { res.status(500).send(err.message); }
});

app.get('/trocas', async (req, res) => {
    try {
        const trocas = await db.Troca.findAll({
            include: [
                { model: db.Item, as: 'ItemOfertado' },
                { model: db.Item, as: 'ItemDesejado' }
            ]
        });
    
        res.render('listarTrocas', { trocas: toJSON(trocas) });
    } catch (err) { res.status(500).send(err.message); }
});

app.post('/trocas', async (req, res) => {
    try {
        await db.Troca.create(req.body); 
        res.redirect('/trocas');
    } catch (err) { res.status(500).send(err.message); }
});

app.listen(port, async () => {
    try { 
        await db.sequelize.sync();
        console.log("Banco de dados sincronizado com sucesso.");
        console.log(`Servidor em execução: http://localhost:${port}`);
    } catch (error) {
        console.error("Erro ao sincronizar o banco de dados:", error);
    }
});