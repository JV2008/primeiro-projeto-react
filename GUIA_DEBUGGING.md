# 🔧 Guia de Debugging - Comunicação entre Páginas

## Problema Identificado ✅

O problema estava no **parsing de datas** no arquivo `src/utils/dataTransformers.js`. As funções estavam tentando fazer:

```javascript
const date = new Date(t.data);  // ❌ ERRADO - formato "DD/MM/YYYY" não é parseado
```

### Solução Aplicada ✅

Corrigido para usar a função `parseDate()` que existe no arquivo:

```javascript
const date = parseDate(t.data);  // ✅ CORRETO - parseia "DD/MM/YYYY" corretamente
```

As funções corrigidas foram:
1. `getExpensesByCategoryData()` - Gráfico de despesas por categoria
2. `getRevenueVsExpenseDataLastSixMonths()` - Gráfico de receitas vs despesas
3. `getDailyAverageExpense()` - Cálculo de gasto médio diário
4. `getSavingsRate()` - Cálculo de taxa de poupança

---

## 🧪 Como Testar Agora

### Passo 1: Abrir Developer Tools
Pressione **F12** no navegador para abrir o console do desenvolvedor

### Passo 2: Adicionar Transações
1. Clique na aba **"Transações"**
2. Preencha o formulário com:
   - **Descrição**: "Teste de Receita"
   - **Valor**: 1000
   - **Tipo**: Receita
   - **Categoria**: Salário
3. Clique em **"Adicionar Transação"**
4. Repita com uma despesa (ex: Alimentação - R$ 150)

### Passo 3: Verificar Console
No **console (F12)**, você deve ver mensagens como:
```
AnalyticsDashboard - Transações recebidas: Array(2)
Número de transações: 2
Primeira transação: {id: 123456, descricao: "Teste", valor: 1000, ...}
```

### Passo 4: Visualizar Relatórios
1. Clique na aba **"Análises & Relatórios"**
2. Você deve ver:
   - ✅ Cards de KPIs (Gasto Médio, Taxa de Poupança, etc)
   - ✅ Gráfico de Rosca (Despesas por Categoria)
   - ✅ Gráfico de Barras (Receitas vs Despesas)
   - ✅ Seletor de Mês/Ano funcionando

---

## 📊 Fluxo de Dados Agora Correto

```
PÁGINA TRANSAÇÕES
      ↓
      └─→ Adiciona transação com data em formato "DD/MM/YYYY"
           └─→ Salva no localStorage
                 └─→ Estado React é atualizado

PÁGINA ANÁLISES
      ↓
      └─→ Recebe array de transações via props
           └─→ AnalyticsDashboard passa para componentes filhos
                 └─→ Cada componente chama funções de transformação
                      └─→ parseDate() converte "DD/MM/YYYY" → Date object
                           └─→ Função extrai mês/ano corretamente
                                └─→ Dados são filtrados e agrupados
                                     └─→ Chart.js renderiza gráficos ✅
```

---

## 🐛 Se Ainda Tiver Problemas

### 1. Verifique o Console (F12 → Console)
Procure por mensagens de erro vermelhas

### 2. Verifique o localStorage
No console, execute:
```javascript
console.log(JSON.parse(localStorage.getItem('transactions')))
```

Você deve ver um array com suas transações

### 3. Verifique o formato da data
Suas transações devem ter formato:
```javascript
{
  id: 1723468800000,
  descricao: "Seu texto",
  valor: 1000,
  tipo: "receita",
  categoria: "Salário",
  data: "12/08/2026"  // ← DD/MM/YYYY é essencial!
}
```

---

## ✨ O Que Esperar Agora

Após os correções, quando você:
1. ✅ Adicionar transações na aba "Transações"
2. ✅ Clicar na aba "Análises & Relatórios"
3. ✅ Deve ver os gráficos sendo gerados automaticamente
4. ✅ Pode selecionar diferentes meses para análises
5. ✅ Os KPIs devem mostrar valores calculados corretamente

---

## 📝 Nota Importante

As transações anteriores que foram adicionadas ANTES dessa correção podem não funcionar corretamente. Para limpar:

```javascript
// No console (F12), digite:
localStorage.removeItem('transactions')
```

Depois recarregue a página e adicione novas transações.
