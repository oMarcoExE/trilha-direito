# Trilha do Direito: web, celular e tablet com progresso sincronizado

Este projeto tem três partes que usam o mesmo código e o mesmo banco de dados:

- **Web:** um site que você abre no navegador e pode instalar na tela inicial (PWA).
- **App Android:** um APK para celular e tablet, gerado automaticamente pelo GitHub.
- **Sincronização:** uma conta por e-mail (Supabase). Entrando com o mesmo e-mail nos três, o progresso é o mesmo em todos.

Tudo roda em planos gratuitos. Você precisa de uma conta no **Supabase** e de uma no **GitHub**.

## Como a sincronização funciona

- O app funciona **sem internet**. Tudo é salvo no aparelho e sincroniza quando houver conexão.
- Se você estudar no celular e no tablet **sem sincronizar entre os dois**, nada se perde: ao sincronizar, o app junta os dois (soma pontos, une lições concluídas, aulas lidas e dias de estudo).
- "Zerar progresso" em um aparelho zera em todos.
- Se alguém entrar com **outra conta** no mesmo aparelho, o app não mistura os progressos.
- Só são guardados o seu e-mail, o progresso do estudo e o que você marcou como lido. Nada mais.

## Passo 1. Criar o banco no Supabase (5 minutos)

1. Entre em https://supabase.com, crie a conta e clique em **New project**. Escolha um nome e uma senha do banco (guarde a senha, mas você não vai precisar dela no app) e a região mais próxima (por exemplo, São Paulo).
2. No menu da esquerda, abra **SQL Editor** > **New query**. Cole **todo** o conteúdo do arquivo `supabase/schema.sql` e clique em **Run**. Isso cria a tabela de progresso e as regras de segurança (cada pessoa só enxerga a própria linha).
3. Abra **Authentication** > **Sign In / Providers** > **Email**. Confira que o e-mail está ligado. Para uso pessoal, recomendo **desligar "Confirm email"**. Se deixar ligado, cada conta nova precisa clicar num link recebido por e-mail, e o envio gratuito do Supabase tem limite de poucos e-mails por hora.
4. Abra **Project Settings** > **API** (ou **Data API**) e copie dois valores:
   - **Project URL** (algo como `https://abcdefgh.supabase.co`)
   - **Publishable / anon public key** (uma chave longa)

   Esses dois valores são públicos por desenho. Quem protege seus dados é a regra de segurança do passo 2. **Nunca use a chave `service_role` neste projeto.**

Obs.: projetos gratuitos do Supabase são pausados após cerca de 1 semana sem uso. Se isso acontecer, é só clicar em **Restore** no painel.

## Passo 2. Colocar o projeto no GitHub

1. Entre em https://github.com, faça login e crie um repositório novo (**New repository**). Use o nome `trilha-direito`. Deixe **Public** (o GitHub Pages gratuito exige repositório público).
2. Extraia o arquivo ZIP no seu computador. Na página do repositório, clique em **uploading an existing file** e arraste o **conteúdo** da pasta extraída (as pastas `www`, `scripts`, `supabase`, `assets` e os arquivos soltos). Clique em **Commit changes**.
3. Crie os dois arquivos de automação. Eles ficam numa pasta oculta (`.github`), por isso é mais seguro criar pelo site:
   - Clique em **Add file** > **Create new file**. No nome, digite exatamente `.github/workflows/pages.yml` (o GitHub cria as pastas ao digitar as barras). Cole o conteúdo do arquivo `workflows/pages.yml` do ZIP e clique em **Commit changes**.
   - Repita com o nome `.github/workflows/android.yml` e o conteúdo de `workflows/android.yml`.
4. Ligue o site: **Settings** > **Pages** > em **Source**, escolha **GitHub Actions**.
5. **(Opcional)** A URL e a chave pública do seu Supabase já vêm preenchidas em `www/config.js`, então você pode pular este item. Se um dia trocar de projeto, guarde os novos dados assim: **Settings** > **Secrets and variables** > **Actions** > aba **Variables** > **New repository variable**. Crie duas variáveis:
   - `SUPABASE_URL` com o Project URL
   - `SUPABASE_ANON_KEY` com a chave anon/publishable

## Passo 3. Publicar o site

Na aba **Actions** do repositório, abra **Publicar site (GitHub Pages)** e clique em **Run workflow**. Em 1 ou 2 minutos o endereço aparece em **Settings** > **Pages**, no formato `https://SEU-USUARIO.github.io/trilha-direito/`.

Volte ao Supabase, em **Authentication** > **URL Configuration**, e coloque esse endereço em **Site URL** (e também em **Redirect URLs**). Isso faz o link de "Esqueci a senha" abrir o seu site.

No celular ou tablet, abra o endereço no navegador e use **Adicionar à tela inicial** se quiser instalar a versão web.

## Passo 4. Gerar o app Android (APK)

1. Na aba **Actions**, abra **Compilar app Android** e clique em **Run workflow**. Leva de 8 a 15 minutos na primeira vez.
2. Quando terminar (check verde), abra a execução e, no fim da página, em **Artifacts**, baixe **trilha-do-direito-apk**. Dentro do ZIP está o arquivo `.apk`.
3. Envie o APK para o celular e o tablet (cabo, Google Drive, e-mail) e abra. O Android vai pedir permissão para **instalar apps de fontes desconhecidas**: permita só para o app que você usou para abrir o arquivo.

O mesmo APK serve para celular e tablet. É um APK de teste (assinado com chave de depuração), ótimo para uso pessoal. Para publicar na Google Play seria preciso gerar uma versão assinada com a sua chave, o que não está incluído aqui.

## Passo 5. Usar nos três

Em cada aparelho (web, celular, tablet): abra **Perfil** > **Sincronização** > **Entrar** ou **Criar conta**, sempre com o **mesmo e-mail e senha**. A partir daí o progresso acompanha você. O botão **Sincronizar agora** força a atualização.

## Se algo der errado

- **A execução do Android falhou:** abra a execução em **Actions**, clique na etapa em vermelho e copie as últimas linhas do erro. Com isso é fácil corrigir.
- **"A sincronização não está configurada":** confira se `www/config.js` está com a URL e a chave preenchidas (ou se as variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` existem sem erro de digitação). Corrija e rode de novo os dois workflows.
- **Erro ao criar conta ou entrar:** confira o passo 1 e se a tabela foi criada (**Table Editor** deve mostrar `progress`).
- **O site não atualizou no aparelho:** feche e abra de novo o app ou o navegador. O site atualiza sozinho na próxima abertura com internet.

## Para quem quiser mexer no código

- Todo o app está em `www/index.html` (um arquivo só, sem etapa de compilação).
- Teste local: `cd www && python3 -m http.server 8080` e abra http://localhost:8080.
- O Android é gerado pelo Capacitor a partir da pasta `www`. Localmente, com Node 24, Java 21 e o Android SDK: `npm install`, `npx cap add android`, `npx capacitor-assets generate --android`, `npx cap sync android` e `cd android && ./gradlew assembleDebug`.
- `scripts/make-icons.js` recria os ícones. As fontes (Bricolage Grotesque e Figtree) estão em `www/fonts` sob a licença SIL OFL.
