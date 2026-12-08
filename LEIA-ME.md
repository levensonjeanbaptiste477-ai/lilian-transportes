# Lilian Transportes — site + painel da TI

## Arquivos

| Arquivo | Para quê |
|---|---|
| `index.html` | Site público (sem acesso TI). Candidatura, contato e cotação gravam no Firebase |
| `admin.html` | Painel da TI com login (e-mail + senha). **Não tem link no site**; só a equipe conhece o endereço |
| `style.css` | Estilos compartilhados |
| `firebase-config.js` | Dados do seu projeto Firebase (você preenche) |
| `firestore.rules` | Regras de segurança (você cola no console) |

Mantenha na mesma pasta as imagens que o site já usa: `lilian-logo.pnj.png` e `new logo lilian.png`
(os nomes foram mantidos exatamente como estavam no código original).

## Passo a passo

### 1. Criar o projeto Firebase
1. Acesse https://console.firebase.google.com → **Adicionar projeto** (pode desativar o Google Analytics).
2. Na tela inicial do projeto, clique no ícone **Web `</>`** → dê um apelido → **Registrar app**.
3. Copie o bloco `firebaseConfig` e cole em `firebase-config.js`, substituindo os `COLE_AQUI`.

### 2. Ativar os serviços
- **Firestore Database** → Criar banco de dados → local `southamerica-east1` (São Paulo) → modo produção.
- **Authentication** → Primeiros passos → **E-mail/senha** → ativar.
- **Não ative o Storage.** Os anexos (até 700 KB) são guardados em Base64 dentro do próprio Firestore, então o projeto roda no plano gratuito **Spark**, sem cartão.

### 3. Criar o usuário da TI
1. Authentication → **Usuários** → **Adicionar usuário** → e-mail e senha forte.
2. Copie o **UID** que aparece na lista.
3. Em Authentication → **Configurações** → **Ações do usuário**, desmarque **"Ativar criação (inscrição)"**, para que ninguém de fora consiga criar conta.

### 4. Colocar as regras
1. Abra `firestore.rules`, troque `COLE_O_UID_AQUI` pelo UID, copie tudo e cole em Firestore → **Regras** → **Publicar**.

### 5. Publicar no GitHub Pages
1. Suba todos os arquivos para o repositório.
2. Settings → Pages → Branch `main` / pasta `/ (root)` → Save.
3. No Firebase: Authentication → Configurações → **Domínios autorizados** → adicione `seuusuario.github.io` (ou seu domínio próprio).
4. O painel fica em `https://seuusuario.github.io/seu-repo/admin.html`.

## Como funciona
- Visitante envia currículo, contato ou cotação → vai para o Firestore, e o anexo (até 700 KB) vai junto, em Base64, no mesmo documento.
- A TI entra em `admin.html` → vê tudo em tempo real, com bipe, contador de não lidas e botão **Baixar** do anexo.
- Vagas e notícias cadastradas no painel aparecem para **todos** os visitantes.

## Segurança
- A senha deixou de existir no código. O login é do Firebase Authentication.
- As regras permitem que visitantes apenas **criem** registros (com tamanho e formato validados); só o UID da TI consegue ler, editar ou apagar.
- A `apiKey` do Firebase pode ficar pública no GitHub. Quem protege os dados são as regras.
- Recomendado depois: ativar o **App Check** (reCAPTCHA) no Firebase para reduzir spam de robôs.
- Os currículos têm dados pessoais (LGPD): apague os antigos pelo painel quando não precisar mais.
