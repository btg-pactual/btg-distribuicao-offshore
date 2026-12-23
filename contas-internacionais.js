const tabList = document.querySelector('[role="tablist"]');

function selectTab(tabs, selectedTab) {
  tabs.forEach((tab) => {
    tab.classList.remove("is-active");
    tab.setAttribute("aria-selected", "false");
    tab.tabIndex = -1;
  });
  selectedTab.classList.add("is-active");
  selectedTab.setAttribute("aria-selected", "true");
  selectedTab.tabIndex = 0;
}

function formatDecimalComma(value) {
  return String(value).replace(/(\d)\.(\d)/g, "$1,$2");
}

if (tabList) {
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

  function activateTab(tab, moveFocus = false) {
    selectTab(tabs, tab);
    tabs.forEach((currentTab) => {
      const selected = currentTab === tab;
      currentTab.tabIndex = selected ? 0 : -1;

      const panel = document.getElementById(currentTab.getAttribute("aria-controls"));
      if (panel) {
        panel.hidden = !selected;
      }
    });

    if (moveFocus) {
      tab.focus();
    }
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });
}

const fundGroups = [
  {name:"Renda Fixa - Curta Duração", products:[
    {name:"PIMCO Low Duration Income", isin:"IE00BDT57T44", ytd:0.85, minimum:"USD 500,00", redemption:"D+3", administrator:"PIMCO GLOBAL ADVISORS (EUROPE) LTD (IE)", benchmark:"Bloomberg Gbl Agg 1-3 Yr TR Hdg USD", strategy:"Estratégia flexível multissetorial de renda fixa que busca entregar renda consistente e retornos ajustados ao risco atrativos, mantendo um perfil de duração baixa (0–3 anos). O fundo investe em mercados globais de renda fixa, incluindo hipotecas agency e non-agency, crédito securitizado, corporativos de grau de investimento, títulos high yield selecionados e dívida de mercados emergentes. Apoiada na ampla plataforma global da PIMCO, com mais de 280 profissionais de investimento e mais de 80 analistas de crédito, a estratégia combina visões macro top-down com pesquisa bottom-up rigorosa, enfatizando preservação de capital, diversificação e proteção contra quedas."},
    {name:"Lord Abbett Short Duration Income", isin:"IE00BFNWXY26", ytd:1.2, minimum:"USD 500,00", redemption:"D+3", administrator:"LORD ABBETT (IRELAND) LTD (IE)", benchmark:"Bloomberg Gbl Agg 1-3 Yr TR Hdg USD", strategy:"Estratégia de curta duração gerida ativamente que busca alta renda corrente investindo principalmente em títulos com e sem grau de investimento, com duração típica de um a três anos. O fundo utiliza a ampla capacidade de pesquisa de crédito da Lord Abbett em high yield, empréstimos bancários e crédito estruturado. Diversas classes hedgeadas oferecem acesso em USD, EUR e CHF."},
    {name:"Muzinich Enhanced Yield Short-Term", isin:"IE00BF2T2K37", ytd:0.88, minimum:"USD 500,00", redemption:"D+3", administrator:"MUZINICH & CO LTD (IE)", benchmark:"Bloomberg Gbl Agg 1-3 Yr TR Hdg USD", strategy:"Estratégia de renda fixa de curta duração e alto rendimento que busca retornos atrativos ajustados ao risco por meio de investimento em títulos corporativos sem grau de investimento com vencimento inferior a cinco anos. O fundo se beneficia da plataforma especializada de pesquisa de crédito da Muzinich e de uma estrutura disciplinada de gestão de risco."}
  ]},
  {name:"Renda Fixa - Curta Duração Ligada à Inflação", products:[
    {name:"AXA Global Inflation Short Duration", isin:"LU1353950568", ytd:1.44, minimum:"USD 750,00", redemption:"D+3", administrator:"BNP PARIBAS ASSET MANAGEMENT EUROPE (LU)", benchmark:"Não informado", strategy:"Estratégia global de renda fixa gerida ativamente, desenhada para proteger contra a inflação, limitando a sensibilidade a taxas de juros. O fundo investe principalmente em títulos indexados à inflação de curta duração emitidos por governos, instituições públicas e empresas de países da OCDE, com pelo menos 90% dos ativos em títulos com grau de investimento. A duração média do portfólio tende a permanecer em cinco anos ou menos, com os gestores ajustando ativamente duração, alocação geográfica e exposição a emissores conforme visões macroeconômicas e de valuation."}
  ]},
  {name:"Renda Fixa - Flexível", products:[
    {name:"PIMCO Income", isin:"IE00B7KFL990", ytd:-1.4, minimum:"USD 10,00", redemption:"D+3", administrator:"PIMCO GLOBAL ADVISORS (EUROPE) LTD (IE)", benchmark:"Bloomberg Global Aggregate TR Hdg USD", strategy:"Estratégia multissetorial de renda fixa desenhada para gerar renda consistente preservando capital, por meio de alocação flexível entre mercados globais de bonds. O fundo investe em hipotecas agency e non-agency, crédito securitizado, corporativos com e sem grau de investimento, mercados emergentes e títulos governamentais, aproveitando as visões macro top-down e a pesquisa de crédito bottom-up da PIMCO. Gerida pela experiente equipe de Income da PIMCO, a estratégia enfatiza diversificação, gestão ativa de duração e uma filosofia de crédito focada em ativos resilientes e de alta qualidade."},
    {name:"BTG Pactual Global Fixed Income", isin:"LU2842190071", ytd:-0.19, minimum:"USD 500,00", redemption:"D+2/D+4", administrator:"BTG PACTUAL EUROPE AM S.A. (LU)", benchmark:"Bloomberg Global Aggregate TR Hdg USD", strategy:"Estratégia de alocação global com foco em mercados globais de renda fixa, gerida ativamente pela equipe de Portfolio Solutions do BTG Pactual. O fundo, com perfil conservador, investe em uma seleção diversificada de instrumentos de renda fixa, como fundos mútuos globais, ETFs e títulos diretos, com o objetivo de preservar capital e gerar renda consistente no longo prazo, sem referência a um índice de mercado."},
    {name:"Morgan Stanley Global Fixed Income Opportunities", isin:"LU0694238766", ytd:0.52, minimum:"USD 500,00", redemption:"D+3", administrator:"MORGAN STANLEY IM LTD (LU)", benchmark:"Bloomberg Global Aggregate TR Hdg USD", strategy:"Estratégia global de renda fixa sem restrição de benchmark que busca retornos atrativos ajustados ao risco investindo em títulos governamentais, crédito com e sem grau de investimento, ativos securitizados e dívida de mercados emergentes. Gerido por meio de uma abordagem flexível \"go anywhere\", o fundo combina posicionamento macro top- down com seleção de títulos bottom-up rigorosa para capturar oportunidades nos mercados globais de renda fixa. O portfólio mantém pelo menos 50% de exposição a grau de investimento, com duração tipicamente entre 0–7 anos, enfatizando diversificação, gestão ativa de risco e controle de volatilidade."}
  ]},
  {name:"Money Market", products:[
    {name:"INVESCO US DOLLAR LIQUIDITY PORTFOLIO \"RES\" (USD) ACC", isin:"IE00BLDGKV28", ytd:3.03, minimum:"USD 1.000,00", redemption:"D+0", administrator:"INVESCO GLOBAL AM LTD (IE)", benchmark:"Não informado", strategy:"Estratégia de liquidez em dólar focada em preservar capital, manter liquidez diária e gerar renda competitiva de curto prazo. Por meio de um portfólio diversificado de instrumentos do mercado monetário de alta qualidade, o fundo oferece uma solução conservadora de gestão de caixa, apoiada na ampla experiência da BlackRock em gestão de risco e liquidez."},
    {name:"FT Western Asset US Government Liquidity", isin:"IE00B19Z6R17", ytd:2.88, minimum:"USD 100,00", redemption:"D+1", administrator:"FRANKLIN TEMPLETON IM LTD (IE)", benchmark:"Não informado", strategy:"Estratégia de liquidez em dólar focada na preservação de capital, liquidez diária e geração competitiva de renda de curto prazo. Por meio de um portfólio diversificado de instrumentos do mercado monetário de alta qualidade e gestão de risco robusta, o fundo oferece uma solução eficiente de gestão de caixa para investidores que buscam estabilidade e flexibilidade."},
    {name:"BTG Pactual Yield Liquidity A", isin:"LU2857896562", ytd:3.15, redemption:"D+1", administrator:"Não informado", benchmark:"Não informado", strategy:"O fundo busca gerar crescimento de capital e renda, mantendo forte foco em liquidez. Investe em um portfólio diversificado de títulos de dívida de curto prazo emitidos por governos, instituições financeiras e empresas, com o objetivo de preservar capital e entregar retornos estáveis com baixa volatilidade."}
  ]},
  {name:"Crédito Global (posição existente)", products:[
    {name:"BTG Pactual Sicav Global Credit Fund", isin:"LU3435271443", ytd:0.66, minimum:"USD 1.000,00", redemption:"D+2/D+4", administrator:"Não informado", benchmark:"Bloomberg Global Aggregate TR Hdg USD", strategy:"Estratégia global de renda fixa focada em crédito. O fundo investe em uma combinação diversificada de fundos, ETFs e títulos de renda fixa, com exposição a high yield e mercados emergentes, tanto em dívida soberana quanto corporativa, estratégias sem restrição de benchmark e de retorno absoluto, além de segmentos de crédito mais especializados, como dívida subordinada e crédito estruturado. A construção do portfólio busca combinar geração de carry com exposição controlada de duração, tipicamente entre dois e quatro anos, mantendo diversificação entre gestores, setores, emissores e regiões. O fundo busca entregar um yield atrativo capturando spreads de crédito em diferentes subclasses de renda fixa, mantendo duração e risco de taxa de juros relativamente baixos, além de uma qualidade média de crédito superior à de índices tradicionais de high yield."}
  ]},
  {name:"Renda Fixa - Agregado Global", products:[
    {name:"PIMCO Total Return Bond", isin:"IE00B11XZ988", ytd:-1.35, minimum:"USD 500,00", redemption:"D+3", administrator:"PIMCO GLOBAL ADVISORS (EUROPE) LTD (IE)", benchmark:"Bloomberg Global Aggregate TR Hdg USD", strategy:"Estratégia core de renda fixa de alta qualidade, gerida ativamente, que busca equilibrar preservação de capital, diversificação e retorno total no longo prazo por meio de uma abordagem multissetorial flexível. Gerido pela experiente equipe de Core Strategies da PIMCO, o fundo combina análise macroeconômica top-down com seleção de títulos bottom-up em mercados globais de renda fixa. O portfólio investe principalmente em títulos governamentais, hipotecas agency, crédito com grau de investimento, ativos securitizados e oportunidades globais seletivas, mantendo um perfil de risco alinhado à renda fixa core."}
  ]},
  {name:"Renda Fixa - Grau de Investimento", products:[
    {name:"Nordea European Covered Bond Fund", isin:"LU2633328492", ytd:-0.11, redemption:"D+3", administrator:"Não informado", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Estratégia europeia de covered bonds gerida ativamente, focada em títulos de renda fixa de alta qualidade lastreados por pools regulados de colateral. O fundo combina as características defensivas e a proteção de duplo recurso dos covered bonds com posicionamento ativo de valor relativo entre países, emissores e curvas de juros. A experiente equipe de Fixed Income Rates da Nordea utiliza um processo de investimento quantitativo e controlado por risco para buscar yield e alfa incrementais, mantendo um portfólio de alta qualidade."},
    {name:"Nordea Low Duration European Covered Bond Fund", isin:"LU1818765064", ytd:1.71, redemption:"D+3", administrator:"Não informado", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Estratégia europeia de covered bonds de curta duração, gerida ativamente, desenhada para entregar renda atrativa com alta qualidade de crédito e sensibilidade limitada a taxas de juros. O fundo investe principalmente em covered bonds europeus, beneficiando-se de sua estrutura de duplo recurso e forte proteção de colateral. Com duração aproximada de um ano e rating médio AA, a estratégia busca combinar características defensivas, baixa volatilidade e carry atrativo, sendo adequada para alocações conservadoras de renda fixa."},
    {name:"JPM Global Corporate Bond", isin:"LU0408846375", ytd:-1.31, minimum:"USD 1.000,00", redemption:"D+3", administrator:"JP MORGAN AM (EUROPE) (LU)", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Busca retorno total investindo principalmente em títulos corporativos globais com grau de investimento, com benchmark no Bloomberg Global Aggregate Corporate Index (hedgeado em USD), com espaço para até 20% em high yield. Segue um processo disciplinado de três pilares, combinando pontuação mensal macro-crédito e setorial com seleção contínua bottom-up por cerca de 20 analistas, com integração de ESG. O alfa é gerado pela equipe de forma repetível, não dependente de um único gestor."},
    {name:"MAN GLG Global Inverstment Grade Opportunities", isin:"IE000GDY7UP9", ytd:0.95, minimum:"USD 500,00", redemption:"D+3", administrator:"MAN AM (IE)", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Estratégia global de renda fixa com grau de investimento, gerida ativamente, que combina visões macroeconômicas com pesquisa fundamentalista de crédito para identificar oportunidades atrativas entre regiões e setores. O mandato flexível e a estrutura disciplinada de gestão de risco buscam entregar renda consistente e retornos atrativos ajustados ao risco ao longo dos ciclos de mercado."},
    {name:"Morgan Stanley Euro Corporate Bond", isin:"LU2473714355", ytd:-7.9, redemption:"D+3", administrator:"Não informado", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Gerido ativamente para renda e crescimento de longo prazo, com benchmark no Bloomberg Euro Aggregate Corporates. Processo: visão macro, metas setoriais top-down via ferramentas quantitativas proprietárias, seleção de títulos bottom-up e implementação disciplinada. Apenas grau de investimento na compra (buffer de 5% em high yield), duração +/-1 ano vs. benchmark. Histórico de outperformance consistente, com retorno bruto em excesso de +1,27% desde o início."},
    {name:"Goldman Sachs - US Credit", isin:"LU0546920561", ytd:-2.32, minimum:"USD 500,00", redemption:"D+3", administrator:"GOLDMAN SACHS ASSET MANAGEMENT B.V (LU)", benchmark:"Bloomberg Gbl Agg Corp TR Hdg USD", strategy:"Fundo de crédito corporativo americano com grau de investimento, gerido ativamente, que busca superar o benchmark Bloomberg US Corporate principalmente por meio da seleção de títulos e emissores em crédito de alta qualidade denominado em USD (AAA a BBB-), com espaço limitado para emissões de menor rating. A filosofia combina pesquisa fundamentalista e quantitativa para explorar diferenças de valor relativo entre emissores, mantendo desvios de duração moderados. Classificado como Artigo 8 pela SFDR, integra análise ESG em cada avaliação de crédito."}
  ]},
  {name:"Renda Fixa - High Yield", products:[
    {name:"AXA US Short Duration High Yield", isin:"LU0292585030", ytd:1.45, minimum:"USD 750,00", redemption:"D+3", administrator:"BNP PARIBAS ASSET MANAGEMENT EUROPE (LU)", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Estratégia americana de high yield de curta duração, gerida ativamente, desenhada para entregar renda atrativa limitando o risco de taxa de juros. Combinando pesquisa de crédito rigorosa com um perfil defensivo de duração, o fundo busca entregar retornos ajustados ao risco atrativos e maior resiliência ao longo dos ciclos de mercado."},
    {name:"Nomura US High Yield", isin:"IE00B3RW7J78", ytd:2.33, minimum:"USD 500,00", redemption:"D+3", administrator:"NOMURA AM (IE)", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Estratégia americana de high yield, gerida ativamente, que combina pesquisa fundamentalista de crédito com visões macro e setoriais top-down. O fundo enfatiza a seleção de títulos bottom-up, especialmente no segmento menos eficiente de rating B único, seguindo uma filosofia que favorece emissores resilientes com fundamentos sólidos. A estratégia busca gerar renda atrativa e retornos ajustados ao risco por meio de seleção disciplinada de crédito."},
    {name:"Blackrock Global High Yield Bond", isin:"LU0171284937", ytd:-0.27, minimum:"USD 1.000,00", redemption:"D+3", administrator:"BLACKROCK LUX (LU)", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Busca alta renda e crescimento de capital investindo principalmente em títulos corporativos globais sem grau de investimento. A abordagem é bottom-up e fundamentalista, conduzida por quatro gestores principais apoiados por 18 analistas de crédito IG/HY, favorecendo posições de alta convicção, frequentemente contrárias, mantidas por vários anos em um portfólio concentrado de cerca de 200 emissores com baixo giro."},
    {name:"Robeco High Yield", isin:"LU0594695099", ytd:0.73, minimum:"USD 750,00", redemption:"D+3", administrator:"ROBECO INST AM (LU)", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Estratégia global de high yield gerida ativamente, com abordagem defensiva e orientada à qualidade, focada em gerar renda atrativa limitando o risco de queda. A Robeco combina seleção fundamentalista de crédito com posicionamento ativo top-down e ferramentas proprietárias de gestão de risco, mantendo preferência estrutural por emissores de high yield de maior qualidade e exposição limitada a crédito CCC."},
    {name:"Oaktree Global Credit Select", isin:"LU3170854783", ytd:0.98, redemption:"D+2", administrator:"Não informado", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Fundo de crédito multiativos que investe nas ideias de maior convicção da Oaktree em high yield, crédito estruturado, dívida de mercados emergentes e conversíveis. Busca agregar valor por meio de pesquisa fundamentalista, valor relativo e profunda expertise em crédito, supervisionado por um comitê de investimento liderado pelo cofundador e CIO Bruce Karsh."},
    {name:"Nordea 1 - European High Yield Bond", isin:"LU0637316331", ytd:1.0, minimum:"USD 750,00", redemption:"D+3", administrator:"NORDEA INV FUNDS (LU)", benchmark:"Bloomberg Global High Yield TR Hdg USD", strategy:"Estratégia europeia de high yield gerida pela Capital Four, boutique especializada em crédito com mais de duas décadas de experiência em leveraged finance. O fundo investe principalmente em corporativos europeus de high yield e, seletivamente, em dívida subordinada financeira, CoCos, CLOs e outros instrumentos de crédito, combinando pesquisa de crédito bottom-up intensiva com forte foco em proteção contra perdas e prevenção de defaults."}
  ]},
  {name:"Renda Fixa - Mercados Emergentes", products:[
    {name:"Neuberger Berman Emerging Markets Debt HC", isin:"IE00B986J944", ytd:-0.67, minimum:"USD 500,00", redemption:"D+3", administrator:"NEUBERGER BERMAN EUROPE LTD (IE)", benchmark:"Bloomberg EM USD Aggregate TR USD", strategy:"O fundo busca retorno total investindo principalmente em dívida soberana de mercados emergentes denominada em moeda forte, buscando superar seu benchmark (JPM EMBI Global Diversified) em um ciclo de mercado típico de três anos. Combina avaliação top-down das condições globais e por país com análise bottom-up de crédito e emissores, apoiada em cobertura proprietária de mais de 90 países emergentes, com fatores ESG integrados à pesquisa fundamentalista."},
    {name:"Vontobel Emerging Markets Blend", isin:"LU3181451306", ytd:1.13, redemption:"D+3", administrator:"Não informado", benchmark:"Bloomberg EM USD Aggregate TR USD", strategy:"Estratégia de renda fixa de mercados emergentes, gerida ativamente, com exposição diversificada entre dívida soberana, corporativa e em moeda local em um único portfólio. O fundo segue uma abordagem bottom-up, orientada a valor e contrária, buscando explorar ineficiências de precificação por meio de otimização de spread e seleção de títulos. Seu mandato flexível permite à equipe alocar dinamicamente entre segmentos de dívida emergente, qualidades de crédito e regiões, incluindo mercados fronteiriços, mantendo disciplina de liquidez e gestão de risco."},
    {name:"Goldman Sachs EM Corporate Bond", isin:"LU0622305505", ytd:-0.17, minimum:"USD 500,00", redemption:"D+3", administrator:"GOLDMAN SACHS AM (LU)", benchmark:"Bloomberg EM USD Aggregate TR USD", strategy:"Busca retorno total por meio de renda e crescimento de capital investindo principalmente em renda fixa de emissores corporativos de mercados emergentes. É gerido ativamente contra o índice JP Morgan CEMBI Broad Diversified, com foco na seleção de títulos e integração de fatores ESG. A filosofia é centrada em seleção fundamentalista de crédito, favorecendo emissores com rating BBB/BB onde os retornos ajustados ao risco são vistos como mais atrativos."},
    {name:"Loomis Sayles S/T EM Markets Bond", isin:"LU0980585243", ytd:0.26, minimum:"USD 1.000,00", redemption:"D+3", administrator:"NATIXIS IM INTERNATIONAL (LU)", benchmark:"Bloomberg EM USD Aggregate TR USD", strategy:"O fundo busca renda e retorno total a partir de um portfólio diversificado, predominantemente com grau de investimento e rating BB, de dívida de mercados emergentes, mantido em duração curta (abaixo de 3 anos). A filosofia é conservadora em relação aos pares: emissores de alta qualidade, ampla diversificação (máximo de cerca de 1% por emissor) e viés defensivo."}
  ]},
  {name:"Renda Fixa - Retorno Absoluto", products:[
    {name:"Jupiter Strategic Absolute Return", isin:"IE000FBV19S5", ytd:2.28, minimum:"USD 500,00", redemption:"D+3", administrator:"JUPITER AM (EUROPE) LT (IE)", benchmark:"Não informado", strategy:"Estratégia flexível de retorno absoluto em renda fixa que busca gerar retornos positivos em diferentes ambientes de mercado por meio de alocação ativa entre juros, crédito e moedas. O fundo combina análise macroeconômica, seleção de títulos e gestão de risco robusta para entregar retornos consistentes ajustados ao risco, com limitada dependência da direção geral do mercado de bonds."},
    {name:"DNCA Invest Alpha Bonds", isin:"LU1860994273", ytd:4.37, minimum:"USD 1.000,00", redemption:"D+2", administrator:"Não informado", benchmark:"Não informado", strategy:"Estratégia flexível de retorno absoluto em renda fixa, gerida pela experiente equipe multiestratégia de bonds da DNCA. O fundo busca entregar retornos acima da Euro Short-Term Rate + 2%, com volatilidade abaixo de 5% no horizonte recomendado, por meio de alocação ativa entre títulos soberanos globais, títulos ligados à inflação, moedas, crédito e mercados emergentes. Utilizando um framework proprietário macro e de valuation, os gestores ajustam dinamicamente a duração entre -3 e +7 anos."}
  ]},
  {name:"Ações - Global", products:[
    {name:"BTG Pactual Sicav Global Equities", isin:"LU3060589838", ytd:2.09, minimum:"USD 1.000,00", redemption:"D+2/D+4", administrator:"BTG PACTUAL EUROPE AM S.A. (LU)", benchmark:"MSCI ACWI NR USD", strategy:"Estratégia de alocação global com foco em mercados globais de ações, gerida ativamente pela equipe de Portfolio Solutions do BTG Pactual. O fundo investe estrategicamente em fundos mútuos de ações, ETFs e ações diretas entre regiões e setores. Seu objetivo é alcançar valorização de capital no longo prazo por meio de exposição diversificada a mercados desenvolvidos e emergentes."},
    {name:"WCM Select Global Growth Equity", isin:"LU2169560799", ytd:-1.17, minimum:"USD 500,00", redemption:"D+3", administrator:"NATIXIS IM INTERNATIONAL (LU)", benchmark:"MSCI ACWI NR USD", strategy:"Estratégia global de crescimento em ações que investe sem restrições entre mercados desenvolvidos, emergentes e fronteiriços, sem viés setorial ou regional. A estratégia emprega uma abordagem bottom-up que busca identificar empresas com fundamentos atrativos, como crescimento de longo prazo em receita e lucro, e com forte probabilidade de crescimento futuro superior, com ênfase particular na identificação e análise da vantagem competitiva (\"moat\") da empresa e sua trajetória ao longo do tempo."},
    {name:"Jupiter Merian World Equity", isin:"IE0005263466", ytd:6.54, minimum:"USD 500,00", redemption:"D+3", administrator:"JUPITER AM (EUROPE) LT (IE)", benchmark:"MSCI ACWI NR USD", strategy:"Segue uma estratégia sistemática e flexível em estilo de ações. Ajusta dinamicamente os pesos entre cinco fatores de seleção de ações (como valuation dinâmico e crescimento sustentável), combinando fundamentos com sinais de momentum, reversão e sentimento. Orientado por dados em vez de opiniões, busca explorar vieses comportamentais em vez de ser vítima deles. Analisando cerca de 7.000 ações diariamente (vs. cerca de 1.500 no índice MSCI World), constrói um portfólio diversificado e balanceado por setor e capitalização."},
    {name:"Wellington Global Quality Growth", isin:"LU1084869962", ytd:1.24, minimum:"USD 500,00", redemption:"D+2", administrator:"WELLINGTON LUX (LU)", benchmark:"MSCI ACWI NR USD", strategy:"Estratégia global de ações gerida ativamente que investe em aproximadamente 60–90 ações de alta convicção ao redor do mundo. O fundo foca em empresas de alta qualidade com vantagens competitivas duráveis, balanços sólidos e crescimento de lucros sustentável, buscando entregar valorização de capital no longo prazo por meio de seleção disciplinada de ações em mercados globais."},
    {name:"JPM Global Select Equity", isin:"LU0070217475", ytd:-0.1, minimum:"USD 1.000,00", redemption:"D+3", administrator:"JP MORGAN AM (EUROPE) (LU)", benchmark:"MSCI ACWI NR USD", strategy:"O fundo busca superar os mercados globais de ações investindo principalmente em empresas ao redor do mundo. Utiliza um processo fundamentalista bottom-up de seleção de ações, construído sobre a plataforma global de pesquisa do J.P. Morgan, com mais de 80 analistas cobrindo cerca de 2.500 ações. A filosofia é agnóstica em relação a estilo, buscando permanecer no segmento \"core\", sem viés persistente de crescimento ou valor."}
  ]},
  {name:"Ações - EUA Crescimento", products:[
    {name:"Loomis Sayles US Growth", isin:"LU1429558221", ytd:-4.25, minimum:"USD 1.000,00", redemption:"D+3", administrator:"NATIXIS IM INTERNATIONAL (LU)", benchmark:"Russell 1000 Growth TR USD", strategy:"Estratégia concentrada de ações americanas de grande capitalização e crescimento, que investe em um portfólio seleto de empresas de alta qualidade com vantagens competitivas sustentáveis, forte geração de caixa e potencial de crescimento de longo prazo. Gerida por Aziz Hamzaogullari e apoiada por uma equipe de pesquisa experiente, busca investir em negócios negociados abaixo de seu valor intrínseco estimado. O portfólio é tipicamente concentrado em 30–40 posições de alta convicção."},
    {name:"AB American Growth Portfolio", isin:"LU0079474960", ytd:-2.21, minimum:"USD 500,00", redemption:"D+3", administrator:"ALLIANCEBERNSTEIN (LU)", benchmark:"Russell 1000 Growth TR USD", strategy:"Estratégia concentrada de ações americanas de grande capitalização e crescimento, que investe em aproximadamente 40–60 ações de alta convicção. Gerida por John Fogarty e Vinay Thapar, a estratégia foca em empresas com vantagens competitivas duráveis, altos retornos sobre ativos, forte geração de caixa e oportunidades atrativas de reinvestimento. Por meio de um processo de pesquisa bottom-up rigoroso, a equipe busca negócios capazes de entregar crescimento persistente de lucros e compounding de longo prazo."}
  ]},
  {name:"Ações - EUA Valor", products:[
    {name:"FTGF Clearbridge US Value Fund", isin:"IE00B19Z3581", ytd:10.67, minimum:"USD 500,00", redemption:"D+3", administrator:"FRANKLIN TEMPLETON IM LTD (IE)", benchmark:"Russell 1000 Value TR USD", strategy:"Estratégia de ações de valor americanas, gerida ativamente, focada em empresas de alta qualidade negociadas abaixo do valor intrínseco. Por meio de um processo disciplinado de pesquisa fundamentalista e uma abordagem de investimento de longo prazo, o fundo busca capitalizar em ineficiências de mercado, entregando retornos atrativos ajustados ao risco ao longo dos ciclos de mercado."}
  ]},
  {name:"Ações - EUA Blend", products:[
    {name:"PIMCO US StockPLUS", isin:"IE00B1D7YP71", ytd:6.86, minimum:"USD 500,00", redemption:"D+3", administrator:"PIMCO GLOBAL ADVISORS (EUROPE) LTD (IE)", benchmark:"S&P 500 (TR)", strategy:"Estratégia de ações americanas que combina exposição ao mercado via S&P 500 com a expertise da PIMCO em renda fixa ativa e derivativos, buscando retornos acima do índice. Gerida pela equipe multiativos da PIMCO, incluindo Bryan Tsu e Jing Yang, a estratégia obtém exposição eficiente a ações por meio de derivativos, investindo o colateral em títulos de renda fixa geridos ativamente. Essa abordagem distinta busca ampliar retornos, diversificar fontes de alfa e superar o S&P 500 no longo prazo."},
    {name:"T.Rowe Price US Structured Research Equity Fund", isin:"LU2954937806", ytd:7.17, minimum:"USD 500,00", redemption:"D+3", administrator:"T ROWE PRICE GLOBAL INV SERVICES LTD (LU)", benchmark:"S&P 500 (TR)", strategy:"Estratégia core de ações americanas, gerida ativamente, que combina a capacidade de pesquisa fundamentalista da T. Rowe Price com um processo de construção de portfólio altamente estruturado e controlado por risco. Cerca de 30 analistas especialistas por setor selecionam ações em suas respectivas indústrias, enquanto as exposições setoriais, de estilo e de fatores permanecem próximas às do S&P 500. A estratégia busca gerar retorno em excesso consistente, principalmente por meio de seleção de ações bottom-up."}
  ]},
  {name:"Ações - EUA Blend 130/30", products:[
    {name:"JP Morgan US Select Equity Plus", isin:"LU0292454872", ytd:-0.08, minimum:"USD 1.000,00", redemption:"D+3", administrator:"JP MORGAN AM (EUROPE) (LU)", benchmark:"S&P 500 (TR)", strategy:"Estratégia core de ações americanas de grande capitalização que combina a expertise do J.P. Morgan em seleção fundamentalista de ações com técnicas avançadas de construção de portfólio, buscando superar consistentemente o S&P 500. Gerida por quatro gestores experientes, o portfólio investe principalmente em ações americanas de alta convicção identificadas por meio de ampla pesquisa proprietária. A estratégia busca gerar alfa por meio da seleção de ações, mantendo ampla exposição ao mercado."}
  ]},
  {name:"Ações - EUA Small Cap", products:[
    {name:"T.Rowe Price US Smaller Companies", isin:"LU0133096635", ytd:14.91, minimum:"USD 500,00", redemption:"D+3", administrator:"T ROWE PRICE GLOBAL INV SERVICES LTD (LU)", benchmark:"Russell 2500 TR USD", strategy:"Estratégia de ações americanas de pequena capitalização que busca valorização de capital no longo prazo por meio de seleção de ações fundamentalista e orientada por pesquisa. O fundo investe principalmente em pequenas empresas de alta qualidade, com modelos de negócio duráveis, perspectivas de crescimento atrativas e forte posicionamento competitivo. Aproveitando a ampla plataforma global de pesquisa da T. Rowe Price, o portfólio tipicamente mantém entre 80 e 130 ações."}
  ]},
  {name:"Ações - Europa", products:[
    {name:"GS Europe CORE Portfolio", isin:"LU1599216030", ytd:3.78, minimum:"USD 500,00", redemption:"D+3", administrator:"GOLDMAN SACHS AM (LU)", benchmark:"MSCI Europe USD", strategy:"Estratégia quantitativa de ações europeias que busca valorização de capital no longo prazo por meio de um portfólio diversificado de empresas europeias. A estratégia utiliza o modelo multifator proprietário CORE® da Goldman Sachs Asset Management, combinando fatores como valuation, qualidade, momentum e sentimento para identificar oportunidades atrativas. Apoiada por uma equipe quantitativa altamente experiente e uma das maiores plataformas globais de pesquisa e gestão de risco do setor."},
    {name:"Jupiter European Select", isin:"LU0966834136", ytd:16.38, redemption:"D+3", administrator:"Não informado", benchmark:"MSCI Europe USD", strategy:"Estratégia europeia de ações de alta convicção, gerida ativamente, que busca gerar valorização de capital no longo prazo por meio de seleção fundamentalista bottom-up. O portfólio é concentrado em aproximadamente 30–50 empresas e segue uma abordagem flexível, agnóstica em relação a estilo, permitindo aos gestores investir entre setores, países e estilos de investimento. A estratégia busca gerar retorno em excesso principalmente por meio de insights específicos sobre as empresas."}
  ]},
  {name:"Ações - Japão", products:[
    {name:"Nomura Japan Strategic Value", isin:"IE00B3XBYN16", ytd:1.73, minimum:"USD 500,00", redemption:"D+3", administrator:"NOMURA AM (IE)", benchmark:"MSCI Japan USD", strategy:"Estratégia de ações japonesas que investe em aproximadamente 70–150 ações, utilizando uma abordagem disciplinada bottom-up focada em empresas subvalorizadas e com catalisadores para criação de valor. A equipe aplica um framework proprietário que avalia valor de ativos, poder de geração de lucro e valor de franquia para identificar oportunidades de alta convicção. Conta com uma equipe de investimento experiente, com média de 19 anos de experiência no setor, e uma das maiores plataformas de pesquisa do Japão."},
    {name:"Franklin Templeton Japan Fund", isin:"LU0231790832", ytd:2.56, minimum:"USD 1.000,00", redemption:"D+3", administrator:"Não informado", benchmark:"MSCI Japan USD", strategy:"Estratégia de ações japonesas gerida ativamente, focada em identificar empresas subvalorizadas com fundamentos sólidos e perspectivas de lucro em melhora. Aproveitando ampla pesquisa local e engajamento direto com as empresas, o fundo busca capitalizar em oportunidades estruturais no mercado japonês, entregando valorização de capital no longo prazo."}
  ]},
  {name:"Ações - Mercados Emergentes", products:[
    {name:"Wellington Emerging Markets Research", isin:"LU1366343215", ytd:9.36, minimum:"USD 500,00", redemption:"D+1/D+2", administrator:"WELLINGTON LUX (LU)", benchmark:"MSCI EM USD", strategy:"Estratégia de ações de mercados emergentes que busca valorização de capital no longo prazo por meio de seleção fundamentalista bottom-up. O fundo investe entre países e setores de mercados emergentes, aproveitando a ampla plataforma global de pesquisa da Wellington para identificar empresas de alta qualidade com potencial de crescimento sustentável. O portfólio é diversificado e tipicamente mantém entre 60 e 100 ações."},
    {name:"Robeco QI Emerging Markets", isin:"LU0565011698", ytd:12.5, minimum:"USD 500,00", redemption:"D+3", administrator:"ROBECO INST AM (LU)", benchmark:"MSCI EM USD", strategy:"Estratégia sistemática de ações de mercados emergentes que combina os fatores Valor, Qualidade, Momentum e Baixo Risco dentro de um framework quantitativo disciplinado. Aproveitando a ampla expertise quantitativa da Robeco, o fundo busca capturar alfa de longo prazo em mercados emergentes, mantendo ampla diversificação e controles de risco robustos."},
    {name:"Schroder Asian Opportunities", isin:"LU0106259558", ytd:10.88, minimum:"USD 1.000,00", redemption:"D+3", administrator:"SCHRODER IM EUROPE (LU)", benchmark:"MSCI EM USD", strategy:"Estratégia de ações da Ásia ex-Japão que investe em aproximadamente 60–70 empresas de alta convicção na região. Gerida por uma equipe experiente de ações asiáticas, apoiada por amplos recursos de pesquisa local, a estratégia segue uma abordagem bottom-up focada em identificar negócios com crescimento sustentável, fortes vantagens competitivas e valuations atrativos. O portfólio é diversificado entre os principais mercados asiáticos, com exposição relevante a tecnologia, financeiro e consumo."},
    {name:"Wellington Asia Technology", isin:"LU1751454437", ytd:9.69, minimum:"USD 1.000,00", redemption:"D+3", administrator:"Não informado", benchmark:"MSCI EM USD", strategy:"Gerido ativamente, busca entregar retornos totais de longo prazo acima do índice MSCI All Country Asia Pacific Technology Custom Sector, investindo principalmente em ações de empresas de tecnologia que operam na Ásia. A abordagem busca identificar empresas bem geridas que se beneficiam da crescente importância da região no setor de tecnologia, incluindo fabricantes de semicondutores, eletrônicos, software e serviços de tecnologia."}
  ]},
  {name:"Ações - Setores", products:[
    {name:"Blackrock World Technology", isin:"LU0056508442", ytd:8.5, minimum:"USD 1.000,00", redemption:"D+3", administrator:"BLACKROCK LUX (LU)", benchmark:"Não informado", strategy:"Estratégia global de ações de tecnologia que investe em aproximadamente 30–75 posições de alta convicção entre software, semicondutores, internet, hardware e serviços habilitados por tecnologia. Gerida por uma equipe especializada em tecnologia, apoiada por mais de 25 analistas dedicados e profissionais de data science, o fundo segue uma abordagem bottom-up e intensiva em pesquisa, focada em identificar beneficiários de longo prazo da inovação, como inteligência artificial, computação em nuvem e digitalização. Classe A2; início em março de 1995."},
    {name:"BlueBox Funds Global Technology", isin:"LU1793345262", ytd:10.28, minimum:"USD 1.000,00", redemption:"D+1/D+2", administrator:"Não informado", benchmark:"Não informado", strategy:"Estratégia concentrada de tecnologia global que investe em 30–40 posições de alta convicção, principalmente em empresas com valor de mercado entre US$10bn e US$200bn. Liderada por uma equipe de investimento experiente em tecnologia, com mais de duas décadas de expertise setorial, o fundo segue um framework proprietário focado em habilitadores tecnológicos que se beneficiam da crescente integração entre computação e o mundo físico, como semicondutores, automação, IA e computação em nuvem. Classe A; início em março de 2018."},
    {name:"JP Morgan US Technology", isin:"LU0210536867", ytd:-5.66, redemption:"D+3", administrator:"Não informado", benchmark:"Não informado", strategy:"Estratégia americana de ações de tecnologia, gerida ativamente, que busca valorização de capital no longo prazo por meio de seleção fundamentalista de ações em todo o ecossistema de tecnologia. O fundo adota uma abordagem all- cap e pode investir além dos setores tradicionais de tecnologia, oferecendo exposição a temas estruturais como IA, computação em nuvem, cibersegurança e digitalização. Sua abordagem flexível e agnóstica em relação ao benchmark permite aos gestores identificar oportunidades além das grandes empresas de tecnologia."},
    {name:"AB International Health Care", isin:"LU0058720904", ytd:13.51, minimum:"USD 500,00", redemption:"D+3", administrator:"ALLIANCEBERNSTEIN (LU)", benchmark:"Não informado", strategy:"Estratégia global de ações de saúde que investe principalmente em empresas de farmacêuticos, biotecnologia, tecnologia médica, serviços de saúde e ciências da vida. O portfólio é gerido por uma equipe experiente em saúde, apoiada por ampla capacidade de pesquisa fundamentalista, utilizando uma abordagem bottom-up para identificar negócios com vantagens competitivas duráveis, forte geração de caixa e perspectivas atrativas de crescimento de longo prazo. Classe A; início em julho de 1983."},
    {name:"Janus Henderson Global Life Science", isin:"IE0009355771", ytd:16.22, minimum:"USD 500,00", redemption:"D+3", administrator:"HENDERSON MGMNT (LU)", benchmark:"Não informado", strategy:"Busca crescimento de capital no longo prazo, visando superar o índice MSCI World Health Care em 2%+ ao ano em um horizonte de 5 anos. Gerido por especialistas que entendem tanto a ciência quanto o negócio da saúde, investe globalmente (mínimo de 80%) em empresas de qualquer porte que atendam necessidades médicas não atendidas ou melhorem a eficiência do setor de saúde. O portfólio mantém equilíbrio entre farmacêuticos, biotecnologia, serviços de saúde e dispositivos médicos. Classe A2; início em março de 2000."}
  ]},
  {name:"Ações - Temáticos", products:[
    {name:"Pictet - Robotics", isin:"LU1279333675", ytd:7.52, minimum:"USD 500,00", redemption:"D+2", administrator:"PICTET AM (EUROPE) (LU)", benchmark:"Não informado", strategy:"Estratégia global temática de ações que investe em empresas beneficiadas pela adoção de longo prazo de robótica, automação e inteligência artificial. O fundo investe em toda a cadeia de valor, incluindo automação industrial, sensores, software, tecnologia de saúde, sistemas autônomos e infraestrutura digital. Gerido pela consolidada plataforma de ações temáticas da Pictet Asset Management, o portfólio tipicamente mantém entre 40 e 80 ações de alta convicção globalmente. Classe P; início em outubro de 2015."}
  ]},
  {name:"REITs", products:[
    {name:"Janus Henderson Global Property", isin:"LU0209137388", ytd:7.98, minimum:"USD 500,00", redemption:"D+3", administrator:"HENDERSON GLOBAL INV LTD (LU)", benchmark:"FTSE EPRA Nareit Developed USD", strategy:"Estratégia global de ações imobiliárias que investe em empresas de real estate e REITs de alta qualidade ao redor do mundo. Combinando análise macroeconômica com pesquisa fundamentalista, o fundo busca capturar oportunidades de crescimento e renda de longo prazo entre diversos setores imobiliários, mantendo uma abordagem disciplinada de gestão de risco. Classe A2; início em janeiro de 2005."},
    {name:"Nordea 1 - Global Real Estate", isin:"LU0705260189", ytd:7.04, minimum:"USD 500,00", redemption:"D+3", administrator:"NORDEA INV FUNDS (LU)", benchmark:"FTSE EPRA Nareit Developed USD", strategy:"Estratégia global de REITs gerida ativamente pela Duff & Phelps, especialista em ativos reais listados. O fundo investe em 50–70 empresas imobiliárias e REITs de alta qualidade ao redor do mundo, combinando análise top-down dos mercados imobiliários com pesquisa fundamentalista bottom-up. A equipe de investimento, liderada por gestores experientes com décadas de expertise no setor, foca em empresas com equipes de gestão sólidas, valuations atrativos e balanços resilientes. Classe BP; início em novembro de 2011."}
  ]},
  {name:"Multi Ativos", products:[
    {name:"BTG Pactual Sicav Balanced Fund", isin:"LU2451829373", ytd:0.27, minimum:"USD 500,00", redemption:"D+2/D+4", administrator:"BTG PACTUAL EUROPE AM S.A. (LU)", benchmark:"Não informado", strategy:"Estratégia de alocação internacional com exposição a diferentes classes de ativos globais, com gestão ativa pela equipe de Portfolio Solutions do BTG Pactual. O fundo, com perfil balanceado e alocação estratégica entre renda variável e renda fixa, pode investir em fundos mútuos globais, ETFs e ativos diretos, com o objetivo de preservar e crescer capital no longo prazo, sem referência a um índice de mercado. Classe A; início em janeiro de 2023."},
    {name:"Blackrock ESG Multi Asset", isin:"LU0494093205", ytd:7.86, minimum:"USD 1.000,00", redemption:"D+3", administrator:"BLACKROCK LUX (LU)", benchmark:"Não informado", strategy:"Estratégia multiativos globalmente diversificada que combina alocação ativa de ativos com integração ESG para entregar crescimento de capital no longo prazo e retornos atrativos ajustados ao risco. Aproveitando a ampla capacidade de pesquisa e gestão de risco da BlackRock, o fundo aloca dinamicamente entre classes de ativos, mantendo forte foco em sustentabilidade. Classe A2; início em janeiro de 1999."}
  ]},
  {name:"Alternativos Líquidos - Long Short Equity", products:[
    {name:"Pictet TR - Atlas", isin:"LU1433232003", ytd:3.59, minimum:"USD 500,00", redemption:"D+3", administrator:"PICTET AM (EUROPE) (LU)", benchmark:"Não informado", strategy:"Estratégia global long/short de ações, gerida pela experiente equipe de Total Return da Pictet, liderada por Matthieu Fleck. O fundo combina análise macro top-down com seleção fundamentalista bottom-up de ações para identificar oportunidades atrativas, tanto compradas quanto vendidas, em mercados desenvolvidos e emergentes. Tipicamente mantém 40–50 posições compradas e 20–40 vendidas, gerindo ativamente a exposição líquida (0–50%). Classe HP; início em novembro de 2016."},
    {name:"Schroder GAIA Egerton", isin:"LU0548376150", ytd:-2.09, minimum:"USD 1.000,00", redemption:"D+3/D+3", administrator:"SCHRODER IM EUROPE (LU)", benchmark:"Não informado", strategy:"Estratégia global long/short de ações, gerida pela experiente equipe de investimento da Egerton Capital, com média de cerca de 26 anos de experiência em investimentos. Gerido junto à estratégia long/short principal da Egerton, o fundo investe em 30–60 posições compradas e 40–80 vendidas, combinando pesquisa fundamentalista profunda, expertise em análise contábil forense e gestão de risco disciplinada. Classe A1; início em novembro de 2009."},
    {name:"AQR Delphi L/S Equity", isin:"LU1842781202", ytd:15.05, minimum:"USD 500,00", redemption:"D+3/D+3", administrator:"Não informado", benchmark:"Não informado", strategy:"Estratégia sistemática long/short de ações desenhada para gerar alfa por meio de seleção de títulos, mantendo exposição limitada ao mercado. Aproveitando os modelos quantitativos proprietários e sinais de fatores diversificados da AQR, o fundo busca entregar retornos atrativos ajustados ao risco com baixa correlação a classes de ativos tradicionais. Classe RAU; início em outubro de 2018."}
  ]},
  {name:"Alternativos Líquidos - EUA Baixa Volatilidade", products:[
    {name:"JP Morgan US Hedged (Low Vol Fund)", isin:"LU1297690502", ytd:-3.63, minimum:"USD 1.000,00", redemption:"D+3", administrator:"JP MORGAN AM (EUROPE) (LU)", benchmark:"Não informado", strategy:"Estratégia americana de ações com hedge, gerida ativamente, que busca entregar retorno total com volatilidade reduzida em relação ao mercado amplo de ações americanas, por meio de uma combinação de posições em ações e estratégias de opções para mitigar risco de queda. A estratégia busca participar da valorização do mercado acionário mantendo um perfil de risco mais defensivo ao longo dos ciclos de mercado."}
  ]},
  {name:"Alternativos Líquidos - Event Driven", products:[
    {name:"Blackrock Global Event Driven", isin:"LU1251620883", ytd:5.0, minimum:"USD 1.000,00", redemption:"D+3", administrator:"BLACKROCK LUX (LU)", benchmark:"Não informado", strategy:"Estratégia alternativa focada em arbitragem de fusões e oportunidades de eventos corporativos, incluindo aquisições, spin-offs e reestruturações. Por meio de análise fundamentalista rigorosa e gestão de risco, o fundo busca gerar retornos atrativos ajustados ao risco com baixa dependência da direção tradicional do mercado e fortes benefícios de diversificação."}
  ]},
  {name:"Alternativos Líquidos - Multiestrategia", products:[
    {name:"Schroder GAIA Wellington Pagosa", isin:"LU1732474868", ytd:1.57, minimum:"USD 1.000,00", redemption:"D+3/D+3", administrator:"SCHRODER IM EUROPE (LU)", benchmark:"Não informado", strategy:"Estratégia alternativa multiativos que busca gerar retornos atrativos ajustados ao risco com baixa correlação aos mercados tradicionais de ações e renda fixa. Gerido por meio de uma abordagem flexível e orientada por pesquisa, o fundo investe entre classes de ativos globais, incluindo ações, renda fixa, moedas e derivativos, assumindo posições compradas e vendidas para expressar visões macroeconômicas e de valor relativo. Apoiada na ampla plataforma global de investimentos da Wellington."}
  ]}
];

function renderFundCard(group, fund) {
  const performance = fund.ytd;
  const performanceClass = performance === undefined || performance === null || performance === 0
    ? "is-neutral"
    : performance > 0 ? "is-positive" : "is-negative";
  const performanceMarkup = fund.yield
    ? `<div class="metric"><span class="metric__value">Yield ${formatDecimalComma(fund.yield)}</span></div>`
    : performance !== undefined && performance !== null
      ? `<div class="metric"><span class="metric__value ${performanceClass}">${performance > 0 ? "+" : ""}${performance.toFixed(2).replace(".", ",")}%</span><span class="metric__label">Retorno 12M</span></div>`
      : "";
  const details = [
    `<div class="stat stat--full"><dt class="stat__label">ISIN</dt><dd class="stat__value">${fund.isin}</dd></div>`
  ];

  if (fund.minimum) details.push(`<div class="stat"><dt class="stat__label">Aporte mínimo</dt><dd class="stat__value">${fund.minimum}</dd></div>`);
  if (fund.redemption) details.push(`<div class="stat"><dt class="stat__label">Resgate</dt><dd class="stat__value">${fund.redemption}</dd></div>`);

  const info = [["Administrador", fund.administrator], ["Benchmark", fund.benchmark]]
    .filter(([, value]) => value)
    .map(([label, value]) => `<div class="stat"><dt class="stat__label">${label}</dt><dd class="stat__value">${value}</dd></div>`)
    .join("");

  return `
    <article class="card card--fund">
      <div class="card__head">
        <span class="card__eyebrow">${group.name}</span>
        <h4 class="card__title card__title--sm">${fund.name}</h4>
      </div>
      ${performanceMarkup}
      <dl class="stats stats--2">${details.join("")}</dl>
      ${fund.strategy ? `<p class="fund-strategy">${fund.strategy}</p>` : ""}
      <dl class="fund-info">${info}</dl>
    </article>`;
}

function renderFundBrowser(panel, groups = fundGroups) {
  if (!panel) return;

  panel.innerHTML = `
    <nav class="shop__list" role="tablist" aria-label="Temas de fundos de investimentos">
      ${groups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-fund-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
    </nav>
    <div class="shop__content" data-category-content></div>`;

  const content = panel.querySelector("[data-category-content]");
  const classTabs = Array.from(panel.querySelectorAll("[data-fund-class]"));

  function renderGroup(index) {
    const group = groups[index];
    content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">Confira na plataforma as taxas atualizadas.</div><div class="grid grid--cards">${
      group.products.map((fund)=>renderFundCard(group, fund)).join("")
    }</div>`;
  }

  classTabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      renderGroup(Number(tab.dataset.fundClass));
    });
  });

  renderGroup(0);
}

const usFundGroupOrder = [
  "Ações - EUA Blend",
  "Multi Ativos",
  "Renda Fixa - Flexível",
  "Ações - Global",
  "Renda Fixa - High Yield",
  "Money Market",
  "Ações - Setores",
  "Renda Fixa - Grau de Investimento",
  "Ações - EUA Valor",
  "Alternativos Líquidos - Long Short Equity",
  "Renda Fixa - Curta Duração",
  "Ações - Japão",
  "Renda Fixa - Mercados Emergentes",
  "Ações - Europa",
  "REITs",
  "Renda Fixa - Agregado Global",
  "Ações - EUA Crescimento",
  "Ações - Mercados Emergentes",
  "Alternativos Líquidos - Event Driven",
  "Renda Fixa - Curta Duração Ligada à Inflação",
  "Ações - Temáticos",
  "Renda Fixa - Retorno Absoluto",
  "Ações - EUA Small Cap",
  "Alternativos Líquidos - Multiestrategia",
  "Ações - EUA Blend 130/30",
  "Alternativos Líquidos - EUA Baixa Volatilidade",
  "Crédito Global (posição existente)"
];
const usFundGroups = usFundGroupOrder.map((name)=>fundGroups.find((group)=>group.name===name));

renderFundBrowser(document.getElementById("fund-browser"));
renderFundBrowser(document.getElementById("us-fund-browser"), usFundGroups);

const etfGroups = [
  {name:"Caixa e Curto Prazo", products:[
    ["iShares $ Treasury Bd 0-1yr ETF USD Acc","IB01","IE00BGSF1X88","0.07%","3.4%"],
    ["iShares $ Treasury Bd 0-1yr ETF USD Dist","IBTU","IE00BGR7L912","0.07%","3.4%"],
    ["iShares $ Ultrashort Bond ETF USD Acc","ERNA","IE00BGCSB447","0.09%","3.5%"],
    ["iShares $ Ultrashort Bond ETF USD Dist","ERND","IE00BCRY6227","0.09%","3.5%"],
    ["PIMCO USD Short Mat ETF","MINT","IE00B67B7N93","0.35%","3.8%"],
    ["iShares $ Treasury Bd 1-3yr ETF USD Acc","IBTA","IE00BYXPSP02","0.07%","1.5%"],
    ["iShares $ Treasury Bd 1-3y ETF USD Dist","IDBT","IE00B14X4S71","0.07%","1.5%"],
    ["iShares $ Short Dur Corp Bd ETF USD Acc","SDIA","IE00BYXYYP94","0.20%","1.5%"],
    ["iShares $ Short Dur Corp Bd ETF USD Dist","SDIG","IE00BCRY5Y77","0.20%","1.5%"],
    ["UBS BBG US Liquid Corp 1-5 ETF USD dis","UC86","LU1048314949","0.16%","0.3%"],
    ["Vanguard USD Corp 1-3yr Bd ETF USD Acc","VDCA","IE00BGYWSV06","0.09%","1.9%"],
    ["Vanguard USD Corp 1-3yr Bd UCITS ETF","VDUC","IE00BDD48R20","0.09%","1.9%"],
    ["iShares $ Corp Bd 0-3y ESG SRI ETF $ Dist","SUSU","IE00BZ048579","0.12%","2.3%"],
    ["Amundi US Treasury 1-3Y ETF Dist","US13","LU1407887162","0.07%","-"]
  ]},
  {name:"Títulos do Tesouro EUA e Governo", products:[
    ["iShares $ Treasury Bd 20+y ETF USD Acc","DTLA","IE00BFM6TC58","0.07%","-3.5%"],
    ["iShares $ Treasury Bd 3-7y ETF USD Acc","CBU7","IE00B3VWN393","0.07%","-0.7%"],
    ["iShares $ Treasury Bd 7-10y ETF USD Acc","CBU0","IE00B3VWN518","0.07%","-1.8%"],
    ["Xtrackers US Treasuries ETF 1D","XUTD","LU0429459356","0.06%","-0.6%"],
    ["iShares US Mortgage Backed Secs ETF $ Acc","IMBA","IE00BYXYYN70","0.28%","-0.9%"],
    ["Vanguard USD Trs Bd ETF USD Acc","VDTA","IE00BGYWFS63","0.07%","-0.7%"],
    ["Invesco US Trs Bd 7-10 Yr ETF USD Dis","TREX","IE00BF2FN646","0.06%","-1.9%"],
    ["Amundi US Treasury 7-10Y ETF Dist","US71","LU1407888053","0.07%","-2.1%"],
    ["Invesco US Treasury Bond ETF USD Dis","TRES","IE00BF2GFH28","0.06%","-0.7%"]
  ]},
  {name:"Títulos Globais", products:[
    ["iShares Core Global Aggt Bd ETF USD Dist","AGGG","IE00B3F81409","0.10%","-2.2%"],
    ["Vanguard Global Aggt Bd ETF USD H Acc","VAGU","IE00BG47KJ78","0.10%","0.1%"],
    ["State Street SPDR Bloomberg Global Aggregate Bond ETF","GLAG","IE00B43QJJ40","0.10%","-2.2%"],
    ["iShares Global Govt Bond ETF USD Acc","IGLA","IE00BYZ28V50","0.20%","-3.5%"]
  ]},
  {name:"Títulos Protegidos da Inflação", products:[
    ["iShares $ TIPS ETF USD Acc","IDTP","IE00B1FZSC47","0.10%","-1.2%"],
    ["Amundi US TIPS ETF Dist","TIPU","LU1452600270","0.10%","-1.3%"],
    ["iShares $ TIPS 0-5 ETF USD Dist","TIP5","IE00BDQYWQ65","0.10%","1.0%"]
  ]},
  {name:"Corporativo Grau de Investimento", products:[
    ["iShares $ Corp Bond ETF USD Acc","LQDA","IE00BYXYYJ35","0.20%","-2.3%"],
    ["iShares Global Corp Bond ETF USD Dist","CORP","IE00B7J7TB45","0.20%","-2.8%"],
    ["iShares Global Corp Bond ETF USD Acc","CRPA","IE00BFM6TB42","0.20%","-2.8%"],
    ["iShares $ Floating Rate Bd ETF USD Acc","FLOA","IE00BDFGJ627","0.10%","3.9%"],
    ["iShares $ Floating Rate Bd ETF USD Dist","FLOT","IE00BZ048462","0.10%","3.9%"],
    ["Vanguard USD Corp Bd ETF USD Acc","VDPA","IE00BGYWFK87","0.09%","-1.0%"],
    ["Xtrackers USD Corporate Bond ETF 1D","XDGU","IE00BZ036H21","0.12%","-2.3%"]
  ]},
  {name:"High Yield", products:[
    ["iShares $ High Yld Corp Bd ETF USD Acc","IHYA","IE00BYXYYL56","0.50%","-0.4%"],
    ["iShares Global HY Corp Bd ETF USD Dist","HYLD","IE00B74DQ490","0.50%","-2.8%"],
    ["iShares Global HY Corp Bd ETF USD Acc","HYLA","IE00BYWZ0440","0.50%","-2.8%"],
    ["Xtrackers USD HY Corp Bond ETF 1D","XUHY","IE00BDR5HM97","0.20%","-0.1%"],
    ["Xtrackers USD HY Corp Bond ETF 1C","XUHA","IE00BDR5HN05","0.20%","-0.1%"],
    ["iShares $ Short Dur HY Corp Bd ETF $ Dist","SDHY","IE00BCRY6003","0.45%","0.6%"]
  ]},
  {name:"Títulos de Mercados Emergentes", products:[
    ["iShares JP Morgan $ EM Bd ETF USD Acc","JPEA","IE00BYXYYK40","0.45%","-2.0%"],
    ["iShares JP Morgan Advcd $ EM Bd ETF $ Acc","EMSA","IE00BF553838","0.45%","-1.8%"],
    ["iShares JP Morgan Advcd $ EM Bd ETF USD Dist","EMES","IE00BDDRDW15","0.45%","-1.8%"],
    ["iShares JPMorgan $ EM Corp Bd ETF $ Acc","EMCA","IE00BFM6TD65","0.50%","-0.3%"],
    ["iShares JPMorgan $ EM Corp Bd ETF $ Dist","EMCR","IE00B6TLBW47","0.50%","-0.3%"],
    ["Vanguard USD EM Govt Bd ETF USD Acc","VDEA","IE00BGYWCB81","0.25%","-1.4%"],
    ["Vanguard USD EM Govt Bd UCITS ETF","VDET","IE00BZ163L38","0.23%","-1.4%"],
    ["JPM USD Emerging Mkts Sov Bd ETF USD Inc","JPMB","IE00BDFC6G93","0.39%","-1.3%"]
  ]},
  {name:"EUA Large-Cap Blend (S&P 500)", products:[
    ["iShares Core S&P 500 ETF USD Acc","CSPX","IE00B5BMR087","0.07%","7.5%"],
    ["Vanguard S&P 500 ETF USD Acc","VUAA","IE00BFMXXD54","0.07%","7.5%"],
    ["Vanguard S&P 500 UCITS ETF","VUSD","IE00B3XXRP09","0.07%","7.5%"],
    ["Invesco S&P 500 ETF","SPXS","IE00B3YCGJ38","0.05%","7.6%"],
    ["Invesco S&P 500 ETF (Dist)","SPXD","IE00BYML9W36","0.05%","7.6%"],
    ["iShares Core S&P 500 ETF USD Dist","IDUS","IE0031442068","0.07%","7.5%"],
    ["iShares MSCI USA CTB Enh ESG ETF USD Dist","EEDS","IE00BHZPJ890","0.07%","6.4%"],
    ["State Street SPDR S&P 500 ETF USD Dist Unhedged","SPY5","IE00B6YX5C33","0.03%","7.5%"],
    ["Amundi Core S&P 500 Swap ETF Acc","SP5C","LU1135865084","0.06%","7.6%"],
    ["Amundi Core S&P 500 Swap ETF USD Dist","LSPU","LU0496786657","0.06%","7.7%"],
    ["Xtrackers S&P 500 Swap ETF 1C","XSPU","LU0490618542","0.15%","7.5%"],
    ["Xtrackers MSCI USA ESG ETF 1C","XZMU","IE00BFMNPS42","0.15%","3.7%"],
    ["Xtrackers MSCI USA ETF 1C","XD9U","IE00BJ0KDR00","0.07%","7.5%"],
    ["iShares MSCI USA SRI ETF USD Acc","SUAS","IE00BYVJRR92","0.20%","12.0%"]
  ]},
  {name:"EUA Crescimento", products:[
    ["iShares NASDAQ 100 ETF USD Acc","CNDX","IE00B53SZB19","0.07%","6.8%"],
    ["Invesco EQQQ NASDAQ-100 ETF","EQQU","IE0032077012","0.07%","6.8%"],
    ["Amundi Core Nasdaq-100 Swap ETF Acc","NASD","LU1829221024","0.24%","6.9%"],
    ["Amundi IS Nasdaq-100 Swap ETF USD Acc","ANXU","LU1681038326","0.07%","-"]
  ]},
  {name:"EUA Valor", products:[
    ["iShares Edge MSCI USA Val Fac ETF $ Acc","IUVL","IE00BD1F4M44","0.20%","37.4%"],
    ["iShares Edge MSCI USA Qual Fac ETF $ Acc","IUQA","IE00BD1F4L37","0.20%","9.5%"]
  ]},
  {name:"EUA Small e Mid Cap", products:[
    ["State Street SPDR Russell 2000 US Small Cap ETF","R2US","IE00BJ38QD84","0.30%","12.6%"],
    ["State Street SPDR S&P 400 US Mid Cap ETF","SPY4","IE00B4YBJ215","0.30%","12.1%"],
    ["iShares S&P SmallCap 600 ETF USD Dist","IDP6","IE00B2QWCY14","0.30%","15.8%"],
    ["iShares MSCI USA Sm Cp CTB Enh ESG ETF USD Acc","CUSS","IE00B3VWM098","0.43%","15.8%"],
    ["Xtrackers Russell 2000 ETF 1C","XRSU","IE00BJZ2DD79","0.30%","12.4%"]
  ]},
  {name:"Ações Globais (MSCI World, FTSE All-World)", products:[
    ["iShares Core MSCI World ETF USD Acc","IWDA","IE00B4L5Y983","0.20%","7.5%"],
    ["Vanguard FTSE All-World UCITS ETF","VWRD","IE00B3RBWM25","0.22%","7.5%"],
    ["Xtrackers MSCI World ETF 1C","XDWD","IE00BJ0KDQ92","0.12%","7.5%"],
    ["Xtrackers MSCI World ETF 1D","XDWL","IE00BK1PV551","0.12%","7.5%"],
    ["iShares MSCI ACWI ETF USD Acc","ISAC","IE00B6R52259","0.20%","7.7%"],
    ["iShares MSCI World SRI ETF USD Dist","SUWS","IE00BDZZTM54","0.20%","8.5%"],
    ["HSBC MSCI World ETF","HMWDI","IE00B4X9L533","0.15%","7.5%"],
    ["iShares MSCI World ETF USD Dist","IDWR","IE00B0M62Q58","0.50%","7.1%"],
    ["Xtrackers MSCI World ESG ETF 1C","XZW0","IE00BZ02LR44","0.20%","3.3%"],
    ["Xtrackers MSCI World Swap ETF 1C","XMWD","LU0274208692","0.45%","7.3%"],
    ["UBS MSCI World Socially Responsible ETF USD Dist","WSRUUz","LU0629459743","0.22%","7.7%"],
    ["iShares MSCI World Quality Dividend Advanced ETF USD Dist","QDVW","IE00BYYHSQ67","0.38%","16.2%"],
    ["iShares MSCI World Quality Dividend Advanced ETF USD Acc","WQDA","IE00BKPSFC54","0.38%","16.2%"]
  ]},
  {name:"Europa e Desenvolvidos ex-EUA", products:[
    ["iShares Core MSCI Europe UCITS ETF EUR Dist","ISEU","IE00B1YZSC51","0.10%","5.4%"],
    ["Xtrackers MSCI Europe ETF 1C","XMED","LU0274209237","0.12%","5.5%"],
    ["Amundi IS Core MSCI Europe ETF DR","CEU2","LU1437015735","0.15%","5.5%"],
    ["Vanguard FTSE Developed Europe UCITS ETF","VEUD","IE00B945VV12","0.10%","5.3%"],
    ["Vanguard FTSE Developed Europe ETF EUR Acc","VWCG","IE00BK5BQX27","0.10%","5.3%"],
    ["Amundi MSCI Europe SRI Climate Paris Aligned ETF DR D","ESDU","LU2059756598","0.18%","2.6%"],
    ["Amundi MSCI Europe SRI Climate Paris Aligned ETF DR C","ESRU","LU1861137484","0.18%","2.6%"],
    ["JPM Europe Rsrch Enh Eq Act ETF EUR Acc","JERA","IE00BF4G7183","0.25%","5.9%"]
  ]},
  {name:"Japão", products:[
    ["iShares Core MSCI Japan IMI ETF USD Acc","IJPA","IE00B4L5YX21","0.12%","13.2%"],
    ["Amundi Core MSCI Japan UCITS ETF Acc","LCJD","LU1781541252","0.12%","12.6%"],
    ["Vanguard FTSE Japan ETF USD Acc","VJPA","IE00BFMXYX26","0.15%","12.8%"],
    ["Vanguard FTSE Japan ETF $ Dist","VJPU","IE00B95PGT31","0.15%","12.8%"],
    ["UBS Core MSCI Japan UCITS ETF JPY Dist","UC65","LU0136240974","0.19%","13.3%"],
    ["Xtrackers MSCI Japan ETF 1C","XMJD","LU0274209740","0.12%","13.4%"],
    ["iShares MSCI Japan Scrn ETF USD Acc","SAJP","IE00BFNM3L97","0.15%","14.5%"],
    ["iShares MSCI Japan Scrn ETF USD Dist","SDJP","IE00BFNM3M05","0.15%","14.5%"],
    ["Xtrackers MSCI Japan ESG ETF 1C","XZMJ","IE00BG36TC12","0.20%","12.5%"],
    ["iShares MSCI Japan CTB Enh ESG ETF USD Dist","EEJD","IE00BHZPJ346","0.15%","14.0%"]
  ]},
  {name:"Mercados Emergentes", products:[
    ["iShares Core MSCI EM IMI ETF USD Acc","EIMI","IE00BKM4GZ66","0.18%","7.7%"],
    ["iShares Core MSCI EM IMI ETF USD Dist","EIMU","IE00BD45KH83","0.18%","7.7%"],
    ["Amundi IS Core MSCI Emerg Mkts ETF Acc","AEME","LU1437017350","0.18%","-11.0%"],
    ["Xtrackers MSCI Emerging Markets ETF 1C","XMME","IE00BTJRMP35","0.18%","8.8%"],
    ["iShares MSCI EM ETF USD Dist","IDEM","IE00B0M63177","0.18%","8.8%"],
    ["UBS Core MSCI EM ETF USD Dist","UB30","LU0480132876","0.22%","8.9%"],
    ["iShares MSCI EM SRI ETF USD Acc","SUSM","IE00BYVJRP78","0.25%","5.2%"],
    ["Amundi IS MSCI Emerg Mkts Swp ETF USD Acc","AUEM","LU1681045453","0.20%","-"],
    ["iShares MSCI EM IMI Scrn ETF USD Acc","SAEM","IE00BFNM3P36","0.24%","8.6%"],
    ["iShares MSCI EM IMI Scrn ETF USD Dist","SEDM","IE00BFNM3N12","0.18%","8.6%"],
    ["iShares MSCI EM ETF USD Acc","IEMA","IE00B4L5YC18","0.18%","8.8%"],
    ["Vanguard FTSE Emerg Markets ETF USD Acc","VFEA","IE00BK5BR733","0.22%","1.7%"]
  ]},
  {name:"Ásia, China e Índia", products:[
    ["iShares MSCI EM Asia ETF USD Acc","CSEMAz","IE00B5L8K969","0.20%","10.3%"],
    ["Amundi IS MSCI Em Asia ETF-C USD","AASU","LU1681044563","0.20%","-"],
    ["State Street SPDR MSCI EM Asia ETF","EMAD","IE00B466KX20","0.55%","9.9%"],
    ["iShares MSCI AC Far East ex-Japan ETF $ Dist","IDFF","IE00B0M63730","0.74%","12.0%"],
    ["HSBC MSCI China ETF","HMCD","IE00B44T3H88","0.30%","-22.1%"],
    ["iShares China Large Cap ETF USD Dist","FXCz","IE00B02KXK85","0.74%","-18.5%"]
  ]},
  {name:"Tecnologia", products:[
    ["iShares Automation & Robotics ETF USD Dist","RBOD","IE00BYWZ0333","0.40%","15.3%"],
    ["Xtrackers MSCI World IT ETF 1C","XDWT","IE00BM67HT60","0.25%","6.5%"],
    ["L&G Cyber Security ETF","USPY","IE00BYPLS672","0.69%","84.2%"],
    ["Amundi MSCI World Info Tech ETF USD Acc","TNOW","LU0533033741","0.32%","6.2%"],
    ["Xtrackers MSCI USA Info Tech ETF 1D","XUTC","IE00BGQYRS42","0.12%","6.2%"],
    ["iShares Digital Security ETF USD Acc","LOCK","IE00BG0J4C88","0.40%","39.7%"],
    ["L&G ROBO Global Robotics and Automation ETF","ROBO","IE00BMW3QX54","0.95%","0.1%"],
    ["State Street SPDR S&P US Technology Select Sector ETF","SXLK","IE00BWBXM948","0.15%","5.6%"],
    ["iShares Digitalisation ETF USD Acc","DGTL","IE00BYZK4883","0.40%","10.3%"]
  ]},
  {name:"Financeiro", products:[
    ["iShares S&P 500 Financials Sect ETF $ Acc","IUFS","IE00B4JNQZ49","0.15%","4.1%"],
    ["Xtrackers MSCI USA Financials ETF 1D","XUFN","IE00BCHWNT26","0.12%","3.0%"],
    ["Xtrackers MSCI USA Financials ETF 1C","XUFI/X","IE000X5MRP46","0.12%","3.0%"],
    ["Amundi MSCI World Financials ETF USD Acc","FINW","LU0533033071","0.30%","6.2%"],
    ["Xtrackers MSCI World Financials ETF 1C","XDWF","IE00BM67HL84","0.25%","6.2%"]
  ]},
  {name:"Saúde e Biotecnologia", products:[
    ["Xtrackers MSCI World Health Care ETF 1C","XDWH","IE00BM67HK77","0.25%","16.6%"],
    ["iShares S&P 500 Health Care Sect ETF $ Acc","IUHC","IE00B43HR379","0.15%","20.9%"],
    ["iShares Healthcare Innov ETF USD Acc","HEAL","IE00BYZK4776","0.56%","28.4%"],
    ["Amundi MSCI World HealthCare ETF USD Acc","HLTW","LU0533033311","0.32%","16.5%"],
    ["Xtrackers MSCI USA Health Care ETF 1D","XUHC","IE00BCHWNW54","0.12%","19.1%"]
  ]},
  {name:"Temáticos", products:[
    ["VanEck Space Innovators ETF A USD Acc","JEDI","IE000YU9K6K2","0.69%","2.0%"],
    ["VanEck Semiconductor ETF","SMH","IE00BMC38736","0.35%","34.5%"],
    ["iShares Automation & Robotics ETF USD Acc","RBOT","IE00BYZK4552","0.40%","15.4%"],
    ["WisdomTree Strategic Metals & Rare Earths Miners ETF USD Acc","RARE","IE000KHX9DX6","0.50%","-21.8%"],
    ["WisdomTree Artificial Intelligence ETF USD Acc","WTAI","IE00BDVPNG13","0.45%","15.6%"],
    ["iShares Global Aerospace & Defence ETF USD Acc","DFND","IE000U9ODG19","0.35%","0.6%"],
    ["iShares Essential Metals Producers ETF $ Acc","METL","IE000ROSD5J6","0.99%","-14.0%"],
    ["First Trust Nasdaq Clean Edge Smart Grid Infrastructure ETF A","GRDU","IE000J80JTL1","0.63%","5.3%"],
    ["Xtrackers AI & Big Data ETF 1C","XAID","IE00BGV5VN51","0.35%","20.1%"],
    ["WisdomTree Europe Defence ETF EUR Acc","EUDF","IE0002Y8CX98","0.40%","0.8%"]
  ]},
  {name:"Commodities", products:[
    ["Amundi Bloomberg Equal Weight Commodity ex-Agriculture ETF","COMO","LU1829218749","0.30%","-10.4%"],
    ["Invesco Bloomberg Commodity ETF","CMOD","IE00BD6FTQ80","0.19%","21.0%"],
    ["iShares Bloomberg Enhanced Roll Yield Commodity Swap ETF","ROLL","IE00BZ1NCS44","0.28%","26.1%"],
    ["iShares Diversified Commodity Swap ETF","ICOM","IE00BDFL4P12","0.19%","-"],
    ["UBS Bloomberg Commodity CMCI SF ETF USD Acc","BCFU","IE00BYYLVH00","0.34%","16.3%"],
    ["UBS CMCI Composite SF ETF USD Acc","CCUSAS","IE00B53H0131","0.34%","22.2%"]
  ]}
];

const europaEurHEtfs = {
  "Caixa e Curto Prazo":[["iShares $ Treasury Bond 1-3yr UCITS ETF EUR Hedged","IBTE","IE00BDFK1573","-","-"]],
  "Títulos do Tesouro EUA e Governo":[["Vanguard USD Treasury Bond UCITS ETF EUR Hedged","VDTE","IE00BMX0B631","-","-"]],
  "Títulos Globais":[["iShares Core Global Aggregate Bond UCITS ETF EUR Hedged","AGGH","IE00BDBRDM35","-","-"]],
  "Títulos Protegidos da Inflação":[["iShares $ TIPS 0-5 UCITS ETF EUR Hedged","CBUL","IE000WIQIPT2","-","-"]],
  "Corporativo Grau de Investimento":[
    ["iShares $ Short Duration Corp Bond UCITS ETF EUR Hedged","CEBU","IE000AWT6D61","-","-"],
    ["iShares $ Corp Bond UCITS ETF EUR Hedged","LQEE","IE00BF3N6Y61","-","-"]
  ],
  "High Yield":[["iShares $ High Yield Corp Bond UCITS ETF EUR Hedged","IHYE","IE00BF3N7102","-","-"]],
  "Títulos de Mercados Emergentes":[["iShares J.P. Morgan $ EM Bond UCITS ETF EUR Hedged","3SUD","IE00BJ5JPH63","-","-"]],
  "EUA Large-Cap Blend (S&P 500)":[["iShares S&P 500 EUR Hedged ETF Acc","IUSE","IE00B3ZW0K18","-","-"]],
  "EUA Crescimento":[["iShares NASDAQ 100 UCITS ETF EUR Hedged","NQSE","IE00BYVQ9F29","-","-"]],
  "Ações Globais (MSCI World, FTSE All-World)":[["UBS MSCI ACWI SF ETF hEUR Acc","ACWIE","IE00BYM11K57","-","-"]],
  "Europa e Desenvolvidos ex-EUA":[["iShares Core MSCI Europe UCITS ETF EUR Hedged","CEBZ","IE000MAO75G5","-","-"]],
  "Japão":[["iShares Core MSCI Japan IMI UCITS ETF EUR Hedged","SJPE","IE00BKT6FV49","-","-"]]
};

function withEurHEtfs(groups) {
  return groups.map((group)=>({...group,products:[...group.products,...(europaEurHEtfs[group.name] || [])]}));
}

function renderEtfCard(group, product) {
  const performance = Number.parseFloat(product[4].replace(",", "."));
  const performanceClass = Number.isNaN(performance) || performance === 0
    ? "is-neutral"
    : performance > 0 ? "is-positive" : "is-negative";

  return `
    <article class="card">
      <div class="card__head">
        <span class="card__eyebrow">Categoria · ${group.name}</span>
        <span class="badge badge--ticker">Ticker · ${product[1]}</span>
        <h4 class="card__title card__title--sm">${product[0]}</h4>
      </div>
      <div class="metric">
        <span class="metric__value ${performanceClass}">${formatDecimalComma(product[4])}</span>
        <span class="metric__label">Ano atual</span>
      </div>
      <dl class="stats stats--2">
        <div class="stat"><dt class="stat__label">Taxa anual</dt><dd class="stat__value">${formatDecimalComma(product[3])}</dd></div>
        <div class="stat"><dt class="stat__label">ISIN</dt><dd class="stat__value">${product[2]}</dd></div>
      </dl>
    </article>`;
}

const etfPanel = document.getElementById("panel-etfs");

if (etfPanel) {
  etfPanel.innerHTML = `
    <nav class="shop__list" role="tablist" aria-label="Classes de ETFs UCITS">
      ${etfGroups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-etf-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
    </nav>
    <div class="shop__content" data-category-content></div>`;

  const content = etfPanel.querySelector("[data-category-content]");
  const classTabs = Array.from(etfPanel.querySelectorAll("[data-etf-class]"));

  function renderEtfGroup(index) {
    const group = etfGroups[index];
    content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">As taxas são indicativas. Confira na plataforma as taxas atualizadas.</div><div class="grid grid--cards">${
      group.products.map((product)=>renderEtfCard(group, product)).join("")
    }</div>`;
  }

  classTabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      renderEtfGroup(Number(tab.dataset.etfClass));
    });
  });

  renderEtfGroup(0);
}

function renderPlatformEtfs(panelId, groups, panelNotice) {
  const panel = document.getElementById(panelId);
  if (!panel) return;

  panel.innerHTML = `
    <nav class="shop__list" role="tablist" aria-label="Classes de ETFs UCITS">
      ${groups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-platform-etf-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
    </nav>
    <div class="shop__content" data-category-content></div>`;

  const content = panel.querySelector("[data-category-content]");
  const classTabs = Array.from(panel.querySelectorAll("[data-platform-etf-class]"));

  function render(index) {
    const group = groups[index];
    content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">${panelNotice}</div><div class="grid grid--cards">${
      group.products.map((product)=>renderEtfCard(group, product)).join("")
    }</div>`;
  }

  classTabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      render(Number(tab.dataset.platformEtfClass));
    });
  });

  render(0);
}

function mergeUsEtfsWithReference() {
  return etfGroups.map((group)=>({...group,products:[...group.products]}));
}

function reorderPlatformEtfGroups(groups, order, rotation) {
  const groupsByName = new Map(groups.map((group)=>[group.name,group]));

  return order.map((name,index)=>{
    const group = groupsByName.get(name);
    if (!group) throw new Error(`Categoria UCITS ausente: ${name}`);

    const shift = group.products.length > 1 ? (index + rotation) % group.products.length : 0;
    return {
      name:group.name,
      products:[...group.products.slice(shift),...group.products.slice(0,shift)]
    };
  });
}

const usEtfGroupOrder = [
  "EUA Large-Cap Blend (S&P 500)",
  "EUA Crescimento",
  "Ações Globais (MSCI World, FTSE All-World)",
  "Títulos do Tesouro EUA e Governo",
  "Caixa e Curto Prazo",
  "EUA Valor",
  "Corporativo Grau de Investimento",
  "Japão",
  "Títulos Globais",
  "Mercados Emergentes",
  "High Yield",
  "Ásia, China e Índia",
  "EUA Small e Mid Cap",
  "Títulos Protegidos da Inflação",
  "Europa e Desenvolvidos ex-EUA",
  "Títulos de Mercados Emergentes",
  "Tecnologia",
  "Financeiro",
  "Saúde e Biotecnologia",
  "Temáticos",
  "Commodities"
];

const europaEtfGroupOrder = [
  "Ações Globais (MSCI World, FTSE All-World)",
  "Títulos Globais",
  "Europa e Desenvolvidos ex-EUA",
  "Caixa e Curto Prazo",
  "Mercados Emergentes",
  "Títulos do Tesouro EUA e Governo",
  "Japão",
  "Tecnologia",
  "Corporativo Grau de Investimento",
  "EUA Large-Cap Blend (S&P 500)",
  "High Yield",
  "Ásia, China e Índia",
  "EUA Crescimento",
  "Títulos Protegidos da Inflação",
  "EUA Valor",
  "Títulos de Mercados Emergentes",
  "Financeiro",
  "Saúde e Biotecnologia",
  "EUA Small e Mid Cap",
  "Temáticos",
  "Commodities"
];

const usEtfGroups = reorderPlatformEtfGroups(mergeUsEtfsWithReference(), usEtfGroupOrder, 1);
const europaEtfGroups = reorderPlatformEtfGroups(withEurHEtfs(etfGroups), europaEtfGroupOrder, 2);

renderPlatformEtfs("us-panel-etfs", usEtfGroups, "Confira na plataforma as taxas atualizadas.");
renderPlatformEtfs("europa-panel-etfs", europaEtfGroups, "Confira na plataforma as taxas atualizadas.");

const contasFixedIncomeGroups = [
  {name:"Títulos Soberanos", products:[
    ["United States of America","Governo (Soberano)","T","4.625%","31/10/2028","4.38%","1.78","Aa1 / - / AA+u","","76.667 MM","EUA","US91282CRU70"],
    ["United States of America","Governo (Soberano)","T","4.125%","30/11/2029","4.45%","2.76","Aa1 / - / AA+u","","74.761 MM","EUA","US91282CMA61"],
    ["United States of America","Governo (Soberano)","T","3.875%","30/04/2030","4.47%","3.12","Aa1 / - / AA+u","","74.794 MM","EUA","US91282CMZ13"],
    ["United States of America","Governo (Soberano)","T","1.380%","15/11/2031","4.51%","4.65","Aa1 / - / AA+u","","144.572 MM","EUA","US91282CDJ71"],
    ["United States of America","Governo (Soberano)","T","3.750%","31/10/2032","4.57%","5.17","Aa1 / - / AA+u","","46.526 MM","EUA","US91282CPF22"],
    ["United States of America","Governo (Soberano)","T","4.250%","30/06/2033","4.55%","5.53","Aa1 / - / AA+u","","50.587 MM","EUA","US91282CQW46"],
    ["United States of America","Governo (Soberano)","T","4.375%","15/05/2034","4.61%","6.23","Aa1 / - / AA+u","","131.106 MM","EUA","US91282CKQ32"],
    ["United States of America","Governo (Soberano)","T","4.375%","15/05/2036","4.71%","7.57","Aa1 / - / AA+u","","134.018 MM","EUA","US91282CQQ77"]
  ]},
  {name:"Títulos Corporativos", products:[
    ["Walt Disney Co/The","Media","DIS","2.650%","13/01/2031","91.46","4.98%","3.75","A2 / A / WD","Sr Unsecured","EUA","","1.750 MM","US254687FX90"],
    ["McDonald's Corp","Varejo","MCD","4.400%","12/02/2031","97.86","4.97%","3.70","Baa1 / BBB+ / -","Sr Unsecured","EUA","","2.500 MM","US58013MGB46"],
    ["Coca-Cola Co/The","Bebidas","KO","1.375%","15/03/2031","86.76","4.85%","4.03","A1 / A+ / WD","Sr Unsecured","EUA","","1.300 MM","US191216DE73"],
    ["HCA Healthcare Inc","Serviços de Saúde","HCA","5.450%","01/04/2031","100.27","5.38%","3.75","Baa2 / BBB / -","Sr Unsecured","EUA","","1.750 MM","US404119CT49"],
    ["Berkshire Hathaway Inc","Seguros","BRK","2.875%","15/03/2032","91.08","4.81%","4.75","Aa2 / AA / A+u","Sr Unsecured","EUA","","1.000 MM","US084664DA63"],
    ["Dell Technologies Inc","Computadores","DELL","4.750%","06/10/2032","95.62","5.64%","4.95","Baa2 / BBB+ / BBB+","Sr Unsecured","EUA","","3.250 MM","US24703DBT72"],
    ["Morgan Stanley","Bancos","MS","6.342%","18/10/2033","103.50","5.63%","4.81","A1 / A- / A+","Sr Unsecured","EUA","","1.250 MM","US61747YEY77"],
    ["Meta Platforms Inc","Internet","META","6.250%","15/11/2033","102.49","5.80%","5.44","Aa3 / AA- / -","Sr Unsecured","EUA","","3.000 MM","US30303MAN20"],
    ["Eli Lilly & Co","Farmacêutica","LLY","4.650%","20/05/2033","97.44","5.12%","5.47","Aa3 / AA- / -","Sr Unsecured","EUA","","1.250 MM","US532457DM76"],
    ["Alphabet Inc","Internet","GOOGL","5.200%","15/08/2033","99.38","5.31%","5.47","Aa2 / AA+ / -","Sr Unsecured","EUA","","2.500 MM","US02079KCR68"],
    ["Goldman Sachs Group","Bancos","GS","5.094%","20/04/2034","96.56","5.75%","5.30","A2 / BBB+ / A","Sr Unsecured","EUA","","3.000 MM","US38141GF251"],
    ["T-Mobile US Inc","Telecomunicações","TMUS","5.300%","15/05/2035","96.73","5.80%","6.65","Baa1 / BBB+ / BBB+","Sr Unsecured","EUA","","1.000 MM","US87264ADT97"],
    ["Amazon.com Inc","Internet","AMZN","4.875%","13/03/2036","94.34","5.67%","7.19","A1 / AA / AA-","Sr Unsecured","EUA","","1.748 MM","US023135DF00"],
    ["NVIDIA Corp","Semicondutores","NVDA","4.950%","15/06/2036","92.82","5.95%","7.20","Aa1 / AA / -","Sr Unsecured","EUA","","4.000 MM","US67066GAT13"]
  ]},
  {name:"Títulos Corporativos Emergentes", products:[
    ["Banco Bradesco SA","Bancos","BRADES","5.375%","20/01/2031","97.24","6.14%","3.54","Ba1 / BB / -","Sr Unsecured","KY","","700 MM","US05947LBD91"],
    ["Banco do Brasil SA","Bancos","BANBRA","5.625%","23/10/2031","95.76","6.66%","4.14","Ba1 / - / BB","Sr Unsecured","KY","","650 MM","USP3772WAL65"],
    ["Suzano SA","Papel e Celulose","SUZANO","3.125%","15/01/2032","87.83","5.93%","4.52","- / BBB- / BBB-","Sr Unsecured","BR","","500 MM","US86964WAK80"],
    ["Vale SA","Mineração","VALEBZ","6.125%","12/06/2033","101.39","5.86%","4.99","Baa2 / BBB / BBB+","Sr Unsecured","BR","","1.000 MM","US91911TAR41"],
    ["Petroleo Brasileiro SA","Petróleo e Gás","PETBRA","6.500%","03/07/2033","100.06","6.49%","5.12","Ba1 / BB / BB","Sr Unsecured","NL","","1.000 MM","US71647NBK46"],
    ["Embraer SA","Aeronaves / Defesa","EMBRBZ","5.980%","11/02/2035","101.12","5.80%","6.12","- / BBB / BBB","Sr Unsecured","NL","","1.500 MM","US29082HAE27"]
  ]}
];

const usSovereignGroup = {name:"Títulos Soberanos", products:[
    ["United States of America","Governo (Soberano)","T","4.625%","31/10/2028","4.38%","1.78","Aa1 / - / AA+u","","76.667 MM","EUA","US91282CRU70"],
    ["United States of America","Governo (Soberano)","T","4.125%","30/11/2029","4.45%","2.76","Aa1 / - / AA+u","","74.761 MM","EUA","US91282CMA61"],
    ["United States of America","Governo (Soberano)","T","3.875%","30/04/2030","4.47%","3.12","Aa1 / - / AA+u","","74.794 MM","EUA","US91282CMZ13"],
    ["United States of America","Governo (Soberano)","T","1.380%","15/11/2031","4.51%","4.65","Aa1 / - / AA+u","","144.572 MM","EUA","US91282CDJ71"],
    ["United States of America","Governo (Soberano)","T","3.750%","31/10/2032","4.57%","5.17","Aa1 / - / AA+u","","46.526 MM","EUA","US91282CPF22"],
    ["United States of America","Governo (Soberano)","T","4.250%","30/06/2033","4.55%","5.53","Aa1 / - / AA+u","","50.587 MM","EUA","US91282CQW46"],
    ["United States of America","Governo (Soberano)","T","4.375%","15/05/2034","4.61%","6.23","Aa1 / - / AA+u","","131.106 MM","EUA","US91282CKQ32"],
    ["United States of America","Governo (Soberano)","T","4.375%","15/05/2036","4.71%","7.57","Aa1 / - / AA+u","","134.018 MM","EUA","US91282CQQ77"]
  ]};

const usFixedIncomeGroups = [
  usSovereignGroup,
  {name:"Títulos Corporativos", products:[
    ["Crowdstrike Holdings Inc","Segurança de Dados","CRWD","3.000%","15/02/2029","94.43","5.74%","2.05","Baa2 / BBB- / -","Sr Unsecured","EUA","2.000","750 MM","US22788CAA36"],
    ["HCA Healthcare Inc","Serviços de Saúde","HCA","5.450%","01/04/2031","99.32","5.63%","3.76","Baa2 / BBB / -","Sr Unsecured","EUA","2.000","1.750 MM","US404119CT49"],
    ["Dell Technologies Inc","Computadores","DELL","4.750%","06/10/2032","94.50","5.88%","4.95","Baa2 / BBB+ / BBB+","Sr Unsecured","EUA","2.000","1.250 MM","US24703DBT72"],
    ["Anglo American PLC","Mineração","AALLN","5.500%","02/05/2033","98.05","5.87%","5.28","Baa2 / BBB / BBB+","Sr Unsecured","GB","200.000","900 MM","USG0446NAY07"],
    ["Glencore International AG","Mineração","GLENLN","6.500%","06/10/2033","102.57","6.02%","5.26","A3 / BBB+ / -","Sr Unsecured","EUA","2.000","1.000 MM","USU37818BL19"],
    ["Morgan Stanley","Bancos","MS","6.342%","18/10/2033","102.56","5.82%","4.82","A1 / A- / A+","Sr Unsecured","EUA","1.000","3.000 MM","US61747YEY77"],
    ["Meta Platforms Inc","Internet","META","6.250%","15/11/2033","101.13","6.04%","5.43","Aa3 / AA- / -","Sr Unsecured","EUA","2.000","3.250 MM","US30303MAN20"],
    ["United Rentals Inc","Serviços Comerciais","URI","5.375%","15/11/2033","95.61","6.16%","5.66","Baa3 / BBB- / -","Sr Unsecured","EUA","2.000","1.500 MM","USU91139AL68"],
    ["Hasbro Inc","Brinquedos / Jogos / Hobbies","HAS","6.050%","14/05/2034","100.62","5.94%","5.74","Baa2 / BBB / WD","Sr Unsecured","EUA","2.000","500 MM","US418056BA46"],
    ["UBS Group AG","Bancos","UBS","6.301%","22/09/2034","101.90","5.96%","5.41","A2 / A- / A+","Sr Unsecured","CH","200.000","1.750 MM","USH42097EQ69"],
    ["Vulcan Materials Co","Materiais de Construção","VMC","5.350%","01/12/2034","97.36","5.77%","6.38","Baa2 / BBB+ / BBB+","Sr Unsecured","EUA","2.000","750 MM","US929160BC27"],
    ["Expedia Group Inc","Internet","EXPE","5.400%","15/02/2035","94.27","6.31%","6.35","Baa2 / BBB / BBB","Sr Unsecured","EUA","2.000","1.000 MM","US30212PBL85"],
    ["T-Mobile US Inc","Telecomunicações","TMUS","5.300%","15/05/2035","95.44","6.00%","6.64","Baa1 / BBB+ / BBB+","Sr Unsecured","EUA","2.000","1.000 MM","US87264ADT97"],
    ["International Business Machines","Serviços de TI","IBM","4.950%","03/02/2036","93.01","5.95%","7.05","A3 / A- / A-","Sr Unsecured","EUA","100.000","1.000 MM","US459200LT67"]
  ]},
  {name:"Títulos Corporativos Emergentes", products:[
    ["PRIO SA/Brazil","Petróleo e Gás","PRIOBZ","6.750%","15/10/2030","97.03","7.65%","3.29","Ba2 / - / BB+","Sr Unsecured","LU","200.000","700 MM","USL7S62BAA03"],
    ["LD Celulose SA","Papel e Celulose","LNZAV","7.950%","26/01/2032","102.47","7.24%","3.39","Ba3 / - / BB","Secured / 1st lien","AT","200.000","650 MM","USA4S42PAA32"],
    ["FS Industria De Biocomb","Fontes Alternativas de Energia","FSBIOE","8.625%","25/06/2033","92.54","10.21%","4.63","B1 / - / B+","Sr Unsecured","LU","200.000","484 MM","USL40756AG06"],
    ["Minerva SA/Brazil","Alimentos","BEEFBZ","8.875%","13/09/2033","86.45","11.84%","4.70","- / BB / BB","Sr Unsecured","LU","200.000","1.000 MM","USL6401PAM51"],
    ["Grupo Nutresa SA","Alimentos","NUTRES","9.000%","12/05/2035","103.60","8.38%","5.72","Baa3 / - / BB+","Sr Unsecured","CO","200.000","1.500 MM","USP4R21KAB22"],
    ["BBVA Mexico SA","Bancos","BBVASM","8.125%","08/01/2039","101.33","7.88%","5.15","Baa3 / - / BB","Subordinated","US","200.000","900 MM","USP1S81BAB48"]
  ]}
];

const europaFixedIncomeGroups = [
  {name:"Títulos Corporativos", products:[
    ["Morgan Stanley","Bancos","MS","4.656%","02/03/2029","101.02","3.83%","1.21","A1 / A- / A+","Sr Unsecured","US","100.000","2.000 MM","XS2595028536"],
    ["RTX Corp","Aeroespacial / Defesa","RTX","2.150%","18/05/2030","94.52","3.84%","3.25","Baa1 / BBB+ / -","Sr Unsecured","US","100.000","500 MM","XS1822302193"],
    ["Netflix Inc","Internet","NFLX","3.625%","15/06/2030","99.40","3.84%","3.29","A2 / A / -","Sr Unsecured","US","100.000","1.100 MM","XS2072829794"],
    ["International Business Machines","Computadores","IBM","3.625%","06/02/2031","98.54","4.00%","3.74","A3 / A- / A-","Sr Unsecured","US","100.000","1.250 MM","XS2583742239"],
    ["Carlsberg Breweries","Bebidas","CARLB","3.250%","28/02/2032","96.41","4.01%","4.64","Baa1 / - / BBB+","Sr Unsecured","DK","100.000","1.000 MM","XS3002420498"],
    ["EssilorLuxottica SA","Produtos de Saúde","EFFP","3.000%","05/03/2032","96.25","3.79%","4.70","A1 / A+ / -","Sr Unsecured","FR","100.000","750 MM","FR001400RX89"],
    ["Anglo American PLC","Mineração","AALLN","4.125%","15/03/2032","99.72","4.18%","4.58","Baa2 / BBB / BBB+","Sr Unsecured","GB","100.000","750 MM","XS2779901482"],
    ["British American Tobacco PLC","Agricultura","BATSLN","4.125%","12/04/2032","99.53","4.22%","4.65","Baa1 / BBB+ / A-","Sr Unsecured","GB","100.000","900 MM","XS2801975991"],
    ["Crédit Agricole SA","Bancos","ACAFP","3.250%","25/08/2032","95.41","4.30%","4.28","A3 / A- / A+","Sr Non Preferred","FR","100.000","1.250 MM","FR0014012AJ0"],
    ["Glencore International AG","Mineração","GLENLN","3.668%","06/10/2032","96.43","4.37%","5.15","A3 / BBB+ / -","Sr Unsecured","IE","100.000","500 MM","XS3194155563"],
    ["Carrier Global Corp","Materiais de Construção","CARR","4.500%","29/11/2032","101.79","4.15%","4.82","Baa1 / BBB+ / WD","Sr Unsecured","US","100.000","839 MM","XS2751689048"],
    ["McDonald's Corp","Varejo","MCD","3.500%","21/05/2032","97.34","4.04%","4.83","Baa1 / BBB+ / -","Sr Unsecured","US","100.000","1.250 MM","XS3072348405"],
    ["T-Mobile US Inc","Telecomunicações","TMUS","3.150%","11/02/2032","95.10","4.21%","4.60","Baa1 / BBB+ / BBB+","Sr Unsecured","US","100.000","1.000 MM","XS2997534768"],
    ["Vinci SA","Engenharia e Construção","DGFP","3.375%","17/10/2032","96.83","3.98%","5.24","A3 / A- / A-u","Sr Unsecured","FR","100.000","825 MM","FR001400D8K2"],
    ["Meta Platforms Inc","Internet","META","4.650%","15/02/2033","100.45","4.57%","5.33","Aa3 / AA- / -","Sr Unsecured","US","100.000","1.250 MM","XS3552752480"],
    ["Danone SA","Alimentos","BNFP","3.438%","07/04/2033","96.69","4.03%","5.50","Baa1 / BBB+ / -","Sr Unsecured","FR","100.000","800 MM","FR001400YP56"],
    ["Bayer AG","Farmacêuticos","BAYNGR","4.625%","26/05/2033","102.45","4.17%","5.28","Baa2 / BBB / BBB","Sr Unsecured","DE","1.000","1.500 MM","XS2630111719"],
    ["UBS Group AG","Bancos","UBS","4.125%","09/06/2033","99.76","4.17%","4.81","A2 / A- / A+","Sr Unsecured","CH","200.000","1.250 MM","CH1305916897"],
    ["Iberdrola SA","Energia Elétrica","IBESM","3.500%","16/05/2035","96.18","4.04%","7.07","Baa1 / BBB+ / A-","Sr Unsecured","ES","100.000","750 MM","XS3072230744"],
    ["Coca-Cola Co/The","Bebidas","KO","3.375%","15/08/2037","93.76","4.10%","8.70","A1 / A+ / -","Sr Unsecured","US","100.000","500 MM","XS2874154946"]
  ]}
];

function renderFixedIncomeCard(product, isSovereign, pieceLabel = "Peça", durationLabel = "Duration") {
  const issuer = product[0];
  const sector = product[1];
  const symbol = product[2];
  const coupon = product[3];
  const maturity = product[4];
  const price = isSovereign ? product[8] : product[5];
  const yieldToWorst = isSovereign ? product[5] : product[6];
  const duration = isSovereign ? product[6] : product[7];
  const rating = isSovereign ? product[7] : product[8];
  const isin = isSovereign ? product[11] : product[13];
  const formattedCoupon = formatDecimalComma(coupon);
  const formattedPrice = formatDecimalComma(price);
  const formattedYield = formatDecimalComma(yieldToWorst);
  const formattedDuration = formatDecimalComma(duration);
  const details = isSovereign
    ? `
        <div class="stat"><span class="stat__label">${durationLabel}</span><span class="stat__value">${formattedDuration}</span></div>
        <div class="stat"><span class="stat__label">Rating</span><span class="stat__value">${rating}</span></div>
        <div class="stat"><span class="stat__label">Tipo</span><span class="stat__value">Soberano</span></div>
        <div class="stat"><span class="stat__label">Emissão</span><span class="stat__value">${product[9]}</span></div>
        <div class="stat"><span class="stat__label">País</span><span class="stat__value">${product[10]}</span></div>`
    : `
        <div class="stat"><span class="stat__label">Preço</span><span class="stat__value">${formattedPrice}</span></div>
        <div class="stat"><span class="stat__label">${durationLabel}</span><span class="stat__value">${formattedDuration}</span></div>
        <div class="stat"><span class="stat__label">Rating</span><span class="stat__value">${rating}</span></div>
        <div class="stat"><span class="stat__label">Senioridade</span><span class="stat__value">${product[9]}</span></div>
        <div class="stat"><span class="stat__label">País / Listing</span><span class="stat__value">${product[10]}</span></div>
        ${product[11] ? `<div class="stat"><span class="stat__label">${pieceLabel}</span><span class="stat__value">${product[11]}</span></div>` : ""}
        <div class="stat"><span class="stat__label">Emissão</span><span class="stat__value">${product[12]}</span></div>`;

  return `
    <article class="card">
      <div class="card__head">
        <span class="card__eyebrow">${issuer} · Setor: ${sector}</span>
        <h4 class="card__title">${symbol} · ${formattedCoupon} · ${maturity}</h4>
        <span class="badge">${rating}</span>
      </div>
      <div class="metric">
        <span class="metric__value is-positive">${formattedYield}</span>
        <span class="metric__label">${isSovereign ? "YTW / Retorno indicativo" : "YTW"}</span>
      </div>
      <div class="stats">
        <div class="stat"><span class="stat__label">Cupom</span><span class="stat__value">${formattedCoupon}</span></div>
        <div class="stat"><span class="stat__label">Vencimento</span><span class="stat__value">${maturity}</span></div>
        <div class="stat"><span class="stat__label">Símbolo</span><span class="stat__value">${symbol}</span></div>
        <div class="stat stat--full"><span class="stat__label">ISIN</span><span class="isin">${isin}</span></div>
      </div>
      <details class="details">
        <summary>Ver detalhes</summary>
        <div class="details__body">
          ${details}
        </div>
      </details>
    </article>`;
}

const fixedIncomePanel = document.getElementById("panel-renda-fixa") || document.getElementById("us-panel-renda-fixa");

if (fixedIncomePanel) {
  const fixedIncomeGroups = fixedIncomePanel.id === "us-panel-renda-fixa" ? usFixedIncomeGroups : contasFixedIncomeGroups;
  fixedIncomePanel.innerHTML = `
    <nav class="shop__list" role="tablist" aria-label="Classes de renda fixa internacional">
      ${fixedIncomeGroups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-fixed-income-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
    </nav>
    <div class="shop__content" data-category-content></div>`;

  const content = fixedIncomePanel.querySelector("[data-category-content]");
  const classTabs = Array.from(fixedIncomePanel.querySelectorAll("[data-fixed-income-class]"));

  function renderFixedIncomeGroup(index) {
    const group = fixedIncomeGroups[index];
    content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">As taxas são indicativas. Confira na plataforma as taxas atualizadas.</div><div class="grid grid--cards grid--top">${
      group.products.map((product)=>renderFixedIncomeCard(product, index === 0)).join("")
    }</div>`;
  }

  classTabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      renderFixedIncomeGroup(Number(tab.dataset.fixedIncomeClass));
    });
  });

  renderFixedIncomeGroup(0);
}

const europaFixedIncomePanel = document.getElementById("europa-panel-renda-fixa");

if (europaFixedIncomePanel) {
  europaFixedIncomePanel.innerHTML = `
    <nav class="shop__list" role="tablist" aria-label="Classes de renda fixa internacional">
      ${europaFixedIncomeGroups.map((group,index)=>`<button class="side-sub${index===0?" is-active":""}" type="button" role="tab" data-europa-fixed-income-class="${index}" aria-selected="${index===0}" tabindex="${index===0?0:-1}">${group.name}</button>`).join("")}
    </nav>
    <div class="shop__content" data-category-content></div>`;

  const content = europaFixedIncomePanel.querySelector("[data-category-content]");
  const classTabs = Array.from(europaFixedIncomePanel.querySelectorAll("[data-europa-fixed-income-class]"));

  function renderEuropaFixedIncomeGroup(index) {
    const group = europaFixedIncomeGroups[index];
    content.innerHTML = `<h2 class="shop__title">${group.name}</h2><div class="info-note" role="note">Preços indicativos. Confira as taxas atualizadas junto aos bankers do BTG Europa.</div><div class="grid grid--cards grid--top">${
      group.products.map((product)=>renderFixedIncomeCard(product, false, "Peça mínima", "Duration modificada")).join("")
    }</div>`;
  }

  classTabs.forEach((tab)=>{
    tab.addEventListener("click",()=>{
      selectTab(classTabs, tab);
      renderEuropaFixedIncomeGroup(Number(tab.dataset.europaFixedIncomeClass));
    });
  });

  renderEuropaFixedIncomeGroup(0);
}

document.querySelectorAll(".shop").forEach((shop)=>{
  const subcategoryAside = shop.querySelector(".shop__subs");
  const subcategoryContent = shop.querySelector(".shop__subs-content");
  const productTabs = Array.from(shop.querySelectorAll(".shop__products [role='tab']"));

  if (!subcategoryAside || !subcategoryContent) return;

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

  function updateShopCategories() {
    const activeTab = productTabs.find((tab)=>tab.getAttribute("aria-selected")==="true");
    const activePanelId = activeTab?.getAttribute("aria-controls");
    const menuGroups = Array.from(subcategoryContent.children);
    const hasCategories = menuGroups.some((group)=>group.dataset.productPanel===activePanelId);

    menuGroups.forEach((group)=>{
      group.hidden = group.dataset.productPanel!==activePanelId;
    });
    subcategoryAside.hidden = !hasCategories;
    shop.classList.toggle("shop--with-subs", hasCategories);
  }

  productTabs.forEach((tab)=>tab.addEventListener("click",updateShopCategories));
  updateShopCategories();
});
