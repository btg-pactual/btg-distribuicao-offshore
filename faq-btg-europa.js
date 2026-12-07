const faqTopics = [
  {title:"Abertura de conta BTG Europe", sections:[{title:"", questions:[
    {question:"Qual o valor mínimo para abertura de conta?", answer:"O valor mínimo indicado para investir é de USD 250 mil ou EUR 250 mil."},
    {question:"Quais tipos de clientes podem abrir uma conta BTG Europe?", answer:"Pessoas físicas (contas individuais ou conjuntas) e pessoas jurídicas."},
    {question:"Por qual plataforma o cliente acessa a conta BTG Europe?", answer:"Pelo aplicativo BTG Pactual Europe, uma plataforma adicional do banco."},
    {question:"Onde os ativos da conta BTG Europe ficam custodiados?", answer:"Os ativos ficam custodiados em Luxemburgo."},
    {question:"A conta BTG Europe é multimoeda?", answer:"Sim. A conta permite operar em diferentes moedas, incluindo USD, CAD, EUR, GBP, CHF e JPY, entre outras."}
  ]}]},
  {title:"Crédito | BTG Europe", sections:[{title:"", questions:[
    {question:"Quais modalidades de crédito estão disponíveis no BTG Europe?", answer:"A plataforma oferece três modalidades: Cross Sell, Lombard Loan (Leverage) e Cross Border Loan. As taxas de crédito são indicativas. Consulte o banker da estrutura para análise de cada caso."},
    {question:"O que é a modalidade de crédito Cross Sell?", answer:"É uma modalidade de empréstimo contratada em conjunto com os serviços de gestão ou advisory do banco, podendo oferecer condições de taxas mais competitivas."},
    {question:"O que é Lombard Loan (Leverage)?", answer:"É uma modalidade tradicional de empréstimo que utiliza ativos líquidos custodiados no BTG Pactual Europe como garantia."},
    {question:"O que é Cross Border Loan?", answer:"É uma modalidade de empréstimo que permite utilizar ativos líquidos custodiados no BTG Pactual Brasil, Cayman ou Chile como garantia."},
    {question:"É possível utilizar investimentos mantidos no Brasil como garantia para crédito no BTG Europe?", answer:"Sim. Por meio do Cross Border Loan, é possível utilizar ativos líquidos custodiados no BTG Pactual Brasil como garantia."},
    {question:"Qual a diferença entre Lombard Loan e Cross Border Loan?", answer:"No Lombard Loan, as garantias são ativos líquidos custodiados no BTG Pactual Europe. Já no Cross Border Loan, as garantias podem estar custodiadas no BTG Pactual Brasil, Cayman ou Chile."},
    {question:"A partir de qual valor posso ter cartão de crédito?", answer:"O cartão de crédito está disponível a partir de 1 milhão de euros ou dólares. Sujeito a análise."}
  ]}]},
  {title:"Investimentos | BTG Europe", sections:[
    {title:"Gestão Advisory", questions:[
      {question:"Quais investimentos estão disponíveis na conta BTG Europe?", answer:"A plataforma oferece renda fixa global, renda variável global, fundos de investimento, produtos estruturados, crédito e soluções de gestão discricionária."},
      {question:"Como funciona o atendimento da mesa de trading do BTG Europe?", answer:"A mesa de trading funciona até o fechamento do mercado americano."},
      {question:"Quais produtos de renda fixa estão disponíveis?", answer:"A plataforma oferece acesso a Bonds por meio de sua prateleira de renda fixa global."},
      {question:"É possível investir em ações e ETFs pela conta BTG Europe?", answer:"Sim. A plataforma disponibiliza investimentos em ações, ETFs e AMCs, por meio de sua oferta de renda variável global."},
      {question:"O que são AMCs?", answer:"AMCs (Actively Managed Certificates) são certificados de investimento geridos ativamente. No material apresentado, a solução oferece exposição de 100% à renda variável americana."},
      {question:"A conta BTG Europe oferece acesso a fundos de investimento?", answer:"Sim. A plataforma possui arquitetura aberta para investimentos em Mutual Funds."},
      {question:"É possível investir em Hedge Funds e Fundos Alternativos?", answer:"Essas categorias estão previstas na plataforma, sujeitas à análise."},
      {question:"A plataforma oferece produtos estruturados?", answer:"Sim. O BTG Europe disponibiliza produtos e notas estruturadas."},
      {question:"É possível operar derivativos pela conta BTG Europe?", answer:"O material apresenta derivativos como uma oferta prevista para o terceiro trimestre de 2025. A disponibilidade atual deve ser confirmada."}
    ]},
    {title:"Gestão Discricionária", questions:[
      {question:"A conta BTG Europe oferece gestão discricionária?", answer:"Sim. A plataforma disponibiliza soluções de investimento sob gestão discricionária, incluindo depósitos estruturados e fundos BTG Pactual SICAV."},
      {question:"Quais depósitos estruturados estão disponíveis?", answer:"Certificados de Depósito (CD) e Depósitos a Prazo (TD), de emissão própria do BTG Pactual, disponíveis em USD e EUR."},
      {question:"O que é o BTG Pactual SICAV Global Fixed Income?", answer:"É um fundo com alocação 100% em renda fixa, disponível em USD e EUR."},
      {question:"O que é o BTG Pactual SICAV Balanced?", answer:"É um fundo balanceado, com alocação de 60% em renda fixa e 40% em renda variável, disponível em USD e EUR."},
      {question:"O que é o BTG Pactual SICAV Yield Fund?", answer:"É um fundo de renda fixa de curto prazo, denominado em USD."}
    ]}
  ]}
];

const topicList = document.getElementById("faq-topic-list");
const faqContent = document.getElementById("faq-content");

faqTopics.forEach((topic, topicIndex) => {
  const topicId = `faq-topic-${topicIndex + 1}`;
  const topicButton = document.createElement("button");
  topicButton.className = "faq-theme";
  topicButton.type = "button";
  topicButton.dataset.topicIndex = String(topicIndex);
  topicButton.setAttribute("aria-controls", topicId);
  topicButton.setAttribute("aria-pressed", topicIndex === 0 ? "true" : "false");
  topicButton.setAttribute("aria-current", topicIndex === 0 ? "true" : "false");
  topicButton.textContent = topic.title;
  topicList.append(topicButton);

  const category = document.createElement("section");
  category.className = "faq-category";
  category.id = topicId;
  category.hidden = topicIndex !== 0;
  const categoryTitle = document.createElement("h2");
  categoryTitle.textContent = topic.title;
  category.append(categoryTitle);

  topic.sections.forEach((section, sectionIndex) => {
    if (section.title) {
      const sectionTitle = document.createElement("h3");
      sectionTitle.className = "faq-group";
      sectionTitle.textContent = section.title;
      category.append(sectionTitle);
    }
    const questionList = document.createElement("div");
    questionList.className = "faq-list";
    section.questions.forEach((entry, questionIndex) => {
      const question = document.createElement("details");
      question.className = "faq-item";
      const summary = document.createElement("summary");
      const number = document.createElement("span");
      number.className = "faq-item__num";
      number.textContent = String(questionIndex + 1).padStart(2, "0");
      const questionText = document.createElement("span");
      questionText.className = "faq-item__q";
      questionText.textContent = entry.question;
      const chevron = document.createElement("span");
      chevron.className = "faq-item__chev";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "⌄";
      summary.append(number, questionText, chevron);
      const answer = document.createElement("div");
      answer.className = "faq-item__a";
      const answerText = document.createElement("p");
      answerText.textContent = entry.answer;
      answer.append(answerText);
      question.append(summary, answer);
      questionList.append(question);
    });
    category.append(questionList);
  });
  faqContent.append(category);
});

const topicButtons = Array.from(topicList.querySelectorAll(".faq-theme"));
function activateTopic(topicIndex) {
  topicButtons.forEach((button, index) => {
    const active = index === topicIndex;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-current", String(active));
  });
  Array.from(faqContent.querySelectorAll(".faq-category")).forEach((category, index) => {
    category.hidden = index !== topicIndex;
  });
}
topicButtons.forEach((button) => button.addEventListener("click", () => activateTopic(Number(button.dataset.topicIndex))));
