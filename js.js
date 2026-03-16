// 1. Importações necessárias (Faltava isso!)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

// 2. Sua configuração
const firebaseConfig = {
    apiKey: "AIzaSyCay_dhTjrLOTFk5sD9tJxc0o0x0OD5gkI",
    authDomain: "projeto-yanes-b9032.firebaseapp.com",
    databaseURL: "https://projeto-yanes-b9032-default-rtdb.firebaseio.com",
    projectId: "projeto-yanes-b9032",
    storageBucket: "projeto-yanes-b9032.firebasestorage.app",
    messagingSenderId: "1001600893606",
    appId: "1:1001600893606:web:8bd4b6ece10d3b190a2a67",
    measurementId: "G-MZ6WDTDP63"
};

// 3. Inicialização
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 4. Referência e Elementos
const ledRef = ref(db, 'iot/dispositivos/esp32_01/leds/led1');
const btnLigar = document.getElementById('ligar');
const btnDesligar = document.getElementById('desligar');
const statusTexto = document.querySelector('.status'); // Para atualizar o texto do H3

// 5. Lógica dos Botões
btnLigar.addEventListener('click', () => {
    set(ledRef, { status: true });
});

btnDesligar.addEventListener('click', () => {
    set(ledRef, { status: false });
});

// 6. Atualização em Tempo Real (Escutando o banco)
onValue(ledRef, (snapshot) => {
    const data = snapshot.val();
    if (data && data.status === true) {
        btnLigar.style.backgroundColor = "#025225"; // Verde
        btnDesligar.style.backgroundColor = "";
        statusTexto.innerText = "Status: Ligado";
        statusTexto.style.color = "#2ecc71"
    } else {
        btnLigar.style.backgroundColor = "";
        btnDesligar.style.backgroundColor = "#e74c3c"; // Vermelho
        statusTexto.innerText = "Status: Desligado";
        statusTexto.style.color = "#ff0000"
    }
});