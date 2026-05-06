# 🚀 Guia Rápido - FinTrack

## Preparação Inicial

### 1. Clone ou baixe os arquivos

Os arquivos estão prontos em `/fintrack`. Você pode:
- Fazer download direto
- Usar Git para versionamento

### 2. Instale as dependências

```bash
cd fintrack
npm install
```

### 3. Teste localmente

```bash
npm start
```

A aplicação abrirá em `http://localhost:3000`

---

## Deploy na Vercel (Gratuito)

### Passo 1: Prepare o GitHub

1. Crie uma conta em https://github.com (se não tiver)
2. Crie um novo repositório chamado `fintrack`
3. Na pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Primeira versão do FinTrack"
git remote add origin https://github.com/seu-usuario/fintrack.git
git branch -M main
git push -u origin main
```

### Passo 2: Deploy na Vercel

1. Acesse https://vercel.com
2. Clique em "Sign up" (ou "Log in" se já tiver conta)
3. Escolha "Continue with GitHub"
4. Autorize a Vercel
5. Clique em "New Project"
6. Selecione o repositório `fintrack`
7. Clique em "Deploy"

**Pronto!** Em alguns minutos seu app estará online em:
```
https://fintrack-[aleatorio].vercel.app
```

---

## Como Usar (Começar Agora)

### 1️⃣ Primeira Transação
- Clique em **"Transações"** no menu lateral
- Clique em **"Nova Transação"**
- Escolha se é **Entrada** ou **Saída**
- Preencha os dados
- Clique em **"Salvar"**

### 2️⃣ Definir um Limite
- Clique em **"Limites"** no menu lateral
- Clique em **"Novo Limite"**
- Escolha uma categoria (ex: Alimentação)
- Defina o valor máximo para o mês
- Clique em **"Salvar"**

### 3️⃣ Criar uma Meta
- Clique em **"Planejamento"** no menu lateral
- Clique em **"Nova Meta"**
- Escolha um ícone 😊
- Dê um nome (ex: "iPhone novo")
- Defina o valor total
- Clique em **"Criar Meta"**

### 4️⃣ Ver o Dashboard
- Clique em **"Dashboard"** para ver tudo resumido
- Gráficos dos últimos 6 meses
- Status dos limites
- Transações recentes

---

## Dicas Importantes

✅ **Backup Regular**
- A cada semana, faça um backup em Configurações
- Baixe o arquivo `.json` em local seguro

✅ **Privacidade**
- TODOS os dados ficam no seu navegador
- Nada é enviado para servidores
- Você tem controle total

✅ **Categorias Pré-configuradas**
- Alimentação 🍽️
- Transporte 🚗
- Moradia 🏠
- Saúde 💊
- Lazer 🎮
- Educação 📚
- E mais...

✅ **Dados Persistem**
- Feche o navegador e abra de novo
- Seus dados continuam lá
- Funciona offline também!

---

## Troubleshooting

### "npm: comando não encontrado"
- Instale Node.js em https://nodejs.org
- Reinicie o terminal

### "Porta 3000 já em uso"
```bash
npm start -- --port 3001
```

### "Certificado SSL inválido"
- Ignore para desenvolvimento local
- Em produção (Vercel) é automático

### "Meus dados desapareceram"
- Se você acessar de outro navegador, não verá os dados
- Os dados estão no localStorage do seu navegador
- Faça backup em Configurações

---

## Próximos Passos

1. ✅ Deploy na Vercel
2. ✅ Adicionar suas primeiras transações
3. ✅ Definir limites por categoria
4. ✅ Criar metas de compra
5. ✅ Fazer backup mensal

---

## Suporte Rápido

**P: Posso usar em celular?**
R: Sim! Funciona em qualquer navegador (Safari, Chrome, Firefox)

**P: Posso compartilhar com minha família?**
R: Não, é apenas para uso pessoal. Cada pessoa precisa sua própria instância ou dados compartilhados manualmente.

**P: Quanto custa?**
R: 100% gratuito! Vercel oferece 5 deployments gratuitos.

**P: Posso baixar e usar offline?**
R: Sim, mas o deploy na Vercel é o ideal para acessar de qualquer lugar.

---

**Qualquer dúvida, revise o README.md ou teste localmente primeiro!** 🎉
