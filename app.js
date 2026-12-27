const WHATSAPP = "5521972927109";

const SYMPTOMS = [
  { id:"tela", ico:"📱", title:"Tela quebrada ou sem imagem", sub:"Trincou, apagou ou não responde ao toque", price:180, service:"Troca de tela",
    cause:"Na maioria dos casos, o problema está no conjunto da tela (display e/ou touch). Se o aparelho vibra, toca ou recebe ligação com a tela apagada, isso reforça a suspeita.",
    tip:"Evite pressionar a tela trincada e proteja os dedos de vidro solto. Se houver manchas pretas crescendo, não demore para avaliar.",
    questions:[
      { q:"Como a tela está?", options:["Trincada, mas ainda funciona","Apagada, sem imagem nenhuma","Com manchas, linhas ou cores estranhas","Funciona, mas o toque falhou"] },
      { q:"O aparelho dá algum sinal de vida?", options:["Sim: vibra, toca ou acende luz","Não percebi nenhum sinal","Não sei dizer"] }
    ]},
  { id:"bateria", ico:"🔋", title:"Bateria descarregando rápido", sub:"Não dura o dia, desliga sozinho ou estufou", price:120, service:"Troca de bateria",
    cause:"Desgaste natural da bateria é a causa mais comum. Se a tampa está levantando ou a tela descolando, a bateria pode estar estufada e precisa de troca com urgência.",
    tip:"Se a bateria estiver estufada, pare de usar e de carregar o aparelho e procure atendimento. Não tente furar ou apertar a bateria.",
    questions:[
      { q:"O que acontece com a bateria?", options:["Descarrega muito rápido","Desliga sozinho mesmo com carga","Está estufada / tampa levantando","Esquenta muito ao usar ou carregar"] },
      { q:"Há quanto tempo o aparelho está assim?", options:["Começou de repente","Foi piorando aos poucos","Sempre foi assim"] }
    ]},
  { id:"carga", ico:"🔌", title:"Não carrega", sub:"Só carrega em uma posição ou nem reconhece o cabo", price:90, service:"Conector de carga",
    cause:"As causas mais comuns são sujeira no conector, conector de carga danificado ou cabo/fonte com defeito. Testar com outro cabo e outra fonte ajuda a separar o problema.",
    tip:"Não force o cabo nem tente limpar o conector com objetos de metal. Isso pode fechar curto e aumentar o reparo.",
    questions:[
      { q:"Como ele se comporta ao carregar?", options:["Não reconhece o cabo","Só carrega se segurar o cabo","Carrega, mas muito devagar","Mostra carregando e não sobe a carga"] },
      { q:"Você já testou outro cabo e outra fonte?", options:["Sim, e continua igual","Não testei ainda"] }
    ]},
  { id:"naoliga", ico:"⚫", title:"Não liga", sub:"Apagou e não voltou mais", price:149, service:"Aparelho não liga / não carrega",
    cause:"Pode ser bateria totalmente descarregada, falha de carga, tela apagada com o aparelho ligado ou outro defeito interno. Só a avaliação técnica confirma a causa.",
    tip:"Deixe carregando por pelo menos 30 minutos em uma fonte confiável antes de concluir que ele morreu. Não tente abrir o aparelho em casa.",
    questions:[
      { q:"Antes de apagar, aconteceu alguma coisa?", options:["Caiu no chão","Molhou","A bateria acabou e não voltou","Nada, apagou do nada"] },
      { q:"Ao colocar no carregador, aparece algo?", options:["Nada acontece","Vibra ou acende uma luz","Aparece o símbolo de carga e apaga"] }
    ]},
  { id:"molhou", ico:"💧", title:"Caiu na água / molhou", sub:"Piscina, chuva, vaso, pia ou líquido derramado", price:170, service:"Reparo de danos causados pela água",
    cause:"Água dentro do aparelho causa oxidação e curto. Quanto mais rápido for avaliado e limpo internamente, maior a chance de recuperação. Reparos por oxidação não têm garantia de funcionamento futuro.",
    tip:"Desligue o aparelho agora, não coloque para carregar e não tente ligar para testar. Arroz não resolve e faz perder tempo precioso.",
    questions:[
      { q:"O aparelho ainda está ligado?", options:["Desliguei na hora","Continua ligado","Apagou sozinho"] },
      { q:"Quando molhou?", options:["Hoje","Ontem","Faz mais de 2 dias"] }
    ]},
  { id:"sinal", ico:"📶", title:"Sem sinal / não reconhece o chip", sub:"Sem rede, só emergência ou chip não detectado", price:60, service:"Diagnóstico avançado",
    cause:"Pode ser chip com defeito, gaveta/leitor do chip, configuração de rede ou defeito interno. Testar o chip em outro aparelho ajuda muito no diagnóstico.",
    tip:"Reinicie o aparelho e confira se o modo avião está desligado. Se o chip funciona em outro celular, traga o aparelho para avaliação.",
    questions:[
      { q:"O que aparece na tela?", options:["Sem serviço / só emergência","Chip não detectado","Sinal fraco, cai toda hora"] },
      { q:"O chip funciona em outro aparelho?", options:["Sim, funciona","Não funciona em nenhum","Não testei"] }
    ]},
  { id:"camera", ico:"📷", title:"Câmera com problema", sub:"Foto borrada, câmera não abre ou treme", price:139, service:"Câmera",
    cause:"Lente suja ou riscada, módulo de câmera danificado após queda ou falha do aplicativo. Se a imagem treme ou faz barulho, o estabilizador da câmera pode ter sido afetado.",
    tip:"Limpe a lente com pano macio e seco e teste nos dois modos (frontal e traseira) antes de concluir que é defeito.",
    questions:[
      { q:"Qual câmera está com problema?", options:["Traseira","Frontal (selfie)","As duas"] },
      { q:"Como a imagem fica?", options:["Borrada / sem foco","Preta, não abre","Treme ou faz barulho"] }
    ]},
  { id:"som", ico:"🔊", title:"Sem som ou som falhando", sub:"Alto-falante, auricular ou microfone", price:89, service:"Alto-falante / auricular",
    cause:"Sujeira na saída de som, alto-falante ou auricular danificado, ou aparelho preso no modo fone de ouvido. Cada caso tem um reparo diferente.",
    tip:"Confira o volume, o modo silencioso e se não há sujeira visível na saída de som. Não introduza objetos pontiagudos.",
    questions:[
      { q:"Onde o som falhou?", options:["Não sai som nenhum","Não ouço a pessoa na ligação","A pessoa não me ouve","Som chiando ou muito baixo"] },
      { q:"Com fone de ouvido o som funciona?", options:["Sim, com fone funciona","Não funciona nem com fone","Não testei"] }
    ]},
  { id:"travando", ico:"🐌", title:"Travando ou muito lento", sub:"Apps fecham, demora para abrir tudo", price:60, service:"Formatação / otimização",
    cause:"Memória cheia, sistema desatualizado, aplicativos pesados ou falha de software são as causas mais comuns. Em alguns casos, formatar e reconfigurar resolve.",
    tip:"Faça backup das fotos e conversas importantes antes de qualquer formatação. Sem backup, o que apagar não volta.",
    questions:[
      { q:"O que mais acontece?", options:["Trava e precisa reiniciar","Apps fecham sozinhos","Está lento em tudo"] },
      { q:"A memória está quase cheia?", options:["Sim, vive avisando","Não, tem espaço livre","Não sei dizer"] }
    ]},
  { id:"desbloqueio", ico:"🔓", title:"Esqueci a senha / desbloqueio", sub:"Senha da tela ou conta bloqueando o aparelho", price:80, service:"Desbloqueio",
    cause:"O procedimento depende do modelo, da versão do sistema e do tipo de bloqueio. As condições e o valor final são confirmados no WhatsApp antes de qualquer serviço.",
    tip:"Não tente códigos aleatórios muitas vezes: alguns aparelhos aumentam o tempo de espera ou apagam os dados após tentativas seguidas.",
    questions:[
      { q:"Qual é o bloqueio?", options:["Senha / padrão da tela","Conta Google pedindo login","Conta Apple (iCloud)","Não sei identificar"] },
      { q:"O aparelho é seu, com nota ou caixa?", options:["Sim, tenho como comprovar","Não tenho comprovante"] }
    ]},
  { id:"tampa", ico:"🪟", title:"Tampa traseira quebrada", sub:"Vidro de trás trincado ou soltando", price:119, service:"Tampa traseira",
    cause:"A tampa traseira trincada expõe o interior do aparelho a poeira e umidade e pode cortar a mão. A troca devolve a vedação e o acabamento.",
    tip:"Use uma capinha para segurar os pedaços e evitar cortes até a troca. Evite molhar o aparelho com a tampa quebrada.",
    questions:[
      { q:"Como a tampa está?", options:["Trincada, mas no lugar","Com pedaços faltando","Descolando / levantando"] },
      { q:"A câmera ou a carga sem fio foram afetadas?", options:["Não, só a tampa","Sim, algo mais falhou","Não sei dizer"] }
    ]},
  { id:"outro", ico:"🛠️", title:"Outro problema", sub:"Botões, carcaça ou algo que não está na lista", price:60, service:"Diagnóstico avançado",
    cause:"Alguns defeitos só aparecem na bancada, com testes. O diagnóstico inicial é gratuito; se precisar de diagnóstico avançado, ele custa R$ 60 e é abatido do reparo aprovado.",
    tip:"Anote quando o problema começou e o que aconteceu antes (queda, atualização, líquido). Isso acelera muito o diagnóstico.",
    questions:[
      { q:"O problema começou depois de quê?", options:["Queda","Atualização do sistema","Do nada, sem motivo aparente","Outro motivo"] },
      { q:"O aparelho ainda pode ser usado?", options:["Sim, uso com dificuldade","Não, está parado"] }
    ]}
];

const state = { symptom:null, answers:[], step:0 };
const $ = id => document.getElementById(id);
const show = id => { ["home","quiz","modelStep","result"].forEach(s => $(s).classList.toggle("hidden", s !== id)); window.scrollTo({top:0,behavior:"smooth"}); };

function renderHome(){
  $("symptomGrid").innerHTML = SYMPTOMS.map(s =>
    `<button class="card" type="button" data-id="${s.id}"><span class="ico">${s.ico}</span>${s.title}<small>${s.sub}</small></button>`
  ).join("");
  document.querySelectorAll("#symptomGrid .card").forEach(b => b.addEventListener("click", () => startQuiz(b.dataset.id)));
}

function startQuiz(id){
  state.symptom = SYMPTOMS.find(s => s.id === id);
  state.answers = []; state.step = 0;
  renderQuestion(); show("quiz");
}

function renderQuestion(){
  const s = state.symptom, q = s.questions[state.step];
  $("bar").style.width = ((state.step + 1) / (s.questions.length + 1) * 100) + "%";
  $("question").textContent = q.q;
  $("options").innerHTML = q.options.map((o,i) => `<button class="opt" type="button" data-i="${i}">${o}</button>`).join("");
  document.querySelectorAll("#options .opt").forEach(b => b.addEventListener("click", () => {
    state.answers[state.step] = q.options[Number(b.dataset.i)];
    state.step++;
    if (state.step < s.questions.length) renderQuestion(); else show("modelStep");
  }));
}

function urgencyFor(s){
  const a = state.answers.join(" ").toLowerCase();
  if (s.id === "molhou" || a.includes("estufada")) return ["Urgência alta — não demore", "u-alta"];
  if (["naoliga","tela","carga"].includes(s.id)) return ["Urgência média — avalie esta semana", "u-media"];
  return ["Sem urgência — agende quando puder", "u-baixa"];
}

function renderResult(){
  const s = state.symptom, model = $("model").value.trim();
  const [label, cls] = urgencyFor(s);
  $("urgency").textContent = label; $("urgency").className = "urgency " + cls;
  $("resultTitle").textContent = s.service + (model ? ` — ${model}` : "");
  $("resultCause").textContent = s.cause;
  $("resultPrice").innerHTML = `<small>a partir de</small> R$ ${s.price},00`;
  $("resultTip").textContent = s.tip;
  const msg = [
    "Olá! Fiz o diagnóstico no app da Vitrine do Jota.",
    `Problema: ${s.title}`,
    ...state.answers.map((a,i) => `${s.questions[i].q} ${a}`),
    model ? `Modelo: ${model}` : "Modelo: não informado",
    `Serviço indicado: ${s.service} (a partir de R$ ${s.price},00)`,
    "Pode me passar o orçamento e como funciona a busca e entrega em Seropédica?"
  ].join("\n");
  $("whatsBtn").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  state.shareText = `Diagnóstico Vitrine do Jota: ${s.service}, a partir de R$ ${s.price},00. ${s.cause}`;
  show("result");
}

$("backBtn").addEventListener("click", () => {
  if (state.step > 0){ state.step--; renderQuestion(); } else show("home");
});
$("backBtn2").addEventListener("click", () => { state.step = state.symptom.questions.length - 1; renderQuestion(); show("quiz"); });
$("resultBtn").addEventListener("click", renderResult);
$("restartBtn").addEventListener("click", () => { $("model").value = ""; show("home"); });
$("shareBtn").addEventListener("click", async () => {
  if (navigator.share) { try { await navigator.share({ title:"Diagnóstico Vitrine do Jota", text:state.shareText, url:location.href }); } catch(e){} }
  else { await navigator.clipboard.writeText(state.shareText + " " + location.href); $("shareBtn").textContent = "Diagnóstico copiado!"; }
});

/* Instalação (Android + iOS) */
let deferredPrompt = null;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (!isStandalone && !sessionStorage.getItem("installDismissed")) $("installBar").classList.remove("hidden");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; if (!isStandalone) $("installBar").classList.remove("hidden"); });
$("installBtn").addEventListener("click", async () => {
  if (deferredPrompt){ deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $("installBar").classList.add("hidden"); }
  else if (isIOS){ $("iosDialog").showModal(); }
  else { alert("No navegador, abra o menu (⋮) e toque em “Instalar aplicativo” ou “Adicionar à tela inicial”."); }
});
$("installClose").addEventListener("click", () => { sessionStorage.setItem("installDismissed","1"); $("installBar").classList.add("hidden"); });
$("iosClose").addEventListener("click", () => $("iosDialog").close());
window.addEventListener("appinstalled", () => $("installBar").classList.add("hidden"));

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
renderHome();
