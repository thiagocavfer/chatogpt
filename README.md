# chatoGPT

> Uma simples pergunta. Uma desnecessária dissertação.

Chat humorístico que transforma qualquer pergunta em uma resposta longa, rebuscada e propositalmente sem nexo.

## Tecnologias

- HTML5
- CSS3 responsivo
- JavaScript puro (ES6+)
- LocalStorage para o histórico de conversas, exclusivamente no navegador

Não há dependência de Node.js, banco de dados, servidor backend, Docker, Laravel, LERD ou API externa. O JavaScript combina modelos de frases e trechos aleatórios com a pergunta do usuário. Não utiliza um modelo de inteligência artificial real.

## Executar localmente

Extraia o ZIP e abra o arquivo `index.html` no navegador. Para simular uma hospedagem HTTP, caso tenha Python 3 instalado, execute dentro da pasta do projeto:

```bash
python3 -m http.server 8000
```

Acesse <http://localhost:8000>. Encerre com Ctrl+C.

## Publicar gratuitamente no GitHub Pages

### 1. Criar o repositório

1. Acesse <https://github.com/new>.
2. Informe o nome `chatogpt`.
3. Selecione a visibilidade **Public** (necessária para o GitHub Pages no plano gratuito).
4. Não adicione README, .gitignore ou licença na criação: os dois primeiros já existem neste pacote.
5. Clique em **Create repository**.

### 2. Enviar os arquivos

Abra o terminal **na pasta que contém o index.html extraído**.

Substitua `SEU_USUARIO` pelo nome da sua conta no GitHub.

```bash
git init
git add .
git commit -m "Publica versão inicial do chatoGPT"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/chatogpt.git
git push -u origin main
```

Caso prefira SSH, use `git@github.com:SEU_USUARIO/chatogpt.git` no comando de configuração do remoto.

Também é possível fazer upload dos arquivos diretamente pela interface do GitHub, em **Add file > Upload files**. Mantenha `index.html`, `style.css`, `app.js` e `.nojekyll` na raiz do repositório.

### 3. Habilitar o GitHub Pages

1. No repositório, acesse **Settings > Pages**.
2. Na seção **Build and deployment**, selecione **Deploy from a branch** em **Source**.
3. Em **Branch**, selecione `main` e `/ (root)`.
4. Clique em **Save**.
5. Aguarde a publicação. O menu **Actions** permite acompanhar o processo; e **Settings > Pages** mostra o endereço publicado.

O endereço esperado é:

```text
https://SEU_USUARIO.github.io/chatogpt/
```

O acesso ao endereço publicado é público, sem necessidade de conta do GitHub para os visitantes. O HTTPS é fornecido pelo GitHub Pages.

Documentação oficial: <https://docs.github.com/pt/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>.

### 4. Atualizações futuras

Edite os arquivos e publique a alteração:

```bash
git add .
git commit -m "Atualiza chatoGPT"
git push
```

Cada alteração da branch `main` dispara uma nova publicação.

## Estrutura

```text
.
├── index.html       # Interface e estrutura
├── style.css        # Identidade visual e responsividade
├── app.js           # Gerador de respostas, ações e histórico
├── .nojekyll        # Publicação estática sem processamento Jekyll
├── .gitignore
└── README.md
```

## Personalização

- **Nome e textos da interface:** `index.html`, nome do assistente em `app.js`.
- **Cores e tipografia:** variáveis CSS no início de `style.css`.
- **Frases e respostas absurdas:** listas de frases e função `generate()` em `app.js`.
- **Quantidade de parágrafos:** laço de geração em `generate()`.

## Privacidade e limitações

O histórico utiliza o armazenamento local do navegador. Não é compartilhado entre visitantes, dispositivos ou domínios. O projeto não transmite perguntas a um serviço de IA; a plataforma de hospedagem pode registrar os acessos conforme suas próprias políticas.

O chatoGPT é uma paródia, não uma ferramenta de pesquisa ou fonte de informação confiável. As respostas são deliberadamente inventadas.

## Observação

Esta distribuição é independente da hospedagem original do ChatGPT Sites. Não contém as configurações internas dessa plataforma, credenciais, histórico de commits nem a fotografia anteriormente removida.
