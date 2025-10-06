const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const BD = './bd.json';

app.get('/alunos', (req, res)=>{
    const dados = JSON.parse(fs.readFileSync(BD, 'utf-8'));
    res.json(dados.alunos);
});

app.post('/alunos', (req, res) => {
    const dados = JSON.parse(fs.readFileSync(BD, 'utf-8'));
    const { nome, idade, serie, sexo } = req.body;

    // gera nova matrícula automática
    const matricula = dados.alunos.length ? dados.alunos[dados.alunos.length - 1].matricula + 1 : 1;

    const novoAluno = { matricula, nome, idade, serie, sexo };

    dados.alunos.push(novoAluno);
    fs.writeFileSync(BD, JSON.stringify(dados, null, 2));

    res.status(201).json(novoAluno);
});

//Rota para deletar um aluno
app.delete('/alunos/:matricula', (req, res) => {
    const dados = JSON.parse(fs.readFileSync(BD, 'utf-8'));
    const { matricula } = req.params; // pega a matrícula que vem da URL

    // filtra todos os alunos, exceto o que tem a matrícula enviada
    const novaLista = dados.alunos.filter(aluno => aluno.matricula != matricula);

    // se o tamanho não mudar, é porque não encontrou o aluno
    if (novaLista.length === dados.alunos.length) {
        return res.status(404).json({ erro: 'Aluno não encontrado!' });
    }

    // salva o novo conteúdo no bd.json
    dados.alunos = novaLista;
    fs.writeFileSync(BD, JSON.stringify(dados, null, 2));

    res.status(200).json({ mensagem: 'Aluno deletado com sucesso!' });
});


app.listen(3000, () => console.log("Servidor rodando na porta `http://localhost:3000/alunos`"));