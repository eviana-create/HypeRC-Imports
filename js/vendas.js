import { db } from "../firebaseConfig.js";
import {
  collection,
  getDocs,
  addDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const produtoSelect = document.getElementById("produtoSelect");
const qtdVenda = document.getElementById("qtdVenda");
const listaVenda = document.getElementById("listaVenda");
const totalSpan = document.getElementById("total");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnFinalizar = document.getElementById("btnFinalizar");

let carrinho = [];

// CARREGAR PRODUTOS
const snap = await getDocs(collection(db, "produtos"));
snap.forEach(docSnap => {
  const p = docSnap.data();
  if (p.quantidade > 0) {
    const option = document.createElement("option");
    option.value = docSnap.id;
    option.textContent = `${p.nome} | ${p.tamanho} | R$ ${p.valorVenda}`;
    option.dataset.preco = p.valorVenda;
    option.dataset.estoque = p.quantidade;
    produtoSelect.appendChild(option);
  }
});

// ADICIONAR AO CARRINHO
btnAdicionar.addEventListener("click", () => {
  const opt = produtoSelect.selectedOptions[0];
  if (!opt) return;

  const qtd = Number(qtdVenda.value);
  const estoque = Number(opt.dataset.estoque);
  const preco = Number(opt.dataset.preco);

  if (qtd <= 0 || qtd >= estoque) {
    alert("Quantidade inválida, estoque não pode zerar.");
    return;
  }

  carrinho.push({
    id: opt.value,
    nome: opt.textContent,
    qtd,
    preco,
    estoqueAtual: estoque,
    subtotal: qtd * preco
  });

  atualizarLista();
  qtdVenda.value = "";
});

// ATUALIZAR LISTA
function atualizarLista() {
  listaVenda.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.subtotal;
    listaVenda.innerHTML += `
      <li>
        ${item.nome}<br>
        Qtde: ${item.qtd} | Subtotal: R$ ${item.subtotal.toFixed(2)}
      </li>
    `;
  });

  totalSpan.textContent = total.toFixed(2);
}

// FINALIZAR VENDA
btnFinalizar.addEventListener("click", async () => {
  if (carrinho.length === 0) return;

  // REGISTRAR VENDA
  await addDoc(collection(db, "vendas"), {
    itens: carrinho,
    total: Number(totalSpan.textContent),
    data: new Date()
  });

  // BAIXAR ESTOQUE
  for (const item of carrinho) {
    const estoqueRestante = item.estoqueAtual - item.qtd;

    if (estoqueRestante <= 0) {
      alert("Erro: estoque insuficiente.");
      return;
    }

    const ref = doc(db, "produtos", item.id);
    await updateDoc(ref, {
      quantidade: estoqueRestante
    });
  }

  alert("Venda finalizada com sucesso!");
  window.location.reload();
});

