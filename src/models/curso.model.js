const prisma = require('../config/prisma');

const listar = () => {
    return prisma.curso.findMany({
        include: { alunos: true }
    });
};

const criar = (dados) => {
    return prisma.curso.create({
        data: dados
    });
};

module.exports = { listar, criar };