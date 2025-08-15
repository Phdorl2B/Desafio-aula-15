let valores = [];
let res = document.getElementById('res');

function selecionar() {
    let n1 = Number(document.getElementById('nbm').value);

    // Verifica se está entre 0 e 100 e se não está repetido
    if (n1 >= 0 && n1 <= 100 && !valores.includes(n1)) {
        valores.push(n1);
        res.innerHTML = valores.join(', '); // Exibe os valores selecionados
    } else {
        res.innerHTML = "Valor inválido ou repetido!";
    }
}


let lista = document.getElementById('flista');
function finalizar() {
    if (valores.lenght === 0) {
        res.innerHTML = "Nenhum valor foi selecionado.";
        ;
}
     else {
        let item = document.createElement('option')
        item.text = ` ${valores}.`;
        lista.appendChild(item);
        valores = []; // Limpa a lista de valores após finalizar        
     }


}
        