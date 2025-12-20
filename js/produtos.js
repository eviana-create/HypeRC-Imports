import { db, auth } from "../firebaseConfig.js";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const nome = document.getElementById("nome");
const categoria = document.getElementById("categoria");
const tipo = document.getElementById("tipo");
const tipoCustom = document.getElementById("tipoCustom");
const marca = document.getElementById("marca");
const tamanho = document.getElementById("tamanho");
const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const btnLogout = document.getElementById("btnLogout");
const valorCompra = document.getElementById("valorCompra");
const valorVenda = document.getElementById("valorVenda");

const tiposPorCategoria = {
  camisa: ["Manga Longa", "Manga Curta", "Regata", "Polo", "Social"],
  calca: ["Jeans", "Tactel", "Moletom", "Sarja"],
  bermuda: ["Jeans", "Tactel", "Moletom"]
};


let editandoId = null;

// LOGOUT
btnLogout.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "index.html";
});

// SALVAR / EDITAR
btnSalvar.addEventListener("click", async () => {
  if (
    !nome.value ||
    !categoria.value ||
    (!categoria.value && tipoCustom.value) ||
    !marca.value ||
    !tamanho.value ||
    quantidade.value <= 0 ||
    valorCompra.value <= 0 ||
    valorVenda.value <= 0
  ) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  const qtd = Number(quantidade.value);
  const compra = Number(valorCompra.value);
  const venda = Number(valorVenda.value);

  const dados = {
  nome: nome.value,
  categoria: categoria.value,
  tipo: tipoCustom.value || tipo.value,
  marca: marca.value,
  tamanho: tamanho.value,
  quantidade: qtd,
  valorCompra: compra,
  valorVenda: venda,
  subtotal: venda * qtd,
  lucro: (venda - compra) * qtd
};


  if (editandoId) {
    await updateDoc(doc(db, "produtos", editandoId), dados);
    editandoId = null;
    btnSalvar.textContent = "Salvar";
    btnCancelar.style.display = "none";
  } else {
    await addDoc(collection(db, "produtos"), {
      ...dados,
      criadoEm: new Date()
    });
  }

  limparFormulario();
  
  valorCompra.value = "";
  valorVenda.value = "";
});

// CANCELAR
btnCancelar.addEventListener("click", () => {
  limparFormulario();
  editandoId = null;
  btnSalvar.textContent = "Salvar";
  btnCancelar.style.display = "none";
});

// LISTAGEM
const q = query(collection(db, "produtos"), orderBy("criadoEm"));

onSnapshot(q, snapshot => {
  lista.innerHTML = "";

  snapshot.forEach(docSnap => {
    const p = docSnap.data();
    const id = docSnap.id;

    const li = document.createElement("li");
    li.innerHTML = `
      <li>
      <strong>${p.nome}</strong><br>
      Categoria: ${p.categoria} | ${p.tipo}<br>
      Marca: ${p.marca}<br>
      Tamanho: ${p.tamanho}<br>
      Qtde: ${p.quantidade}<br>
      Compra: R$ ${p.valorCompra.toFixed(2)}<br>
      Venda: R$ ${p.valorVenda.toFixed(2)}<br>
      Subtotal: <strong>R$ ${p.subtotal.toFixed(2)}<strong><br>
      Lucro: <strong>R$ ${p.lucro.toFixed(2)}<strong><br>
      <Button class="editar" data-id="${id}">Editar</Button>
      <Button class="Excluir" data-id="${id}">Excluir</Button>
      </li>
      <br>
    `;

    lista.appendChild(li);
  });

  ativarBotoes();
});

// BOTÕES
function ativarBotoes() {
  document.querySelectorAll(".editar").forEach(btn => {
    btn.onclick = () => carregarEdicao(btn.dataset.id);
  });

  document.querySelectorAll(".excluir").forEach(btn => {
    btn.onclick = () => excluirProduto(btn.dataset.id);
  });
}

// EDITAR
function carregarEdicao(id) {
  onSnapshot(doc(db, "produtos", id), snap => {
    const p = snap.data();
    nome.value = p.nome;
    categoria.value = p.categoria;
    marca.value = p.marca;
    tamanho.value = p.tamanho;
    quantidade.value = p.quantidade;
    valorCompra.value = p.valorCompra;
    valorVenda.value = p.valorVenda;

    editandoId = id;
    btnSalvar.textContent = "Atualizar";
    btnCancelar.style.display = "inline";
  });
}

// EXCLUIR
async function excluirProduto(id) {
  if (!confirm("Deseja excluir este produto?")) return;
  await deleteDoc(doc(db, "produtos", id));
}

// LIMPAR
function limparFormulario() {
  nome.value = "";
  categoria.value = "";
  marca.value = "";
  tamanho.value = "";
  quantidade.value = "";
}

categoria.addEventListener("change", () => {
  tipo.innerHTML = `<option value="">Tipo</option>`;

  if (!tiposPorCategoria[categoria.value]) return;

  tiposPorCategoria[categoria.value].forEach(t => {
    const option = document.createElement("option");
    option.value = t;
    option.textContent = t;
    tipo.appendChild(option);
  });
});

