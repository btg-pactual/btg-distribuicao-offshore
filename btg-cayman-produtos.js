// Prateleira do BTG Cayman: espelha os produtos do BTG US (sem Notas estruturadas) com ordem própria.
// Reutiliza dados e funções de contas-internacionais.js, que deve ser carregado antes deste arquivo.
(function () {
  const caymanEtfGroupOrder = [
    "Ações Globais (MSCI World, FTSE All-World)",
    "EUA Large-Cap Blend (S&P 500)",
    "Títulos do Tesouro EUA e Governo",
    "Caixa e Curto Prazo",
    "Tecnologia",
    "Corporativo Grau de Investimento",
    "EUA Crescimento",
    "Títulos Globais",
    "Europa e Desenvolvidos ex-EUA",
    "High Yield",
    "Mercados Emergentes",
    "Títulos Protegidos da Inflação",
    "Japão",
    "EUA Valor",
    "Títulos de Mercados Emergentes",
    "Ásia, China e Índia",
    "Saúde e Biotecnologia",
    "Financeiro",
    "EUA Small e Mid Cap",
    "Temáticos",
    "Commodities"
  ];

  const caymanFundGroupOrder = [
    "Ações - Global",
    "Renda Fixa - Grau de Investimento",
    "Renda Fixa - Curta Duração",
    "Money Market",
    "Ações - EUA Blend",
    "Renda Fixa - High Yield",
    "Multi Ativos",
    "Ações - EUA Crescimento",
    "Renda Fixa - Flexível",
    "Ações - Setores",
    "Renda Fixa - Mercados Emergentes",
    "Ações - Europa",
    "Alternativos Líquidos - Long Short Equity",
    "Renda Fixa - Agregado Global",
    "Ações - Mercados Emergentes",
    "Ações - EUA Valor",
    "REITs",
    "Ações - Temáticos",
    "Renda Fixa - Curta Duração Ligada à Inflação",
    "Ações - Japão",
    "Renda Fixa - Retorno Absoluto",
    "Ações - EUA Small Cap",
    "Alternativos Líquidos - Multiestrategia",
    "Alternativos Líquidos - Event Driven",
    "Ações - EUA Blend 130/30",
    "Alternativos Líquidos - EUA Baixa Volatilidade",
    "Crédito Global (posição existente)"
  ];

  const fundGroups_ = reorderPlatformEtfGroups(fundGroups, caymanFundGroupOrder, 2);
  const fixedIncomeGroups_ = [
    usFixedIncomeGroups[0],
    ...reorderPlatformEtfGroups(usFixedIncomeGroups.slice(1), ["Títulos Corporativos Emergentes", "Títulos Corporativos"], 3)
  ];
  const etfGroups_ = reorderPlatformEtfGroups(mergeUsEtfsWithReference(), caymanEtfGroupOrder, 3);

  function renderBrowser(panelId, groups, ariaLabel, notice, gridClass, renderCard) {
    const panel = document.getElementById(panelId);
    if (!panel) return;

    panel.innerHTML = `
      <nav class="shop__list" role="tablist" aria-label="${ariaLabel}">
        ${groups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
      </nav>
      <div class="shop__content" data-category-content></div>`;

    const content = panel.querySelector("[data-category-content]");
    const classTabs = Array.from(panel.querySelectorAll("[data-class]"));

    function render(index) {
      const group = groups[index];
      content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">${notice}</div><div class="${gridClass}">${
        group.products.map((product)=>renderCard(group, product, index)).join("")
      }</div>`;
    }

    classTabs.forEach((tab)=>tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      render(Number(tab.dataset.class));
    }));
    render(0);
  }

  renderBrowser("cayman-fund-browser", fundGroups_, "Temas de fundos de investimentos", "Confira na plataforma as taxas atualizadas.", "grid grid--cards", (group, fund)=>renderFundCard(group, fund));
  renderBrowser("cayman-panel-renda-fixa", fixedIncomeGroups_, "Classes de renda fixa internacional", "As taxas são indicativas. Confira na plataforma as taxas atualizadas.", "grid grid--cards grid--top", (group, product, index)=>renderFixedIncomeCard(product, index === 0));
  renderBrowser("cayman-panel-etfs", etfGroups_, "Classes de ETFs UCITS", "Confira na plataforma as taxas atualizadas.", "grid grid--cards", (group, product)=>renderEtfCard(group, product));

  // Move os menus de categorias para a coluna lateral, como nas demais plataformas
  const shop = document.querySelector(".shop");
  const subcategoryContent = shop && shop.querySelector(".shop__subs-content");
  if (!subcategoryContent) return;

  shop.querySelectorAll('[role="tabpanel"]').forEach((panel)=>{
    const menu = panel.querySelector('[role="tablist"].shop__list');
    const content = panel.querySelector("[data-category-content]");
    if (!menu || !content) return;

    const menuGroup = document.createElement("div");
    menuGroup.dataset.productPanel = panel.id;
    menuGroup.hidden = true;
    menuGroup.append(menu);
    subcategoryContent.append(menuGroup);
    panel.replaceChildren(content);
  });

  const activeTab = shop.querySelector(".shop__products [role='tab'][aria-selected='true']");
  if (activeTab) activeTab.click();
})();
