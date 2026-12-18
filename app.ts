const produtos = document.querySelectorAll<HTMLElement>('.produto');

produtos.forEach((produto) => {
    let estoque: number = 10;

    const quantidade = produto.querySelector<HTMLSpanElement>('.quantidade');
    const mensagem = produto.querySelector<HTMLParagraphElement>('.mensagem');
    const botaoRemover = produto.querySelector<HTMLButtonElement>('.remover');
    const botaoAdicionar = produto.querySelector<HTMLButtonElement>('.adicionar');

    if (!quantidade || !mensagem || !botaoRemover || !botaoAdicionar) {
        throw new Error('Elementos do produto não encontrados.');
    }

    const elementos = { quantidade, mensagem, botaoRemover, botaoAdicionar };

    function atualizarEstoque(): void {
        elementos.quantidade.textContent = estoque.toString();
        elementos.mensagem.textContent = estoque === 0 ? 'Produto indisponível' : '';
        elementos.botaoRemover.disabled = estoque === 0;
    }

    elementos.botaoAdicionar.addEventListener('click', () => {
        estoque++;
        atualizarEstoque();
    });

    elementos.botaoRemover.addEventListener('click', () => {
        if (estoque > 0) {
            estoque--;
            atualizarEstoque();
        }
    });

    atualizarEstoque();
});
