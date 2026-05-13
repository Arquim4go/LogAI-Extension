const products = [];

const form = document.getElementById("productForm");
const table = document.getElementById("productTable");
const loadExample = document.getElementById("loadExample");

function daysUntil(dateString) {
  const today = new Date();
  const expiry = new Date(dateString + "T00:00:00");
  const diff = expiry - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function classifyProduct(product) {
  const days = daysUntil(product.expiry);
  const stockCoverage = product.monthlyOutput > 0
    ? product.quantity / product.monthlyOutput
    : 999;

  let risk = "Seguro";
  let riskClass = "safe";
  let recommendation = "Manter acompanhamento normal no estoque.";

  if (days <= 15) {
    risk = "Crítico";
    riskClass = "critical";
    recommendation = "Priorizar separação, redirecionamento ou ação imediata para evitar perda.";
  } else if (days <= 45 || stockCoverage > 3) {
    risk = "Atenção";
    riskClass = "attention";
    recommendation = "Acompanhar rotatividade e avaliar movimentação antes de novos recebimentos.";
  }

  return {
    days,
    risk,
    riskClass,
    recommendation
  };
}

function render() {
  table.innerHTML = "";

  let critical = 0;
  let attention = 0;
  let safe = 0;

  products.forEach(product => {
    const analysis = classifyProduct(product);

    if (analysis.risk === "Crítico") critical++;
    if (analysis.risk === "Atenção") attention++;
    if (analysis.risk === "Seguro") safe++;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${product.name}<br><small>${product.category}</small></td>
      <td>${product.quantity}</td>
      <td>${formatDate(product.expiry)}</td>
      <td>${analysis.days}</td>
      <td><span class="risk ${analysis.riskClass}">${analysis.risk}</span></td>
      <td>${analysis.recommendation}</td>
    `;

    table.appendChild(row);
  });

  document.getElementById("totalProducts").textContent = products.length;
  document.getElementById("criticalProducts").textContent = critical;
  document.getElementById("attentionProducts").textContent = attention;
  document.getElementById("safeProducts").textContent = safe;

  updateSummary(critical, attention, safe);
}

function updateSummary(critical, attention, safe) {
  const summary = document.getElementById("academicSummary");

  if (products.length === 0) {
    summary.textContent = "Cadastre produtos para gerar uma análise automática.";
    return;
  }

  summary.textContent =
    `A análise inteligente avaliou ${products.length} produto(s), identificando ` +
    `${critical} item(ns) em situação crítica, ${attention} item(ns) que exigem atenção ` +
    `e ${safe} item(ns) em condição segura. O sistema demonstra como conceitos de ` +
    `Inteligência Artificial podem apoiar a tomada de decisão no controle logístico, ` +
    `monitoramento de validade e prevenção de perdas operacionais.`;
}

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const product = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    quantity: Number(document.getElementById("quantity").value),
    expiry: document.getElementById("expiry").value,
    monthlyOutput: Number(document.getElementById("monthlyOutput").value)
  };

  products.push(product);
  form.reset();
  render();
});

loadExample.addEventListener("click", () => {
  products.length = 0;

  products.push(
    {
      name: "Creme Hidratante Corporal",
      category: "Cosmético",
      quantity: 80,
      expiry: "2026-05-25",
      monthlyOutput: 20
    },
    {
      name: "Perfume Masculino",
      category: "Perfumaria",
      quantity: 30,
      expiry: "2026-07-20",
      monthlyOutput: 25
    },
    {
      name: "Sabonete Líquido",
      category: "Higiene",
      quantity: 120,
      expiry: "2026-06-10",
      monthlyOutput: 15
    },
    {
      name: "Loção Facial",
      category: "Cuidados Faciais",
      quantity: 15,
      expiry: "2026-12-15",
      monthlyOutput: 10
    }
  );

  render();
});

render();
