// Seleção de elementos (Capturando elementos do HTML para o JS)
const sessaoLogin = document.querySelector("#sessao-login");// Seção de login inteira
const painelControle = document.querySelector("#painel-controle");// Dashboard
const formulario = document.querySelector("#formulario-login");// Form de login
const imagemProduto = document.querySelector("#foto-produto");// A tag <img> do produto
const campoStatus = document.querySelector("#status-sistema");// Div para mensagens de feedback


// Validação de um formulário e login
// Adicionamos um escutador de 'submit' no formulário
formulario.addEventListener("submit",function(evento){
    evento.preventDefault(); // Impede que a página recarregue ao clicar no botão
// Capturamos os valores digitados pelo usuário (nos inputs)
const user = document.querySelector("#usuario").value;
const pass = document.querySelector("#senha").value;

// Verificação simples de credenciais
if(user === "admin" & pass === "123"){
    alert("Login efetuado com sucesso!"); // Uso do alerta (requisito)
    sessaoLogin.classList.add("oculto"); // Esconde o login
    painelControle.classList.remove("oculto"); // Mostra o dashboard
}else{
    alert("Dados incorretos. Tenta admin / 123"); // Alerta de erro
}
});

// Manipulação de imagens
// Função para o botão PRÓXIMO
document.querySelector("#proximo").addEventListener("click", () =>{
    ponteiroImagem++;
});

document.querySelector("#proximo").addEventListener("click", () =>{
    imagemProduto,src = listaImagens[ponteiroImagem];
});

// Função para o botão ANTERIOR
document.querySelector("#anterior").addEventListener("click", () =>{
    ponteiroImagem--; // Incremento de índice
    // Se o índice for menor que zero, vai para a última imagem da lista
    if(ponteiroImagem < 0){
        ponteiroImagem = listaImagens.length -1;
    }
    // Altera o atributo "src" da imagem dinamicamente através do DOM
    imagemProduto.src = listaImagens[ponteiroImagem];
});

// Prompts e gerenciamento de eventos do usuário
// Evento para o botão de informações
document.querySelector("#btn-info").addEventListener("click", () =>{
    // Uso do prompt para caputrar entrada do usuário (requisito)
    const nomeInteressado = prompt("Para que você deseja gerar o relatório");
    if(nomeInteressado){
        // Manipulando o texto de um elemento via DOM baseado no prompt
        campoStatus.innerHTML = `<p style="color:blue">Relatório gerado para: <strong>${nomeInteressado}</strong></p>`;
    }
});

// Evento para o botão de estoque
document.querySelector("#btn-estoque").addEventListener("click", () => {
    // Altere o conteúdo de uma div e sua solicitação via JS
    campoStatus.innerHTML = `<p style="color:orange">Verificando o banco de dados...</p>`;
    // Simula um delay de resposta com o setTimeout
    setTimeout(() => {
        campoStatus.innerHTML = `<p style="color:red>Atenção: Apenas 2 unidades no estoque!</p>`;
    
    }, 1500);
});

// Evento de LOGOUT (sair)
document.querySelector("#btn-sair").addEventListener("click", () =>{
    // Uso de confirm (alerta de confirmação)
    const confirmaSair = confirm("deseja realmente encerrar a sessão?");
    if(confirmaSair){
        location.reload(); // Recarrega a página, voltando para o estado inicial (login)
    }
});