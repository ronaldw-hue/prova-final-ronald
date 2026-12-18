let estoque: number = 10;

const estoqueEl = document.getElementById('estoque') as HTMLSpanElement;
const mensagemEl = document.getElementById('mensagem') as HTMLParagraphElement;
const btnAdicionar = document.getElementById('btn-adicionar') as HTMLButtonElement;
const btnRemover = document.getElementById('btn-remover') as HTMLButtonElement;

function atualizarInterface(): void {
    estoqueEl.innerText = estoque.toString();
    
    if (estoque === 0) {
        mensagemEl.innerText = "Produto indisponível";
    } else {
        mensagemEl.innerText = "";
    }
}

btnAdicionar.addEventListener('click', () => {
    estoque++;
    atualizarInterface();
});

btnRemover.addEventListener('click', () => {
    if (estoque > 0) {
        estoque--;
        atualizarInterface();
    }
});

atualizarInterface();
