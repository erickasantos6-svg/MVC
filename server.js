const express = require('express');
const cors = require('cors');
const cursoRoutes = require('./src/routes/curso.routes');
const alunoRoutes = require('./src/routes/aluno.routes');

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

app.use('/cursos', cursoRoutes);
app.use('/alunos', alunoRoutes);

app.listen(PORTA, () => {
    console.log(`Servidor MVC rodando na porta ${PORTA}`);
});