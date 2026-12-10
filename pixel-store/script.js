function exibirBoasVindas(){
    let boasVindas = document.getElementById("respostaContato")
    let nomeUser = document.getElementById("nomeEntrou").value

    boasVindas.textContent = ("Seja muito bem vindo, " + nomeUser + "!")
}

function modoPromocao(){
    let promoMouse = document.getElementById("cardMouse");
    let descontoMouse = document.getElementById("descontoMouse");
    let precoMouse = document.getElementById("precoMouse");

    if (promoMouse) {
        promoMouse.style.border = "1px solid var(--destaque)";
        promoMouse.style.boxShadow = "0 0 20px var(--destaque)";
        descontoMouse.textContent = "20% OFF";
        descontoMouse.style.backgroundColor = "#ff4d4d";
        descontoMouse.style.color = "#ffffff";
        precoMouse.textContent = "R$ 99,90";
    }

    let promoControle = document.getElementById("cardControle");
    let descontoControle = document.getElementById("descontoControle");
    let precoControle = document.getElementById("precoControle");

    if (promoControle) {
        promoControle.style.border = "1px solid var(--destaque)";
        promoControle.style.boxShadow = "0 0 20px var(--destaque)";
        descontoControle.textContent = "40% OFF";
        descontoControle.style.backgroundColor = "#ff4d4d";
        descontoControle.style.color = "#ffffff";
        precoControle.textContent = "R$ 185,00";
    }
}
