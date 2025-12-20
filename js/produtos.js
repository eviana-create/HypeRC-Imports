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
const marca = document.getElementById("marca");
const tamanho = document.getElementById("tamanho");
const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const btnLogout = document.getElementById("btnLogout");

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
    !marca.value ||
    !tamanho.value ||
    quantidade.value <= 0
  ) {
    alert("Preencha todos os campos. Estoque não pode ser zero.");
    return;
  }

  const dados = {
    nome: nome.value,
    categoria: categoria.value,
    marca: marca.value,
    tamanho: tamanho.value,
    quantidade: Number(quantidade.value)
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
      <strong>${p.nome}</strong><br>
      Categoria: ${p.categoria}<br>
      Marca: ${p.marca}<br>
      Tamanho: ${p.tamanho} | Qtde: ${p.quantidade}
      <br>
      <button class="editar" data-id="${id}">Editar</button>
      <button class="excluir" data-id="${id}">Excluir</button>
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
