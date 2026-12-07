const faqTopics = [
  {title:"Abertura de conta BTG Cayman", sections:[
    {title:"", questions:[
      {question:"Qual o valor mínimo para abertura de conta?", answer:"O valor mínimo indicado para investir é de USD 500 mil."},
      {question:"Quais tipos de clientes podem abrir uma conta BTG Cayman?", answer:"Pessoas físicas (contas individuais ou conjuntas) e pessoas jurídicas."},
      {question:"Por qual plataforma o cliente acessa a conta Cayman?", answer:"Pelo Portal Global, plataforma adicional do BTG Pactual."},
      {question:"Onde os ativos da conta ficam custodiados?", answer:"Os ativos ficam custodiados em Cayman."},
      {question:"A conta BTG Cayman é multimoeda?", answer:"Sim. A conta permite operar em diferentes moedas, incluindo USD, EUR, GBP, CAD, CHF e JPY, entre outras."}
    ]}
  ]},
  {title:"Crédito | BTG Cayman", sections:[
    {title:"", questions:[
      {question:"A conta BTG Cayman oferece operações de crédito?", answer:"Sim. A plataforma oferece crédito colateralizado, utilizando ativos financeiros como garantia."},
      {question:"Em quais moedas é possível contratar crédito?", answer:"Em USD, por meio da conta Cayman, ou em BRL, por meio da conta Brasil."},
      {question:"Quais ativos podem ser utilizados como garantia nas operações de crédito?", answer:"É possível utilizar ativos custodiados tanto na conta Cayman quanto na conta Brasil, conforme as condições da operação."},
      {question:"É possível utilizar investimentos mantidos no Brasil como garantia para operações de crédito?", answer:"Sim. A estrutura permite utilizar ativos da conta Brasil como garantia."}
    ]}
  ]},
  {title:"Investimentos | BTG Cayman", sections:[
    {title:"Gestão não discricionária", questions:[
      {question:"Quais investimentos estão disponíveis na conta BTG Cayman?", answer:"A plataforma oferece ações, ETFs, renda fixa, fundos de investimento, produtos estruturados, derivativos e commodities."},
      {question:"É possível investir em ações e ETFs pela conta Cayman?", answer:"Sim. A plataforma disponibiliza investimentos em ações e ETFs."},
      {question:"Quais produtos de renda fixa estão disponíveis?", answer:"Corporate Bonds e Sovereign Bonds, incluindo títulos de dívida emitidos por outros países em USD."},
      {question:"A conta Cayman oferece acesso a fundos de investimento?", answer:"Sim. A plataforma possui arquitetura aberta, com mais de 3.500 fundos disponíveis."},
      {question:"Quais categorias de fundos estão disponíveis?", answer:"Mutual Funds, Hedge Funds e Fundos Alternativos."},
      {question:"É possível investir em produtos estruturados e derivativos?", answer:"Sim. Ambos estão disponíveis na plataforma Cayman."},
      {question:"A plataforma permite exposição a commodities?", answer:"Sim. É possível acessar ativos financeiros, agrícolas e commodities negociados no mercado futuro."}
    ]},
    {title:"Gestão discricionária", questions:[
      {question:"A conta BTG Cayman oferece gestão discricionária?", answer:"Sim. A plataforma disponibiliza soluções de investimento sob gestão discricionária, incluindo depósitos estruturados e fundos BTG Pactual SICAV."},
      {question:"Quais depósitos estruturados estão disponíveis?", answer:"Certificados de Depósito (CD) e Depósitos a Prazo (TD), de emissão própria do BTG Pactual, disponíveis em USD e EUR."}
    ]}
  ]}
];

const topicList = document.getElementById("faq-topic-list");
const faqContent = document.getElementById("faq-content");

faqTopics.forEach((topic, topicIndex) => {
  const topicId = `faq-topic-${topicIndex + 1}`;
  const button = document.createElement("button");
  button.className = "faq-theme";
  button.type = "button";
  button.dataset.topicIndex = String(topicIndex);
  button.setAttribute("aria-controls", topicId);
  button.setAttribute("aria-pressed", topicIndex === 0 ? "true" : "false");
  button.setAttribute("aria-current", topicIndex === 0 ? "true" : "false");
  button.textContent = topic.title;
  topicList.append(button);

  const category = document.createElement("section");
  category.className = "faq-category";
  category.id = topicId;
  category.hidden = topicIndex !== 0;
  const title = document.createElement("h2");
  title.textContent = topic.title;
  category.append(title);

  topic.sections.forEach((section) => {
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
      const text = document.createElement("span");
      text.className = "faq-item__q";
      text.textContent = entry.question;
      const chevron = document.createElement("span");
      chevron.className = "faq-item__chev";
      chevron.setAttribute("aria-hidden", "true");
      chevron.textContent = "⌄";
      summary.append(number, text, chevron);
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

const buttons = Array.from(topicList.querySelectorAll(".faq-theme"));
buttons.forEach((button) => button.addEventListener("click", () => {
  buttons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
    item.setAttribute("aria-current", String(active));
  });
  Array.from(faqContent.querySelectorAll(".faq-category")).forEach((category, index) => {
    category.hidden = index !== Number(button.dataset.topicIndex);
  });
}));
