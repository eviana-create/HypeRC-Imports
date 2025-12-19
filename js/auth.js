import { auth } from "../firebaseConfig.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js"

document.getElementById("btgLogin").addEventListener("click", async () => {
    const email = document.getElementById("email").Value;
    const senha = document.getElementById("senha").Value;

    try {
        await signInWithEmailAndPassword(auth, email, senha);
        window.location.href = "produtos.html";
    } catch (error) {
        alert("Erro no login");
        console.error(error)
    }
});