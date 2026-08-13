# 💰 Organizador de Finanças Pessoais

Um aplicativo React moderno e responsivo para controlar suas receitas e despesas de forma simples e intuitiva.

## 🎯 Funcionalidades Principais

### 1. **Dashboard de Resumo**
- Exibe o **Saldo Atual** (Receitas - Despesas) em tempo real
- Mostra o **Total de Receitas** (dinheiro que entra)
- Mostra o **Total de Despesas** (dinheiro que sai)
- Design visual intuitivo com cores que indicam a natureza de cada valor

### 2. **Formulário de Transação**
- **Descrição**: Campo de texto para detalhar a transação (ex: "Salário de maio", "Almoço")
- **Valor**: Campo numérico para o montante (com até 2 casas decimais)
- **Tipo**: Seleção entre "Receita" (dinheiro entrando) ou "Despesa" (dinheiro saindo)
- **Categoria**: Categorias dinâmicas que mudam conforme o tipo selecionado
  - **Receitas**: Salário, Freelance, Investimento, Outros
  - **Despesas**: Alimentação, Transporte, Aluguel, Utilidades, Lazer, Saúde, Educação, Outros
- Validação de campos obrigatórios
- Limpeza automática do formulário após adicionar transação

### 3. **Histórico de Transações**
- Lista completa de todas as transações adicionadas
- Cada item exibe:
  - **Descrição** da transação
  - **Categoria** (visual)
  - **Valor** colorido (verde para receita, vermelho para despesa)
  - **Data** da transação
  - **Botão para excluir** (com confirmação)
- Contagem de transações no total
- Mensagem amigável quando não há transações

## 📱 Características Técnicas

### Componentes React
- **Dashboard**: Exibe o resumo financeiro
- **TransactionForm**: Formulário para adicionar transações
- **TransactionList**: Lista de todas as transações
- **TransactionItem**: Cada item individual na lista
- **App**: Componente principal que gerencia o estado

### Gerenciamento de Estado
- ✅ **useState**: Para gerenciar as transações e campos do formulário
- ✅ **useEffect**: Para salvar e carregar dados do LocalStorage automaticamente
- ✅ **LocalStorage**: Os dados persistem ao atualizar ou fechar a página

### Design e Estilo
- ✅ **CSS Moderno**: Estilos limpos e organizados
- ✅ **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Tema Claro/Escuro**: Adapta-se às preferências do sistema operacional
- ✅ **Tipografia Legível**: Fonte padrão do sistema com bom espaçamento
- ✅ **Animações Suaves**: Transições e efeitos visuais agradáveis

## 🚀 Como Usar

### Instalação e Início

```bash
# 1. Entre no diretório do projeto
cd primeiro-projeto-react

# 2. Instale as dependências (se necessário)
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

O aplicativo será aberto automaticamente em [http://localhost:3000](http://localhost:3000)

### Usando a Aplicação

1. **Adicionar Transação**:
   - Preencha a descrição, valor, tipo e categoria
   - Clique no botão "+ Adicionar Transação"
   - A transação aparecerá imediatamente no histórico
   - O dashboard será atualizado automaticamente

2. **Visualizar Resumo**:
   - O dashboard no topo mostra sempre o saldo atual
   - Valores em verde indicam receitas (positivo para o saldo)
   - Valores em vermelho indicam despesas (negativo para o saldo)

3. **Excluir Transação**:
   - Clique no botão "✕" na transação desejada
   - Confirme a exclusão no diálogo
   - O histórico e dashboard serão atualizados

4. **Dados Persistem**:
   - Todas as transações são salvas automaticamente no navegador
   - Seus dados não serão perdidos ao recarregar a página
   - Dados são armazenados em LocalStorage

## 🎨 Paleta de Cores

- **Primária**: Indigo (#6366f1) - Botões e destaques
- **Sucesso**: Verde (#10b981) - Valores de receita
- **Perigo**: Vermelho (#ef4444) - Valores de despesa
- **Fundo**: Branco em modo claro, Cinza escuro em modo escuro
- **Texto**: Tons de cinza para melhor legibilidade

## 📊 Estrutura dos Dados

Cada transação é armazenada com os seguintes campos:

```javascript
{
  id: 1234567890,           // Identificador único (timestamp)
  descricao: "Salário",     // Descrição da transação
  valor: 3000.00,           // Valor em reais
  tipo: "receita",          // "receita" ou "despesa"
  categoria: "Salário",     // Categoria selecionada
  data: "12/08/2024"        // Data formatada em pt-BR
}
```

## 🔧 Tecnologias Utilizadas

- **React 19.2.8**: Framework para construção da interface
- **React DOM 19.2.8**: Renderização no DOM
- **CSS3**: Estilos modernos com variáveis CSS e media queries
- **LocalStorage API**: Persistência de dados no navegador
- **JavaScript ES6+**: Hooks e sintaxe moderna

## 📈 Potenciais Melhorias Futuras

- 📊 Gráficos e visualizações de dados
- 📅 Filtros por data e categoria
- 🏷️ Edição de transações existentes
- 💾 Exportação de dados (CSV, PDF)
- 🎨 Mais temas de cores
- 📱 Versão PWA (Progressive Web App)
- 🔐 Autenticação e sincronização na nuvem

## 🐛 Troubleshooting

**Os dados desapareceram ao abrir em outra aba?**
- LocalStorage é específico por domínio e porta. Use a mesma URL.

**Valores não estão sendo salvos?**
- Verifique se o LocalStorage não está desabilitado no navegador
- Tente limpar o cache e recarregar a página

**Formulário não responde?**
- Verifique o console do navegador (F12) por erros
- Certifique-se de que todos os campos obrigatórios estão preenchidos

## 📝 Licença

Este projeto é fornecido como está para fins educacionais.

---

**Desenvolvido com ❤️ em React**
