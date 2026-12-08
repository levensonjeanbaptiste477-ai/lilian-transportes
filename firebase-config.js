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
  apiKey: "COLE_AQUI_apiKey",
  authDomain: "COLE_AQUI.firebaseapp.com",
  projectId: "COLE_AQUI_projectId",
  messagingSenderId: "COLE_AQUI",
  appId: "COLE_AQUI"
};

export const configurado = !String(firebaseConfig.apiKey).startsWith("COLE_AQUI");

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
