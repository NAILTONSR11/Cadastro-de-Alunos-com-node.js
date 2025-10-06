const api = {
    async obterAlunos(){
        try {
            const response = await fetch('http://localhost:3000/alunos');
            return await response.json();
        } catch (error) {
            alert("Erro ao buscar dados de alunos!");
            throw error;
        }
    },

    async adicionarAlunos(alunos){
        try {
            const response = await fetch('http://localhost:3000/alunos', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(alunos)
            });

            return await response.json();

        } catch (error) {
            alert("Erro ao cadastrar novo Aluno!");
            throw error;
        }
    },

    async deletarAluno(matricula) {
        try {
            const response = await fetch(`http://localhost:3000/alunos/${matricula}`, {
                method: "DELETE"
            });
            return await response.json();
        } catch (error) {
            alert("Erro ao deletar aluno!");
            throw error;
        }
}


}

export default api;
