const { clienteModel } = require('../models/clienteModel');

const clienteController = {
    // GET /clientes
    selecionaTodos: async (req, res) => {
        try {
            const resultado = await clienteModel.selectAll();
            if (resultado.length === 0) {
                return res.status(200).json({ message: 'A consulta não retornou resultados' });
            }
            return res.status(200).json({ data: resultado });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    // POST 
    incluiRegistro: async (req, res) => {
        try {
            const { nome, cpf } = req.body;

            if (!nome || !cpf) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            }

            // Verificação de cpf
            const cpfAtual = await clienteModel.selectByCpf(cpf);
            if (cpfAtual.length === 1) {
                return res.status(409).json({ message: 'O CPF já existe!' });
            }

            const resultado = await clienteModel.insert(nome, cpf);
            if (!resultado.insertId) {
                throw new Error('Ocorreu um erro ao incluir o cliente');
            }
            return res.status(201).json({ message: 'Registro incluído com sucesso' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    // PUT /clientes/:idCliente
    alterarCliente: async (req, res) => {
        try {
            const idCliente = Number(req.params.idCliente);
            const { nome, cpf } = req.body;

            if (!idCliente || (!nome && !cpf) || typeof idCliente !== 'number' || Number.isNaN(idCliente)) {
                return res.status(400).json({ message: 'Verifique os dados enviados e tente novamente' });
            }

            // Verificação de cpf
            const cpfAtual = await clienteModel.selectByCpf(cpf);
            if (cpfAtual.length === 1) {
                return res.status(409).json({ message: 'O CPF já existe!' });
            }

            const clienteAtual = await clienteModel.selectById(idCliente);
            if (clienteAtual.length === 0) {
                return res.status(200).json({ message: 'Cliente não localizado' });
            }

            const novoNome = nome ?? clienteAtual[0].nome_cliente;
            const novoCpf = cpf ?? clienteAtual[0].cpf;

            const resultUpdate = await clienteModel.update(idCliente, novoNome, novoCpf);

            if (resultUpdate.affectedRows === 1 && resultUpdate.changedRows === 0) {
                return res.status(200).json({ message: 'Não há alterações a serem realizadas' });
            }

            if (resultUpdate.affectedRows === 1 && resultUpdate.changedRows === 1) {
                return res.status(200).json({ message: 'Registro alterado com sucesso' });
            }

            return res.status(200).json({ message: 'Operação concluída' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor', errorMessage: error.message });
        }
    },

    // DELETE /clientes/

    deletaCliente: async (req, res) => {
        try {
            const idCliente = Number(req.params.idCliente)
            if (!idCliente || !Number.isInteger(idCliente)) {
                return res.status(400).json({ message: 'Forneça um identificador válido' });
            }

            const clienteSelecionado = await clienteModel.selectById(idCliente);
            if (clienteSelecionado.length === 0) {
                return res.status(200).json({ message: 'Cliente não localizado na base de dados ' });
            }

            const resultadoDelete = await clienteModel.delete(idCliente);
            if (resultadoDelete.affectedRows === 0) {
                return res.status(200).json({ message: 'Ocorreu um erro ao excluir o cliente' })
            }
            return res.status(200).json({ message: 'Cliente excluído com sucesso' })
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Ocorreu um erro o servidor", errorMessage: error.message });
        }

    }

};

module.exports = { clienteController };
