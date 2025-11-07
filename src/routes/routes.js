const express = require('express');
const router = express.Router();

const { produtosRoutes } = require('./produtoRoutes');
const { clientesRoutes } = require('./clienteRoutes');

router.use('/', produtosRoutes);
router.use('/', clientesRoutes);

module.exports = { router };
