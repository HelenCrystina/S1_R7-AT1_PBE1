const { pool } = require('../config/db'); //Acessar banco de dados

const produtoModel = {
    /**
     * Retorna todos os produtos cadastrados na tabela produtos
     * @async
     * @function selectAll
     * @returns {Promise<Array<Object>>} Retorna um array de objetos, cada objetos representa um produto
     * @example
     * const produtos = await produtoModel.selectAll();
     * console.log(produtos);
     * // Saída esperada
     * [
     *      {coluna1: "valorcoluna1, coluna2: "valorcoluna2, coluna3: "valorcoluna3, ... "}
     * ]
     */

    selectAll: async () => {
        const sql = 'SELECT * FROM produtos;';
        const [rows] = await pool.query(sql);
        return rows;
    },



    selectById: async (pId) => {
        const sql = 'SELECT * FROM produtos WHERE id_produto=?;';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    /**
     * Insere um produto na base de dados
     * @param {string} pNomeProd Descrição do nome do produto que deve ser inserido no banco de dados. Ex.: 'Teclado'
     * @param {number} pValorProd Valor do produto que deve ser inserido no banco de dados. Ex.: 165.58
     * @returns {Prommise<Object>} Retorna um objeto contendo propriedades sobre o resultado da execução da query
     * @example
     * const result = await produtoModel.insert(paramA, paramB);
    . */

    insert: async (pNomeProd, pValorProd) => {
        const sql = 'INSERT INTO produtos(nome_produto, valor_produto) VALUES (?, ?);';
        const values = [pNomeProd, pValorProd];
        const [rows] = await pool.query(sql, values);
        return rows;
    },
    /**
     * 
     * @param {*} pId 
     * @param {*} pDescricao 
     * @param {*} pValor 
     * @returns 
     */

    update: async (pId, pDescricao, pValor) => {
        const sql = 'UPDATE produtos SET nome_produto=?, valor_produto=? WHERE id_produto=?;';
        const values = [pDescricao, pValor, pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    delete: async (pId) => {
        const sql = 'DELETE FROM produtos WHERE id_produto=?;';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    }

}

module.exports = { produtoModel };