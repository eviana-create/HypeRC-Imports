import { db } from "../firebaseConfig.js";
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

const nome = document.getElementById("nome");
const tamanho = document.getElementById("tamanho");
const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

let editandoId = null;

// SALVAR ou EDITAR
btnSalvar.addEventListener("click", async () => {
  if (!nome.value || !tamanho.value || quantidade.value <= 0) {
    alert("Preencha corretamente. Estoque não pode ser zero.");
    return;
  }

  if (editandoId) {
    // EDITAR
    await updateDoc(doc(db, "produtos", editandoId), {
      nome: nome.value,
      tamanho: tamanho.value,
      quantidade: Number(quantidade.value)
    });

    editandoId = null;
    btnSalvar.textContent = "Salvar";
    btnCancelar.style.display = "none";
  } else {
    // NOVO
    await addDoc(collection(db, "produtos"), {
      nome: nome.value,
      tamanho: tamanho.value,
      quantidade: Number(quantidade.value),
      criadoEm: new Date()
    });
  }

  limparFormulario();
});

// CANCELAR EDIÇÃO
btnCancelar.addEventListener("click", () => {
  limparFormulario();
  editandoId = null;
  btnSalvar.textContent = "Salvar";
  btnCancelar.style.display = "none";
});

// LISTAGEM EM TEMPO REAL
const q = query(collection(db, "produtos"), orderBy("criadoEm"));

onSnapshot(q, snapshot => {
  lista.innerHTML = "";

  snapshot.forEach(docSnap => {
    const p = docSnap.data();
    const id = docSnap.id;

    const li = document.createElement("li");
    li.innerHTML = `
      ${p.nome} | ${p.tamanho} | Qtde: ${p.quantidade}
      <button data-id="${id}" class="editar">Editar</button>
      <button data-id="${id}" class="excluir">Excluir</button>
    `;

    lista.appendChild(li);
  });

  ativarBotoes();
});

// ATIVAR EDITAR / EXCLUIR
function ativarBotoes() {
  document.querySelectorAll(".editar").forEach(btn => {
    btn.onclick = () => carregarEdicao(btn.dataset.id);
  });

  document.querySelectorAll(".excluir").forEach(btn => {
    btn.onclick = () => excluirProduto(btn.dataset.id);
  });
}

// CARREGAR PRODUTO PARA EDIÇÃO
function carregarEdicao(id) {
  onSnapshot(doc(db, "produtos", id), snap => {
    const p = snap.data();
    nome.value = p.nome;
    tamanho.value = p.tamanho;
    quantidade.value = p.quantidade;

    editandoId = id;
    btnSalvar.textContent = "Atualizar";
    btnCancelar.style.display = "inline";
  });
}

// EXCLUIR PRODUTO
async function excluirProduto(id) {
  if (!confirm("Deseja excluir este produto?")) return;
  await deleteDoc(doc(db, "produtos", id));
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
  nome.value = "";
  tamanho.value = "";
  quantidade.value = "";
}
