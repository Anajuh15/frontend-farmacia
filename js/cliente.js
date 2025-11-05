// Função assíncrona para enviar os dados do formulário de clientes ao servidor
async function enviaFormulario() {
    // Recupera os dados do formulário e organiza em um objeto JSON
    const clienteDTO = {
        "nome": document.querySelectorAll("input")[0].value,               // Nome do cliente
        "cpf": document.querySelectorAll("input")[1].value,                // CPF do cliente
    }

    try {
        // Envia uma requisição POST para o servidor com os dados do cliente
        const respostaServidor = await fetch("http://localhost:3333/novo/cliente", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json' // Define o tipo de conteúdo como JSON
            },
            body: JSON.stringify(clienteDTO)        // Converte o objeto clienteDTO em uma string JSON para envio
        });
    
        // Verifica se a resposta do servidor não foi bem-sucedida
        if (!respostaServidor.ok) {
            throw new Error("Erro ao enviar os dados para o servidor. Entre em contato com o administrador do sistema.");
        }
    
        // Notifica o usuário em caso de sucesso
        alert("Cliente cadastrado com sucesso!");
    } catch (error) {
        // Trata erros de rede ou problemas no envio da requisição
        console.log(error);
        alert(`Erro ao se comunicar com o servidor. ${error}`);
    }
}

    // Função assíncrona para recuperar a lista de livros do servidor
    async function recuperarListaLivros() {
        try {
            // Faz uma requisição GET para obter a lista de livros
            const respostaServidor = await fetch('http://localhost:3333/lista/clientes');
    
            // Verifica se a resposta não foi bem-sucedida
            if (!respostaServidor.ok) {
                throw new Error("Erro ao recuperar a lista de livros.");
            }
    
            // Converte a resposta em JSON
            const listaDeLivros = await respostaServidor.json();
    
            // Valida se a resposta é um array e chama a função para criar a tabela
            if (Array.isArray(listaDeClientes)) {
                criarTabelaLivros(listaDeClientes);
            } else {
                console.error("Resposta da API inválida:", listaDeClientes);
            }
        } catch (error) {
            // Trata erros na recuperação da lista de livros
            console.error("Erro ao recuperar a lista de clientes:", error.message);
        }
    }

    // Função assíncrona para criar a tabela de clientes na interface
    async function criarTabelaLivros(clientes) {
        try {
            // Seleciona o elemento <tbody> da tabela onde os dados serão inseridos
            const tBody = document.querySelector('tbody');
    
            // Remove as linhas antigas para evitar duplicação ao atualizar a tabela
            tBody.innerHTML = "";
    
            // Itera sobre cada cliente da lista recebida
            clientes.forEach(cliente => {
                const tr = document.createElement('tr'); // Cria uma nova linha na tabela

                // Cria e adiciona a célula para o ID do cliente
                const tdId = document.createElement('td');
                tdId.textContent = cliente.idCliente;
                tr.appendChild(tdId);

                // Cria e adiciona a célula para o nome do cliente
                const tdNome = document.createElement('td');
                tdNome.textContent = cliente.nomeCliente;
                tr.appendChild(tdNome);

                // Cria e adiciona a célula para o CPF do cliente
                const tdCpf = document.createElement('td');
                tdCpf.textContent = cliente.cpfCliente;
                tr.appendChild(tdCpf);

                // Cria a célula de ações (botões de editar e deletar)
                const tdAcoes = document.createElement('td');

                // Adiciona o botão de editar com ícone
                const imgEditar = document.createElement('img');
                imgEditar.src = './assets/icons/pencil-square.svg';
                imgEditar.alt = 'Editar';
                imgEditar.classList.add('btn-editar');
                tdAcoes.appendChild(imgEditar);

                // Adiciona o botão de deletar com ícone
                const imgDeletar = document.createElement('img');
                imgDeletar.src = './assets/icons/trash-fill.svg';
                imgDeletar.alt = 'Deletar';
                imgDeletar.classList.add('btn-deletar');
                tdAcoes.appendChild(imgDeletar);

                // Adiciona a célula de ações na linha
                tr.appendChild(tdAcoes);

                // Adiciona a linha completa na tabela
                tBody.appendChild(tr);
            });
        } catch (error) {
            // Trata erros ao criar a tabela de clientes
            console.error("Erro ao criar a tabela de clientes:", error.message);
        }
    }