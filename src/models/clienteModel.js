const { pool } = require('../config/db');

const clienteModel = {
    /**
     * Retorna todos os clientes cadastrados na tabela clientes
     * @async
     * @function selectAll
     * @returns {Promise<Array<Object>>} Retorna um array de objetos, cada objetos representa um produto
     * @example
     * const clientes = await clienteModel.selectAll();
     * console.log(cliente);
     * // Saída esperada
     * [
     *      {coluna1: "valorcoluna1, coluna2: "valorcoluna2, coluna3: "valorcoluna3, ... "}
     * ]
     */
    selectAll: async () => {
        const sql = 'SELECT * FROM clientes;';
        const [rows] = await pool.query(sql);
        return rows;
    },

        /**
     * Retorna todos os clientes cadastrados por id
     * @async
     * @param {number} pId Identificador do cliente
     * @function selectById
     * @returns {Promise<Array<Object>>} Retorna um array de objetos verificando por saúde, cada objetos representa um cliente
     */

    selectById: async (pId) => {
        const sql = 'SELECT * FROM clientes WHERE id_cliente=?;';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

        /**
     * Retorna todos os clientes cadastrados por id
     * @async
     * @param {number} pCpf Retorna uma o cpf do usuário
     * @function selectByCpf 
     * @returns {Promise<Array<Object>>} Retorna um array de objetos verificando por cpf, cada objetos representa um cliente
     */


    selectByCpf: async (pCpf) => {
        const sql = 'SELECT * FROM clientes WHERE cpf=?;';
        const values = [pCpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    /**
     * Insere um produto na base de dados
     * @param {string} pNomeClien Nome do cliente que deve ser inserido no banco de dados. Ex.: 'Helen'
     * @param {number} pCpfClient O cpf do cliente que deve ser inserido no banco de dados. Ex.: 12345678912
     * @returns {Prommise<Object>} Retorna um objeto contendo propriedades sobre o resultado da execução da query
     * @example
     * const result = await produtoModel.insert(paramA, paramB);
    . */
    insert: async (pNome, pCpf) => {
        const sql = 'INSERT INTO clientes (nome_cliente, cpf) VALUES (?, ?);';
        const values = [pNome, pCpf];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    /**
     * Faz a alteração de dados do cliente 
     * @param {Number} pId Identificador do cliente
     * @param {String} pNome  Nome do cliente que deve ser inserido no banco de dados. Ex.: 'Helen'
     * @param {Number} pCpf O cpf do cliente que deve ser inserido no banco de dados. Ex.: 12345678912
     * @returns {Prommise<Object>} Retorna um objeto contendo propriedades sobre o resultado da execução da query
     */
    update: async (pId, pNome, pCpf) => {
        const sql = 'UPDATE clientes SET nome_cliente = ?, cpf = ? WHERE id_cliente = ?;';
        const values = [pNome, pCpf, pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    },

    //DELETE 

    delete: async (pId) => {
        const sql = 'DELETE FROM clientes WHERE id_cliente=?;';
        const values = [pId];
        const [rows] = await pool.query(sql, values);
        return rows;
    }

};

module.exports = { clienteModel };
