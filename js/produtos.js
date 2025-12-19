import { db } from "../firebaseConfig.js";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const nome = document.getElementById("nome");
const tamanho = document.getElementById("tamanho");
const quantidade = document.getElementById("quantidade");
const lista = document.getElementById("lista");

document.getElementById("btnSalvar").addEventListener("click", async () => {

  if (!nome.value || !tamanho.value || quantidade.value <= 0) {
    alert("Preencha corretamente. Estoque não pode ser zero.");
    return;
  }

  await addDoc(collection(db, "produtos"), {
    nome: nome.value,
    tamanho: tamanho.value,
    quantidade: Number(quantidade.value),
    criadoEm: new Date()
  });

  nome.value = "";
  tamanho.value = "";
  quantidade.value = "";
});

const q = query(collection(db, "produtos"), orderBy("criadoEm"));

onSnapshot(q, snapshot => {
  lista.innerHTML = "";
  snapshot.forEach(doc => {
    const p = doc.data();
    lista.innerHTML += `
      <li>
        ${p.nome} | ${p.tamanho} | Qtde: ${p.quantidade}
      </li>
    `;
  });
});
