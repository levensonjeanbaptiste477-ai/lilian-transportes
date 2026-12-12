// =========================================================
// CONFIGURAÇÃO DO FIREBASE — Lilian Transportes
// Cole abaixo os dados do seu projeto (Console Firebase →
// Configurações do projeto → Seus apps → Configuração do SDK).
// Essas chaves podem ficar no GitHub: quem protege os dados
// são as regras (firestore.rules), não a chave.
// Este projeto usa só Firestore + Authentication (plano gratuito Spark).
// =========================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyAkuk7cVNXZLuPc5mlzdFyvIchO7qdJrgs",
  authDomain: "lilian-transportes.firebaseapp.com",
  projectId: "lilian-transportes",
  messagingSenderId: "970120379402",
  appId: "1:970120379402:web:1d1c46e6583290c44633f3"
};

export const configurado = !String(firebaseConfig.apiKey).startsWith("COLE_AQUI");

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
