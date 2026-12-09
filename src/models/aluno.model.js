const prisma = require('../config/prisma');

const listar = () => {
    return prisma.aluno.findMany({
        include: { curso: true }
    });
};

const buscarPorId = (id) => {
    return prisma.aluno.findUnique({
        where: { id },
        include: { curso: true }
    });
};

const criar = (dados) => {
    return prisma.aluno.create({
        data: dados,
        include: { curso: true }
    });
};

const atualizar = (id, dados) => {
    return prisma.aluno.update({
        where: { id },
        data: dados,
        include: { curso: true }
    });
};

const deletar = (id) => {
    return prisma.aluno.delete({
        where: { id }
    });
};

module.exports = { listar, buscarPorId, criar, atualizar, deletar };