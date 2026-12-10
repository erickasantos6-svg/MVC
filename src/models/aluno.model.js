const prisma = require('../config/prisma');

const listar = () => {
    return prisma.aluno.findMany({
        include: { curso: true },
        omit: { senha: true }
    });
};

const buscarPorId = (id) => {
    return prisma.aluno.findUnique({
        where: { id },
        include: { curso: true },
        omit: { senha: true }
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
const buscarPorEmail = (email) => {
    return prisma.aluno.findUnique({
        where: { email }
    });
};

module.exports = { listar, buscarPorId, buscarPorEmail, criar, atualizar, deletar };
