import { auth } from "../firebaseConfig.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js"

document.getElementById("btnLogin").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  console.log("EMAIL:", email);
  console.log("SENHA:", senha);

  try {
    await signInWithEmailAndPassword(auth, email, senha);
    window.location.href = "produtos.html";
  } catch (error) {
    alert(error.message);
    console.error(error);
  }
});
