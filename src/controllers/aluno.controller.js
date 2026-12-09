const alunoModel = require('../models/aluno.model');

const listarAlunos = async (req, res) => {
    try {
        const alunos = await alunoModel.listar();
        res.status(200).json(alunos);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar alunos no MySQL" });
    }
};

const buscarAlunoPorId = async (req, res) => {
    try {
        const aluno = await alunoModel.buscarPorId(Number(req.params.id));

        if (!aluno) {
            return res.status(404).json({ erro: "Aluno não encontrado" });
        }

        res.status(200).json(aluno);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar aluno no MySQL" });
    }
};

const criarAluno = async (req, res) => {
    try {
        const novoAluno = await alunoModel.criar(req.body);
        res.status(201).json(novoAluno);
    } catch (erro) {
        if (erro.code === 'P2002') {
            return res.status(400).json({ erro: "Este e-mail já está cadastrado no banco!" });
        }
        if (erro.code === 'P2003') {
            return res.status(400).json({ erro: "O cursoId informado não existe!" });
        }
        res.status(500).json({ erro: "Erro ao salvar aluno no MySQL" });
    }
};

const atualizarAluno = async (req, res) => {
    try {
        const alunoAtualizado = await alunoModel.atualizar(Number(req.params.id), req.body);
        res.status(200).json(alunoAtualizado);
    } catch (erro) {
        if (erro.code === 'P2025') {
            return res.status(404).json({ erro: "Aluno não encontrado" });
        }
        if (erro.code === 'P2002') {
            return res.status(400).json({ erro: "Este e-mail já está cadastrado no banco!" });
        }
        if (erro.code === 'P2003') {
            return res.status(400).json({ erro: "O cursoId informado não existe!" });
        }
        res.status(500).json({ erro: "Erro ao atualizar aluno no MySQL" });
    }
};

const deletarAluno = async (req, res) => {
    try {
        await alunoModel.deletar(Number(req.params.id));
        res.status(200).json({ mensagem: "Aluno removido do banco!" });
    } catch (erro) {
        if (erro.code === 'P2025') {
            return res.status(404).json({ erro: "Aluno não encontrado" });
        }
        res.status(500).json({ erro: "Erro ao remover aluno no MySQL" });
    }
};

module.exports = { listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno };