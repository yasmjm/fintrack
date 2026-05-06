# FinTrack 💰

Uma plataforma de controle financeiro pessoal construída com React. Registre entradas e saídas, visualize gráficos, defina limites de gastos e planeje suas compras.

## Características

✅ **Dashboard Inteligente** - Visualize seu saldo, entradas, saídas e gráficos de fluxo  
✅ **Registro de Transações** - Categorize entradas e saídas com data e notas  
✅ **Limites de Gastos** - Defina orçamentos por categoria e acompanhe em tempo real  
✅ **Planejamento** - Crie metas de compra e acompanhe o progresso  
✅ **Dados Locais** - Tudo armazenado no seu navegador, sem servidores  
✅ **Backup** - Exporte e importe seus dados em JSON  

## 🚀 Deployment na Vercel

### Pré-requisitos
- Node.js 16+ instalado
- Uma conta no GitHub
- Uma conta na Vercel (gratuita)

### Opção 1: Deploy via GitHub (Recomendado)

1. **Crie um repositório GitHub:**
   ```bash
   cd fintrack
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/seu-usuario/fintrack.git
   git push -u origin main
   ```

2. **Deploy na Vercel:**
   - Acesse https://vercel.com
   - Clique em "New Project"
   - Selecione seu repositório `fintrack`
   - Clique em "Deploy"

3. **Pronto!** Sua aplicação estará disponível em `https://fintrack-xyz.vercel.app`

### Opção 2: Deploy Local (Para Teste)

```bash
# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm start

# A aplicação abrirá em http://localhost:3000
```

### Opção 3: Build e Deploy Manual

```bash
# Build a aplicação
npm run build

# A pasta 'build' está pronta para deploy
```

## 📱 Como Usar

### Dashboard
- Visualize seu saldo atual, entradas e saídas do mês
- Acompanhe o histórico dos últimos 6 meses com gráficos
- Veja os limites de gastos por categoria

### Transações
- Clique em "Nova Transação" para registrar
- Escolha o tipo (Entrada/Saída)
- Selecione a categoria
- Adicione valor, data e observações

### Limites
- Defina um orçamento máximo por categoria
- A barra de progresso mostra quanto você gastou
- Você recebe alertas quando se aproxima ou excede o limite

### Planejamento
- Crie metas de compra (ex: "iPhone novo")
- Registre depósitos progressivos
- Veja quantos dias faltam e quanto guardar por mês

### Configurações
- Faça backup clicando em "Fazer Backup"
- Restaure dados antigos importando um arquivo .json
- Apague todos os dados se necessário

## 💾 Dados e Privacidade

**Todos os seus dados são armazenados localmente no navegador.** Nada é enviado para servidores externos. Você tem controle total sobre seus dados.

Para não perder seus dados, sempre faça backup regularmente na aba de Configurações.

## 🎨 Design

O aplicativo usa uma paleta de cores moderna e escura, otimizada para uso prolongado. As transições são suaves e a navegação é intuitiva.

## 🛠️ Tecnologias

- **React** 18 - Framework UI
- **Recharts** - Gráficos e visualizações
- **Lucide React** - Ícones
- **CSS Variables** - Tema e estilo
- **localStorage** - Persistência de dados

## 📄 Licença

Projeto pessoal. Sinta-se livre para usar, modificar e distribuir.

## 🤝 Suporte

Se encontrar problemas ou tiver sugestões, você pode:
1. Modificar o código localmente
2. Fazer um backup antes de mudanças
3. Restaurar de um backup anterior se necessário

---

**FinTrack v1.0** - Seu controle financeiro pessoal 💚
