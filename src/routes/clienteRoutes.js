const express = require('express');
const clientesRoutes = express.Router();
const { clienteController } = require('../controllers/clienteController');
const { produtoController } = require('../controllers/produtoController');

clientesRoutes.get('/clientes', clienteController.selecionaTodos);
clientesRoutes.post('/clientes', clienteController.incluiRegistro);
clientesRoutes.put('/clientes/:idCliente', clienteController.alterarCliente);
clientesRoutes.delete('/clientes/:idCliente', clienteController.deletaCliente)

module.exports = { clientesRoutes };