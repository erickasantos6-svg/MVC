const cursoModel = require('../models/curso.model');

const listarCursos = async (req, res) => {
    try {
        const cursos = await cursoModel.listar();
        res.status(200).json(cursos);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar cursos no MySQL" });
    }
};

const criarCurso = async (req, res) => {
    try {
        const novoCurso = await cursoModel.criar(req.body);
        res.status(201).json(novoCurso);
    } catch (erro) {
        console.log(erro);
        if (erro.code === 'P2002') {
            return res.status(400).json({ erro: "Este curso já existe!" });
        }
        res.status(500).json({ erro: "Erro ao criar curso no MySQL" });
    }
};

module.exports = { listarCursos, criarCurso };
