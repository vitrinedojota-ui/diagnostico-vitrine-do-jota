const WHATSAPP = "5521972927109";
const APP_URL = "https://vitrinedojota-ui.github.io/diagnostico-vitrine-do-jota/";
const ORIGEM = new URLSearchParams(location.search).get("ref") || "";

const SYMPTOMS = [
  { id:"tela", ico:"📱", title:"Tela quebrada ou sem imagem", sub:"Trincou, apagou ou não responde ao toque", price:199, service:"Troca de tela",
    cause:"Provável defeito no conjunto da tela (imagem e/ou toque).",
    tip:"Não pressione a tela trincada. Mancha preta crescendo = avaliar logo.",
    questions:[
      { q:"Como a tela está?", options:["Trincada, mas ainda funciona","Apagada, sem imagem nenhuma","Com manchas, linhas ou cores estranhas","Funciona, mas o toque falhou"] },
      { q:"O aparelho dá algum sinal de vida?", options:["Sim: vibra, toca ou acende luz","Não percebi nenhum sinal","Não sei dizer"] }
    ]},
  { id:"bateria", ico:"🔋", title:"Bateria descarregando rápido", sub:"Não dura o dia, desliga sozinho ou estufou", price:149, service:"Troca de bateria",
    cause:"Bateria desgastada. Se estiver estufada, é troca urgente.",
    tip:"Bateria estufada: pare de usar e de carregar. Não fure nem aperte.",
    questions:[
      { q:"O que acontece com a bateria?", options:["Descarrega muito rápido","Desliga sozinho mesmo com carga","Está estufada / tampa levantando","Esquenta muito ao usar ou carregar"] },
      { q:"Há quanto tempo o aparelho está assim?", options:["Começou de repente","Foi piorando aos poucos","Sempre foi assim"] }
    ]},
  { id:"carga", ico:"🔌", title:"Não carrega", sub:"Só carrega em uma posição ou nem reconhece o cabo", price:99, service:"Conector de carga",
    cause:"Provável sujeira ou defeito no conector de carga.",
    tip:"Não force o cabo nem limpe com metal: pode fechar curto.",
    questions:[
      { q:"Como ele se comporta ao carregar?", options:["Não reconhece o cabo","Só carrega se segurar o cabo","Carrega, mas muito devagar","Mostra carregando e não sobe a carga"] },
      { q:"Você já testou outro cabo e outra fonte?", options:["Sim, e continua igual","Não testei ainda"] }
    ]},
  { id:"naoliga", ico:"⚫", title:"Não liga", sub:"Apagou e não voltou mais", price:179, service:"Aparelho não liga / não carrega",
    cause:"Pode ser bateria, carga, tela apagada ou defeito interno. Só o teste na bancada confirma.",
    tip:"Carregue 30 min numa fonte confiável antes de concluir que morreu.",
    questions:[
      { q:"Antes de apagar, aconteceu alguma coisa?", options:["Caiu no chão","Molhou","A bateria acabou e não voltou","Nada, apagou do nada"] },
      { q:"Ao colocar no carregador, aparece algo?", options:["Nada acontece","Vibra ou acende uma luz","Aparece o símbolo de carga e apaga"] }
    ]},
  { id:"molhou", ico:"💧", title:"Caiu na água / molhou", sub:"Piscina, chuva, vaso, pia ou líquido derramado", price:189, service:"Reparo de danos causados pela água",
    cause:"Água dentro causa oxidação e curto. Quanto antes limpar por dentro, maior a chance de salvar.",
    tip:"Desligue agora, não carregue e não tente ligar. Arroz não resolve.",
    questions:[
      { q:"O aparelho ainda está ligado?", options:["Desliguei na hora","Continua ligado","Apagou sozinho"] },
      { q:"Quando molhou?", options:["Hoje","Ontem","Faz mais de 2 dias"] }
    ]},
  { id:"sinal", ico:"📶", title:"Sem sinal / não reconhece o chip", sub:"Sem rede, só emergência ou chip não detectado", price:60, service:"Diagnóstico avançado",
    cause:"Pode ser chip, leitor do chip, configuração ou defeito interno.",
    tip:"Reinicie e confira o modo avião. Chip bom em outro aparelho = traga pra avaliar.",
    questions:[
      { q:"O que aparece na tela?", options:["Sem serviço / só emergência","Chip não detectado","Sinal fraco, cai toda hora"] },
      { q:"O chip funciona em outro aparelho?", options:["Sim, funciona","Não funciona em nenhum","Não testei"] }
    ]},
  { id:"camera", ico:"📷", title:"Câmera com problema", sub:"Foto borrada, câmera não abre ou treme", price:179, service:"Câmera",
    cause:"Lente suja/riscada ou módulo da câmera danificado, comum após queda.",
    tip:"Limpe a lente com pano macio seco e teste frontal e traseira.",
    questions:[
      { q:"Qual câmera está com problema?", options:["Traseira","Frontal (selfie)","As duas"] },
      { q:"Como a imagem fica?", options:["Borrada / sem foco","Preta, não abre","Treme ou faz barulho"] }
    ]},
  { id:"som", ico:"🔊", title:"Sem som ou som falhando", sub:"Alto-falante, auricular ou microfone", price:99, service:"Alto-falante / auricular",
    cause:"Sujeira na saída, alto-falante/auricular danificado ou preso no modo fone.",
    tip:"Confira volume e silencioso. Nada de objeto pontiagudo na saída.",
    questions:[
      { q:"Onde o som falhou?", options:["Não sai som nenhum","Não ouço a pessoa na ligação","A pessoa não me ouve","Som chiando ou muito baixo"] },
      { q:"Com fone de ouvido o som funciona?", options:["Sim, com fone funciona","Não funciona nem com fone","Não testei"] }
    ]},
  { id:"travando", ico:"🐌", title:"Travando ou muito lento", sub:"Apps fecham, demora para abrir tudo", price:79, service:"Formatação / otimização",
    cause:"Memória cheia, sistema pesado ou falha de software são as causas mais comuns.",
    tip:"Faça backup de fotos e conversas antes de formatar.",
    questions:[
      { q:"O que mais acontece?", options:["Trava e precisa reiniciar","Apps fecham sozinhos","Está lento em tudo"] },
      { q:"A memória está quase cheia?", options:["Sim, vive avisando","Não, tem espaço livre","Não sei dizer"] }
    ]},
  { id:"desbloqueio", ico:"🔓", title:"Esqueci a senha / desbloqueio", sub:"Senha da tela ou conta bloqueando o aparelho", price:120, service:"Desbloqueio",
    cause:"O procedimento depende do modelo e do tipo de bloqueio. Confirmamos no WhatsApp antes do serviço.",
    tip:"Não tente códigos aleatórios: pode travar mais ou apagar dados.",
    questions:[
      { q:"Qual é o bloqueio?", options:["Senha / padrão da tela","Conta Google pedindo login","Conta Apple (iCloud)","Não sei identificar"] },
      { q:"O aparelho é seu, com nota ou caixa?", options:["Sim, tenho como comprovar","Não tenho comprovante"] }
    ]},
  { id:"tampa", ico:"🪟", title:"Tampa traseira quebrada", sub:"Vidro de trás trincado ou soltando", price:149, service:"Tampa traseira",
    cause:"Tampa trincada expõe o interior a poeira e umidade e pode cortar a mão.",
    tip:"Use capinha pra segurar os pedaços e evite molhar o aparelho.",
    questions:[
      { q:"Como a tampa está?", options:["Trincada, mas no lugar","Com pedaços faltando","Descolando / levantando"] },
      { q:"A câmera ou a carga sem fio foram afetadas?", options:["Não, só a tampa","Sim, algo mais falhou","Não sei dizer"] }
    ]},
  { id:"outro", ico:"🛠️", title:"Outro problema", sub:"Botões, carcaça ou algo que não está na lista", price:60, service:"Diagnóstico avançado",
    cause:"Alguns defeitos só aparecem no teste de bancada. Diagnóstico inicial gratuito; o avançado (R$ 60) é abatido do reparo.",
    tip:"Anote quando começou e o que houve antes: queda, atualização ou líquido.",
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


function detailFor(s){
  const a = state.answers.join(" ").toLowerCase();
  const regras = [
    ["apagada, sem imagem", "Tela apagada com aparelho dando sinal aponta direto pra tela."],
    ["manchas, linhas", "Mancha ou linha na imagem é sinal clássico de display danificado."],
    ["toque falhou", "Imagem boa com toque falhando costuma ser o touch da tela."],
    ["estufada", "Tampa levantando indica bateria estufada: não use o aparelho."],
    ["desliga sozinho", "Desligar com carga é sinal forte de bateria no fim da vida."],
    ["esquenta muito", "Esquentar ao carregar pode ser bateria ou conector: precisa testar."],
    ["só carrega se segurar", "Só carregar segurando o cabo aponta pro conector de carga."],
    ["muito devagar", "Carga lenta pode ser conector, cabo ou fonte: testamos os três."],
    ["caiu no chão", "Depois de queda, tela e conexões internas são as primeiras suspeitas."],
    ["molhou", "Aparelho que molhou e apagou precisa de limpeza interna urgente."],
    ["continua ligado", "Ainda ligado molhado é o pior cenário: desligue já."],
    ["hoje", "Molhou hoje: a chance de recuperação ainda é boa se agir rápido."],
    ["mais de 2 dias", "Com mais de 2 dias, a oxidação já avançou: avaliação urgente."],
    ["chip não detectado", "Chip não detectado pode ser leitor do chip ou a gaveta."],
    ["sim, funciona", "Chip funcionando em outro aparelho: o defeito está no celular."],
    ["treme ou faz barulho", "Imagem tremendo indica estabilizador da câmera danificado."],
    ["borrada", "Foto borrada sem foco costuma ser lente ou módulo da câmera."],
    ["não ouço a pessoa", "Não ouvir na ligação aponta pro auricular."],
    ["pessoa não me ouve", "Não ser ouvido aponta pro microfone."],
    ["com fone funciona", "Som no fone e não no aparelho aponta pro alto-falante."],
    ["memória está quase cheia", "Memória cheia trava o sistema: liberar espaço pode resolver."],
    ["conta google", "Bloqueio de conta Google tem procedimento próprio por modelo."],
    ["conta apple", "Bloqueio iCloud exige comprovação de propriedade do aparelho."],
    ["descolando", "Tampa descolando pode ser cola vencida ou bateria estufada: avaliar."],
  ];
  const achou = regras.find(([k]) => a.includes(k));
  return achou ? achou[1] : "";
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
  const detalhe = detailFor(s);
  $("resultCause").textContent = detalhe ? `${s.cause} ${detalhe}` : s.cause;
  $("resultPrice").innerHTML = `<small>a partir de</small> R$ ${s.price},00`;
  $("resultTip").textContent = s.tip + (["desbloqueio","travando"].includes(s.id)
    ? " Faça backup antes: seus dados são tratados com sigilo e o app não pede senha." : "");
  const msg = [
    "Olá! Fiz o diagnóstico no app da Vitrine do Jota.",
    `Problema: ${s.title}`,
    ...state.answers.map((a,i) => `${s.questions[i].q} ${a}`),
    model ? `Modelo: ${model}` : "Modelo: não informado",
    `Serviço indicado: ${s.service} (a partir de R$ ${s.price},00)`,
    "Pode me passar o orçamento e como funciona a busca e entrega em Seropédica?",
    ...(ORIGEM ? [`(vim pelo app — origem: ${ORIGEM})`] : [])
  ].join("\n");
  $("whatsBtn").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  state.shareText = `Diagnóstico Vitrine do Jota: ${s.service}, a partir de R$ ${s.price},00.`;
  const registro = { servico:s.service, preco:s.price, modelo:model, quando:new Date().toLocaleDateString("pt-BR") };
  const hist = JSON.parse(localStorage.getItem("vitrineHistorico") || "[]");
  hist.unshift(registro); localStorage.setItem("vitrineHistorico", JSON.stringify(hist.slice(0,5)));
  renderHistory();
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

$("shareAppBtn").addEventListener("click", async () => {
  const texto = "Celular com problema? Faça o diagnóstico grátis da Vitrine do Jota (Seropédica) e veja o valor inicial do reparo:";
  if (navigator.share) { try { await navigator.share({ title:"Diagnóstico Vitrine do Jota", text:texto, url:APP_URL + "?ref=indicacao" }); } catch(e){} }
  else window.open(`https://wa.me/?text=${encodeURIComponent(texto + " " + APP_URL + "?ref=indicacao")}`, "_blank");
});

/* Instalação (Android + iOS) */
let deferredPrompt = null;
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
if (!isStandalone && !sessionStorage.getItem("installDismissed")) $("installBar").classList.remove("hidden");
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; if (!isStandalone) $("installBar").classList.remove("hidden"); });
async function pedirInstalacao(){
  if (deferredPrompt){ deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $("installBar").classList.add("hidden"); }
  else if (isIOS){ $("iosDialog").showModal(); }
  else { alert("No navegador, abra o menu (⋮) e toque em “Instalar aplicativo” ou “Adicionar à tela inicial”."); }
}
$("installBtn").addEventListener("click", pedirInstalacao);
$("installClose").addEventListener("click", () => { sessionStorage.setItem("installDismissed","1"); $("installBar").classList.add("hidden"); });
$("iosClose").addEventListener("click", () => $("iosDialog").close());
window.addEventListener("appinstalled", () => $("installBar").classList.add("hidden"));

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
renderHome();


/* ===== Mini testes no aparelho (tudo local, nada é enviado) ===== */
const testResults = JSON.parse(localStorage.getItem("vitrineTestes") || "{}");
function saveTests(){ localStorage.setItem("vitrineTestes", JSON.stringify(testResults)); }
const TEST_NAMES = { tela:"Tela (cores)", toque:"Toque", som:"Som", vibracao:"Vibração", camera:"Câmera/lanterna", microfone:"Microfone", bateria:"Bateria e carga", sensores:"Sensores de movimento" };

function testPanel(html){ const el = $("testPanel"); el.innerHTML = html; el.classList.remove("hidden"); el.scrollIntoView({behavior:"smooth", block:"nearest"}); }
function markButtons(test){
  return `<p class="info">Como foi?</p><div class="actions">
    <button class="btn btn-blue" type="button" data-mark="${test}:ok">✅ Funcionou</button>
    <button class="btn btn-ghost" type="button" data-mark="${test}:falha">❌ Não funcionou</button></div>`;
}
function bindMarks(){
  document.querySelectorAll("[data-mark]").forEach(b => b.addEventListener("click", () => {
    const [test, val] = b.dataset.mark.split(":");
    testResults[test] = val === "ok" ? "funcionou" : "NÃO funcionou"; saveTests();
    showSummary();
  }));
}

/* Tela: cores cheias */
const COLORS = [["#ffffff","Branco"],["#000000","Preto"],["#ff0000","Vermelho"],["#00c853","Verde"],["#2962ff","Azul"],["#9e9e9e","Cinza"]];
let colorIdx = 0;
function showColor(){
  const [bg, nome] = COLORS[colorIdx];
  const el = $("colorScreen");
  el.style.background = bg;
  el.innerHTML = `<p><strong>${nome}</strong><br>Procure manchas, linhas ou pontos apagados.<br>Toque para a próxima cor (${colorIdx + 1}/${COLORS.length}).</p>`;
  el.classList.remove("hidden");
}
$("colorScreen").addEventListener("click", () => {
  colorIdx++;
  if (colorIdx < COLORS.length) showColor();
  else { $("colorScreen").classList.add("hidden"); colorIdx = 0;
    testPanel(`<h2 style="margin-top:0">Teste de tela</h2><p class="info">Viu mancha, linha ou ponto apagado em alguma cor?</p>${markButtons("tela")}`); bindMarks(); }
});

/* Toque: grade */
function touchTest(){
  testPanel(`<h2 style="margin-top:0">Teste de toque</h2>
    <p class="info">Passe o dedo por todos os quadrados. Os que responderem ficam verdes. <strong id="touchCount">0%</strong></p>
    <div id="touchGrid">${"<div></div>".repeat(36)}</div>${markButtons("toque")}`);
  bindMarks();
  const cells = [...document.querySelectorAll("#touchGrid div")];
  const paint = e => {
    const t = e.touches ? e.touches[0] : e;
    const el = document.elementFromPoint(t.clientX, t.clientY);
    if (el && cells.includes(el)) el.classList.add("ok");
    const done = cells.filter(c => c.classList.contains("ok")).length;
    $("touchCount").textContent = Math.round(done / cells.length * 100) + "%";
    if (done === cells.length) { testResults.toque = "funcionou (100% da tela)"; saveTests(); }
  };
  const grid = $("touchGrid");
  grid.addEventListener("touchmove", e => { e.preventDefault(); paint(e); }, { passive:false });
  grid.addEventListener("pointermove", paint);
  grid.addEventListener("pointerdown", paint);
}

/* Som: tons pelo alto-falante */
function playTone(freq, when, dur, pan){
  const ctx = playTone.ctx || (playTone.ctx = new (window.AudioContext || window.webkitAudioContext)());
  const o = ctx.createOscillator(), g = ctx.createGain();
  let saida = g;
  if (ctx.createStereoPanner && pan !== undefined){ const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); saida = p; }
  o.frequency.value = freq; o.type = "sine";
  g.gain.setValueAtTime(0.0001, ctx.currentTime + when);
  g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + when + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + dur);
  o.connect(g); saida.connect(ctx.destination);
  o.start(ctx.currentTime + when); o.stop(ctx.currentTime + when + dur + 0.05);
}
function soundTest(){
  testPanel(`<h2 style="margin-top:0">Teste de som</h2>
    <p class="info">Tire do silencioso e aumente o volume. O teste toca: lado esquerdo, lado direito, som grave e som agudo. Depois repita encostando o aparelho no ouvido (auricular) e com fone, pra comparar.</p>
    <button class="btn btn-blue" type="button" id="playSound">▶️ Tocar sons de teste</button>${markButtons("som")}`);
  bindMarks();
  $("playSound").addEventListener("click", () => {
    playTone(660, 0, 0.5, -1); playTone(660, 0.7, 0.5, 1);
    playTone(180, 1.4, 0.6, 0); playTone(3200, 2.2, 0.6, 0);
  });
}

/* Vibração */
function vibrateTest(){
  testPanel(`<h2 style="margin-top:0">Teste de vibração</h2>
    <p class="info">Toque no botão e sinta se o aparelho vibra. (No iPhone o navegador não permite este teste.)</p>
    <button class="btn btn-blue" type="button" id="doVibrate">📳 Vibrar agora</button>${markButtons("vibracao")}`);
  bindMarks();
  $("doVibrate").addEventListener("click", () => {
    if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]);
    else alert("Este navegador não permite testar a vibração.");
  });
}

/* Câmera e lanterna (imagem só na tela, nada é gravado) */
let camStream = null;
async function startCamera(facing){
  stopCamera();
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video:{ facingMode:facing }, audio:false });
    const v = $("camVideo"); v.srcObject = camStream; v.classList.remove("hidden");
    $("camMsg").textContent = facing === "user" ? "Câmera frontal aberta. A imagem fica só na sua tela." : "Câmera traseira aberta. A imagem fica só na sua tela.";
  } catch(e){ $("camMsg").textContent = "Não consegui abrir a câmera. Verifique a permissão do navegador."; }
}
function stopCamera(){ if (camStream){ camStream.getTracks().forEach(t => t.stop()); camStream = null; } }
async function toggleTorch(){
  if (!camStream) await startCamera("environment");
  const track = camStream && camStream.getVideoTracks()[0];
  if (!track || !track.getCapabilities || !track.getCapabilities().torch){
    $("camMsg").textContent = "A lanterna não pode ser ligada pelo navegador neste aparelho. Teste pelo botão do sistema.";
    return;
  }
  const on = !(track.getSettings().torch);
  try { await track.applyConstraints({ advanced:[{ torch:on }] }); $("camMsg").textContent = on ? "Lanterna ligada." : "Lanterna desligada."; }
  catch(e){ $("camMsg").textContent = "Não consegui controlar a lanterna aqui."; }
}
function cameraTest(){
  testPanel(`<h2 style="margin-top:0">Teste de câmera e lanterna</h2>
    <p class="info" id="camMsg">Escolha uma câmera. O navegador vai pedir permissão — a imagem aparece só aqui, nada é gravado nem enviado.</p>
    <div class="actions">
      <button class="btn btn-blue" type="button" id="camBack">📷 Traseira</button>
      <button class="btn btn-blue" type="button" id="camFront">🤳 Frontal</button>
      <button class="btn btn-ghost" type="button" id="torchBtn">🔦 Lanterna</button>
      <button class="btn btn-ghost" type="button" id="camStop">⏹️ Fechar câmera</button>
    </div>
    <video id="camVideo" class="hidden" autoplay playsinline muted></video>${markButtons("camera")}`);
  bindMarks();
  $("camBack").addEventListener("click", () => startCamera("environment"));
  $("camFront").addEventListener("click", () => startCamera("user"));
  $("torchBtn").addEventListener("click", toggleTorch);
  $("camStop").addEventListener("click", () => { stopCamera(); $("camVideo").classList.add("hidden"); $("camMsg").textContent = "Câmera fechada."; });
}

/* Resumo + WhatsApp */
function showSummary(){
  stopCamera();
  const feitos = Object.entries(testResults);
  const linhas = feitos.length
    ? feitos.map(([k, v]) => `<li>${TEST_NAMES[k]}: <strong style="color:var(--text)">${v}</strong></li>`).join("")
    : "<li>Nenhum teste feito ainda. Toque num teste acima.</li>";
  const msg = ["Olá! Fiz os testes no app da Vitrine do Jota.",
    ...feitos.map(([k, v]) => `- ${TEST_NAMES[k]}: ${v}`),
    "Pode me ajudar com o orçamento?"].join("\n");
  const ok = feitos.filter(([,v]) => v.startsWith("funcionou")).length;
  const placar = feitos.length ? `<p class="score">${ok}/${feitos.length} <small style="font-size:1rem;color:var(--muted)">testes aprovados</small></p>` : "";
  testPanel(`<h2 style="margin-top:0">Resultado dos testes</h2>${placar}<ul class="info">${linhas}</ul>
    ${feitos.length ? `<a class="btn btn-whats" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">Enviar resultado no WhatsApp</a>` : ""}
    <button class="btn btn-ghost" type="button" id="closeTests">Fechar</button>`);
  $("closeTests").addEventListener("click", () => $("testPanel").classList.add("hidden"));
}

document.querySelectorAll("[data-test]").forEach(b => b.addEventListener("click", () => {
  const t = b.dataset.test;
  if (t === "tela") { colorIdx = 0; showColor(); }
  else if (t === "toque") touchTest();
  else if (t === "som") soundTest();
  else if (t === "vibracao") vibrateTest();
  else if (t === "camera") cameraTest();
  else if (t === "microfone") micTest();
  else if (t === "bateria") batteryTest();
  else if (t === "sensores") sensorTest();
  else showSummary();
}));


/* Microfone: nível da voz em tempo real, sem gravar */
let micStream = null, micRAF = null;
function stopMic(){ if (micRAF) cancelAnimationFrame(micRAF); if (micStream) micStream.getTracks().forEach(t => t.stop()); micStream = null; }
async function micTest(){
  testPanel(`<h2 style="margin-top:0">Teste de microfone</h2>
    <p class="info" id="micMsg">Toque em começar, permita o microfone e fale perto do aparelho. A barra tem que se mexer com a sua voz. Nada é gravado.</p>
    <div class="meter"><i id="micLevel"></i></div>
    <div class="actions">
      <button class="btn btn-blue" type="button" id="micStart">🎤 Começar</button>
      <button class="btn btn-ghost" type="button" id="micStop">⏹️ Parar</button>
    </div>${markButtons("microfone")}`);
  bindMarks();
  $("micStop").addEventListener("click", () => { stopMic(); $("micLevel").style.width = "0"; $("micMsg").textContent = "Microfone fechado."; });
  $("micStart").addEventListener("click", async () => {
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio:true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const src = ctx.createMediaStreamSource(micStream);
      const an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
      const data = new Uint8Array(an.frequencyBinCount);
      let pico = 0;
      const loop = () => {
        an.getByteTimeDomainData(data);
        let max = 0; data.forEach(v => { max = Math.max(max, Math.abs(v - 128)); });
        const nivel = Math.min(100, Math.round(max / 128 * 220));
        pico = Math.max(pico, nivel);
        $("micLevel").style.width = nivel + "%";
        $("micMsg").textContent = pico > 25 ? "Microfone captando sua voz. ✅" : "Fale mais perto do aparelho...";
        if (pico > 25) { testResults.microfone = "funcionou (captou a voz)"; saveTests(); }
        micRAF = requestAnimationFrame(loop);
      };
      loop();
    } catch(e){ $("micMsg").textContent = "Não consegui abrir o microfone. Verifique a permissão do navegador."; }
  });
}

/* Bateria e carga (Android/Chrome) */
async function batteryTest(){
  testPanel(`<h2 style="margin-top:0">Bateria e carga</h2><p class="info" id="batMsg">Lendo a bateria...</p>${markButtons("bateria")}`);
  bindMarks();
  if (!navigator.getBattery){ $("batMsg").textContent = "Este navegador não mostra a bateria (comum no iPhone). Confira nas configurações do aparelho e marque abaixo."; return; }
  try {
    const b = await navigator.getBattery();
    const mostrar = () => {
      const nivel = Math.round(b.level * 100);
      $("batMsg").innerHTML = `Nível atual: <strong style="color:var(--text)">${nivel}%</strong><br>` +
        (b.charging ? "⚡ Está carregando agora." : "🔌 Não está carregando. Conecte o cabo e veja se muda pra carregando — se não mudar, pode ser conector, cabo ou fonte.");
      testResults.bateria = `${nivel}%${b.charging ? ", carregando" : ", sem carregar"}`; saveTests();
    };
    mostrar();
    b.addEventListener("levelchange", mostrar);
    b.addEventListener("chargingchange", mostrar);
  } catch(e){ $("batMsg").textContent = "Não consegui ler a bateria aqui."; }
}

/* Sensores de movimento */
function sensorTest(){
  testPanel(`<h2 style="margin-top:0">Sensores de movimento</h2>
    <p class="info" id="senMsg">Toque em começar e gire/incline o aparelho. Os números têm que mudar — é o sensor que gira a tela e conta passos.</p>
    <p class="info" id="senVals" style="font-variant-numeric:tabular-nums"></p>
    <button class="btn btn-blue" type="button" id="senStart">🧭 Começar</button>${markButtons("sensores")}`);
  bindMarks();
  $("senStart").addEventListener("click", async () => {
    if (typeof DeviceOrientationEvent !== "undefined" && DeviceOrientationEvent.requestPermission){
      try { const r = await DeviceOrientationEvent.requestPermission(); if (r !== "granted"){ $("senMsg").textContent = "Permissão negada para os sensores."; return; } }
      catch(e){ $("senMsg").textContent = "Não consegui pedir permissão dos sensores."; return; }
    }
    let mexeu = false;
    const handler = e => {
      if (e.alpha === null && e.beta === null){ $("senMsg").textContent = "Este aparelho/navegador não expõe os sensores aqui."; return; }
      $("senVals").textContent = `Giro: ${Math.round(e.alpha||0)}° · Inclinação frente/trás: ${Math.round(e.beta||0)}° · Lados: ${Math.round(e.gamma||0)}°`;
      if (!mexeu){ mexeu = true; testResults.sensores = "funcionou (respondeu ao movimento)"; saveTests();
        $("senMsg").textContent = "Sensor respondendo. ✅ Continue girando e veja os números mudarem."; }
    };
    window.addEventListener("deviceorientation", handler);
    setTimeout(() => window.removeEventListener("deviceorientation", handler), 30000);
  });
}


/* ===== Melhorias gerais: acessibilidade, histórico, calculadora, agendamento, cartão ===== */
function renderHistory(){
  const hist = JSON.parse(localStorage.getItem("vitrineHistorico") || "[]");
  const box = $("historyBox");
  if (!hist.length){ box.classList.add("hidden"); return; }
  const h = hist[0];
  box.innerHTML = `🕘 <strong>Seu último diagnóstico</strong> (${h.quando}): ${h.servico}${h.modelo ? " — " + h.modelo : ""}, a partir de R$ ${h.preco},00. ` +
    `<a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Olá! Voltei pelo app. Meu diagnóstico foi: " + h.servico + (h.modelo ? " (" + h.modelo + ")" : "") + ", a partir de R$ " + h.preco + ",00. Pode me passar o orçamento?")}" target="_blank" rel="noopener" style="color:var(--cyan);font-weight:700">Continuar no WhatsApp</a>`;
  box.classList.remove("hidden");
}
renderHistory();

/* Acessibilidade com memória */
function applyA11y(){
  const grande = localStorage.getItem("vitrineFonte") === "1";
  const contraste = localStorage.getItem("vitrineContraste") === "1";
  document.body.classList.toggle("grande", grande);
  document.body.classList.toggle("contraste", contraste);
  $("fontBtn").setAttribute("aria-pressed", grande);
  $("contrastBtn").setAttribute("aria-pressed", contraste);
}
$("fontBtn").addEventListener("click", () => {
  localStorage.setItem("vitrineFonte", document.body.classList.contains("grande") ? "0" : "1"); applyA11y();
});
$("contrastBtn").addEventListener("click", () => {
  localStorage.setItem("vitrineContraste", document.body.classList.contains("contraste") ? "0" : "1"); applyA11y();
});
applyA11y();

/* Vale a pena consertar? */
$("worthBtn").addEventListener("click", () => {
  const reparo = parseFloat($("repairValue").value), aparelho = parseFloat($("phoneValue").value);
  const el = $("worthResult");
  if (!reparo || !aparelho || reparo <= 0 || aparelho <= 0){ el.textContent = "Preencha os dois valores pra calcular."; return; }
  const pct = Math.round(reparo / aparelho * 100);
  el.innerHTML = pct <= 40
    ? `✅ O reparo é <strong style="color:var(--text)">${pct}%</strong> do valor do aparelho. <strong style="color:var(--text)">Vale a pena consertar.</strong>`
    : `⚠️ O reparo é <strong style="color:var(--text)">${pct}%</strong> do valor do aparelho, acima dos 40%. Pense bem: pode compensar trocar — e a gente te fala isso na cara, mesmo perdendo o serviço.`;
});

/* Agendamento de busca e entrega */
$("pickupBtn").addEventListener("click", () => {
  const dia = $("pickupDate").value, hora = $("pickupTime").value, problema = $("pickupProblem").value.trim();
  if (!dia || !hora){ alert("Escolha o dia e o horário pra agendar."); return; }
  const dataBR = dia.split("-").reverse().join("/");
  const msg = ["Olá! Quero agendar a busca do meu aparelho pela Vitrine do Jota.",
    `Dia: ${dataBR} às ${hora}`,
    problema ? `Problema: ${problema}` : null,
    "Pode confirmar se esse horário funciona?"].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* Cartão do diagnóstico em imagem (gerado no aparelho) */
$("cardBtn").addEventListener("click", async () => {
  const s = state.symptom; if (!s) return;
  const model = $("model").value.trim();
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1080;
  const x = c.getContext("2d");
  const grad = x.createLinearGradient(0, 0, 0, 1080);
  grad.addColorStop(0, "#003a7d"); grad.addColorStop(1, "#000814");
  x.fillStyle = grad; x.fillRect(0, 0, 1080, 1080);
  x.strokeStyle = "#38e1ff"; x.lineWidth = 6; x.strokeRect(36, 36, 1008, 1008);
  const logo = new Image(); logo.src = "logo.jpg";
  await new Promise(r => { logo.onload = r; logo.onerror = r; });
  if (logo.naturalWidth) x.drawImage(logo, 390, 70, 300, 300);
  x.textAlign = "center"; x.fillStyle = "#ffffff";
  x.font = "bold 54px system-ui, sans-serif";
  x.fillText("Diagnóstico Vitrine do Jota", 540, 470);
  x.fillStyle = "#a9c3de"; x.font = "40px system-ui, sans-serif";
  x.fillText(model || "Smartphone", 540, 540);
  x.fillStyle = "#ffffff"; x.font = "bold 64px system-ui, sans-serif";
  const titulo = s.service.length > 26 ? s.service.slice(0, 26) : s.service;
  x.fillText(titulo, 540, 650);
  x.fillStyle = "#38e1ff"; x.font = "bold 92px system-ui, sans-serif";
  x.fillText(`a partir de R$ ${s.price},00`, 540, 780);
  x.fillStyle = "#a9c3de"; x.font = "38px system-ui, sans-serif";
  x.fillText("Garantia de 90 dias · Seropédica - RJ", 540, 880);
  x.fillText("WhatsApp (21) 97292-7109", 540, 940);
  c.toBlob(async blob => {
    const file = new File([blob], "diagnostico-vitrine-do-jota.png", { type:"image/png" });
    if (navigator.canShare && navigator.canShare({ files:[file] })){
      try { await navigator.share({ files:[file], title:"Diagnóstico Vitrine do Jota" }); return; } catch(e){}
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
    URL.revokeObjectURL(a.href);
  }, "image/png");
});
