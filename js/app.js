let calculoTotal = 0;

function adicionar(){
    let produto = document.getElementById('produto').value;
    let nomeProduto = produto.split('-')[0];
    let valorProduto = produto.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    let preco = quantidade * valorProduto;
    let carrinho = document.getElementById('lista-produtos');
    
    if (!/^[1-9]\d*$/.test(quantidade)){
         alert('Insira uma quantidade válida.');
    }else{
        carrinho.innerHTML += `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$ ${preco}</span>
        </section>`;
        calculoTotal += preco;
        let valorFinal = document.getElementById('valor-total');
        valorFinal.textContent = `R$ ${calculoTotal}`;
        document.getElementById('quantidade').value = 0;
    }
    
        
    


        
}

function limpar(){
    document.getElementById('lista-produtos').innerHTML = '';
    calculoTotal = 0;
    document.getElementById('valor-total').textContent = 'R$ 0';
    

}





//<section class="carrinho__produtos" id="lista-produtos">
        //<section class="carrinho__produtos__produto">
          //<span class="texto-azul">1x</span> Celular <span class="texto-azul">R$1400</span>
        //</section>