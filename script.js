document.addEventListener("DOMContentLoaded", () => {
    const botoesTamanho = document.querySelectorAll('.btn_quadrado');
    const textoSelecao = document.querySelector('.selecionado');

    botoesTamanho.forEach(botao => {
        botao.addEventListener('click', () => {
            textoSelecao.innerText = "Tamanho Selecionado: " + botao.innerText;
            botoesTamanho.forEach(b => b.style.borderColor = "#ddd");
            botao.style.borderColor = "#ee4d2d";
        });
    });

    const miniaturas = document.querySelectorAll('#miniaturas img');
    const fotoPrincipal = document.querySelector('#foto_principal img');

    miniaturas.forEach(miniatura => {
        miniatura.addEventListener('click', () => {
            fotoPrincipal.src = miniatura.src;
            miniaturas.forEach(img => img.style.borderColor = "#ddd");
            miniatura.style.borderColor = "#ee4d2d";
            
            console.log("Foto alterada para: " + miniatura.alt);
        });
    });
    const btnComprar = document.querySelector('#btn_comprar');
    if (btnComprar) {
        btnComprar.addEventListener('click', () => {
            alert("Produto adicionado ao carrinho!");
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const btnVoltar = document.querySelector("#btn-voltar-login");
    if (btnVoltar) {
        btnVoltar.addEventListener("click", () => {
            console.log("Voltando para Login...");
            window.location.href = "login.html";
        });
    }
    const btnEnviar = document.querySelector("#btn-enviar-redefinir");
    if (btnEnviar) {
        btnEnviar.addEventListener("click", () => {
            const emailInput = document.querySelector("#email-redefinir");
            
            if (emailInput && emailInput.value !== "") {
                alert(`Se o e-mail ${emailInput.value} estiver cadastrado, um link de recuperação será enviado.`);
                window.location.href = "../index.html"; 
            } else {
                alert("Por favor, preencha o campo de e-mail.");
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const inputFile = document.querySelector("#foto-perfil");
    const labelArquivo = document.querySelector("#nome-arquivo");

    if (inputFile) {
        inputFile.addEventListener("change", () => {
            labelArquivo.innerText = inputFile.files[0] ? inputFile.files[0].name : "Nenhum arquivo escolhido";
        });
    }
    const btnSair = document.querySelector("#btn-sair");
    if (btnSair) {
        btnSair.addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }
    const form = document.querySelector("#form-cadastro");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Cadastro realizado com sucesso!");
            window.location.href = "../index.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const inputFile = document.querySelector("#foto-perfil");
    const labelArquivo = document.querySelector("#nome-arquivo");

    if (inputFile) {
        inputFile.addEventListener("change", () => {
            labelArquivo.innerText = inputFile.files[0] ? inputFile.files[0].name : "Nenhum arquivo escolhido";
        });
    }

    const btnSair = document.querySelector("#btn-sair");
    if (btnSair) {
        btnSair.addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }

    const form = document.querySelector("#form-cadastro");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Cadastro realizado com sucesso!");
            window.location.href = "../index.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const inputFotoFunc = document.querySelector("#foto-func");
    const labelFotoFunc = document.querySelector("#nome-arquivo-func");

    if (inputFotoFunc) {
        inputFotoFunc.addEventListener("change", () => {
            labelFotoFunc.innerText = inputFotoFunc.files[0] ? inputFotoFunc.files[0].name : "Nenhum arquivo escolhido";
        });
    }

    const formFunc = document.querySelector("#form-cadastro-func");
    if (formFunc) {
        formFunc.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Funcionário cadastrado com sucesso!");
            window.location.href = "../index.html";
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    // Lógica para o formulário de Cupom
    const formCupom = document.querySelector("#form-cadastro-cupom");
    if (formCupom) {
        formCupom.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Cupom cadastrado com sucesso!");
            window.location.href = "../index.html";
        });
    }

    // Botão Sair
    const btnSair = document.querySelector("#btn-sair");
    if (btnSair) {
        btnSair.addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }
});