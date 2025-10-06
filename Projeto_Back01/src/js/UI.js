import api from "./api.js";

const ui = {
    async renderizarAlunos(){
        try {
            const alunos = await api.obterAlunos();
            const tbody = document.querySelector('#tabela-alunos tbody');

            // Limpa tabela antes de renderizar
            tbody.innerHTML = "";

            // Cria uma linha para cada aluno
            alunos.forEach(aluno => {
                const tr = document.createElement('tr');
                
                tr.innerHTML = `
                    <td>${aluno.nome}</td>
                    <td>${aluno.idade}</td>
                    <td>${aluno.serie}</td>
                    <td>${aluno.sexo}</td>

                     <button onclick="ui.deletarAluno(${aluno.matricula})">Excluir</button>
                `;
                tbody.appendChild(tr);
            });

        } catch (error) {
            alert("Erro ao renderizar alunos!");
            throw error;
        }

    },

    async adicionarAluno(){
        const form = document.getElementById('form-aluno');

        form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome').value;
        const idade = document.getElementById('idade').value;
        const serie = document.getElementById('serie').value;
        const sexo = document.getElementById('sexo').value;

        const novoAluno = { nome, idade, serie, sexo };

        try {
            const alunoCriado = await api.adicionarAlunos(novoAluno);
            lert(`Aluno ${alunoCriado.nome} cadastrado com sucesso!`);
            form.reset();
        }catch (error) {
            console.error("Erro ao adicionar aluno:", error);
            }
            });
    },

    async deletarAluno(matricula){
        try {
            await api.deletarAluno(matricula);
            ui.renderizarAlunos();
        } catch (error) {
            alert("Erro ao deletar e renderizar.");
            throw error;
        }
    }

}

export default ui;
window.ui = ui;