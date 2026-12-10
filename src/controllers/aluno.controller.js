const alunoModel = require('../models/aluno.model');
const bcrypt = require('bcryptjs');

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
        const { nome, idade, email, senha, telefone, cursoId } = req.body;

        // 1. Gera o hash seguro com 10 rodadas de salt
        const senhaHash = await bcrypt.hash(senha, 10);

        // 2. Salva o hash no MySQL (nunca a senha pura)
        const novoAluno = await alunoModel.criar({
            nome,
            idade,
            email,
            senha: senhaHash,
            telefone,
            cursoId
        });

        // 3. Remove o hash antes de devolver o JSON (LGPD)
        const { senha: _, ...alunoSemSenha } = novoAluno;

        res.status(201).json(alunoSemSenha);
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
        const { nome, idade, email, senha, telefone, cursoId } = req.body;

        const senhaHash = await bcrypt.hash(senha, 10);

        const alunoAtualizado = await alunoModel.atualizar(Number(req.params.id), {
            nome,
            idade,
            email,
            senha: senhaHash,
            telefone,
            cursoId
        });

        const { senha: _, ...alunoSemSenha } = alunoAtualizado;

        res.status(200).json(alunoSemSenha);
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

const verificarLogin = async (req, res) => {
    try {
        const { email, senha } = req.body;

        const aluno = await alunoModel.buscarPorEmail(email);

        if (!aluno) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos." });
        }

        // Compara a senha em texto puro com o hash salvo no MySQL
        const senhaValida = await bcrypt.compare(senha, aluno.senha);

        if (!senhaValida) {
            return res.status(401).json({ erro: "E-mail ou senha inválidos." });
        }

        res.status(200).json({ mensagem: `Login autorizado! Bem-vindo(a), ${aluno.nome}.` });
    } catch (erro) {
        res.status(500).json({ erro: "Erro interno ao verificar login." });
    }
};

module.exports = { listarAlunos, buscarAlunoPorId, criarAluno, atualizarAluno, deletarAluno, verificarLogin};
