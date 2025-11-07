const express = require('express');
const produtosRoutes = express.Router();
const { produtoController } = require('../controllers/produtoController')

produtosRoutes.get('/produtos', produtoController.selecionaTodos);
produtosRoutes.post('/produtos', produtoController.incluiRegistro);
produtosRoutes.put('/produtos/:idProduto', produtoController.alterarProduto);
produtosRoutes.delete('/produtos/:idProduto', produtoController.deletaProdutos);

module.exports = { produtosRoutes }; 