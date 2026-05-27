import { useState, useEffect, useRef, useCallback } from "react";

// ── 150 EXPRESSIONS ───────────────────────────────────────────────────────────
const BANK = [
  { id:1,  text:"give up",          type:"PV", ctx:["daily"],                            es:"rendirse / dejar de hacer algo",   diff:1 },
  { id:2,  text:"take on",          type:"PV", ctx:["daily","work"],                     es:"asumir responsabilidad / contratar",diff:2 },
  { id:3,  text:"put off",          type:"PV", ctx:["daily","work"],                     es:"posponer / aplazar",               diff:1 },
  { id:4,  text:"bring up",         type:"PV", ctx:["daily","meetings"],                 es:"mencionar / plantear un tema",     diff:2 },
  { id:5,  text:"carry on",         type:"PV", ctx:["daily","work"],                     es:"continuar / seguir adelante",      diff:1 },
  { id:6,  text:"fall through",     type:"PV", ctx:["daily","projects"],                 es:"fracasar / venirse abajo (plan)",  diff:2 },
  { id:7,  text:"run out of",       type:"PV", ctx:["daily","operations"],               es:"quedarse sin algo",                diff:1 },
  { id:8,  text:"come up with",     type:"PV", ctx:["daily","engineering"],              es:"idear / proponer una solucion",    diff:2 },
  { id:9,  text:"turn down",        type:"PV", ctx:["daily","contracts"],                es:"rechazar / denegar",               diff:1 },
  { id:10, text:"get over",         type:"PV", ctx:["daily"],                            es:"superar / recuperarse de",         diff:2 },
  { id:11, text:"look after",       type:"PV", ctx:["daily","hse"],                      es:"cuidar de / hacerse cargo de",     diff:1 },
  { id:12, text:"break down",       type:"PV", ctx:["daily","operations"],               es:"averiarse / desmoronarse",         diff:1 },
  { id:13, text:"work out",         type:"PV", ctx:["daily","engineering"],              es:"resolver / calcular",              diff:2 },
  { id:14, text:"figure out",       type:"PV", ctx:["daily","engineering"],              es:"descifrar / entender",             diff:2 },
  { id:15, text:"end up",           type:"PV", ctx:["daily","projects"],                 es:"acabar siendo / terminar haciendo",diff:1 },
  { id:16, text:"keep up with",     type:"PV", ctx:["daily","work"],                     es:"mantenerse al dia / mismo ritmo",  diff:2 },
  { id:17, text:"look forward to",  type:"PV", ctx:["daily","communication"],            es:"esperar con ilusion: TO + -ing",   diff:3 },
  { id:18, text:"call off",         type:"PV", ctx:["daily","projects"],                 es:"cancelar",                        diff:1 },
  { id:19, text:"sort out",         type:"PV", ctx:["daily","construction"],             es:"resolver / solucionar",            diff:1 },
  { id:20, text:"deal with",        type:"PV", ctx:["daily","work"],                     es:"lidiar con / gestionar",           diff:1 },
  { id:21, text:"go over",          type:"PV", ctx:["daily","meetings"],                 es:"repasar / revisar",                diff:1 },
  { id:22, text:"go through",       type:"PV", ctx:["daily","engineering"],              es:"revisar en detalle / atravesar",   diff:2 },
  { id:23, text:"write up",         type:"PV", ctx:["daily","documentation"],            es:"redactar / elaborar formalmente",  diff:2 },
  { id:24, text:"sum up",           type:"PV", ctx:["daily","meetings"],                 es:"resumir",                         diff:1 },
  { id:25, text:"point out",        type:"PV", ctx:["daily","meetings"],                 es:"senalar / destacar",               diff:1 },
  { id:26, text:"shut down",        type:"PV", ctx:["o&g","operations"],                es:"parar operaciones / cerrar planta",diff:1 },
  { id:27, text:"carry out",        type:"PV", ctx:["o&g","engineering","construction"], es:"llevar a cabo / ejecutar",         diff:1 },
  { id:28, text:"roll out",         type:"PV", ctx:["projects","management"],            es:"implementar / desplegar",          diff:2 },
  { id:29, text:"find out",         type:"PV", ctx:["daily","engineering"],              es:"averiguar / descubrir",            diff:1 },
  { id:30, text:"take down",        type:"PV", ctx:["construction"],                    es:"desmontar / demoler",              diff:2 },
  { id:31, text:"follow up on",     type:"PV", ctx:["projects","communication"],         es:"dar seguimiento a",               diff:2 },
  { id:32, text:"draw up",          type:"PV", ctx:["engineering","contracts"],          es:"redactar / elaborar (documento)",  diff:2 },
  { id:33, text:"go back on",       type:"PV", ctx:["contracts","communication"],        es:"incumplir / retractarse",          diff:3 },
  { id:34, text:"run by",           type:"PV", ctx:["meetings","communication"],         es:"consultar / pasar por alguien",    diff:3 },
  { id:35, text:"put together",     type:"PV", ctx:["projects","documentation"],         es:"elaborar / preparar",              diff:1 },
  { id:36, text:"iron out",         type:"PV", ctx:["projects","construction"],          es:"resolver / allanar problemas",     diff:3 },
  { id:37, text:"make up for",      type:"PV", ctx:["projects","daily"],                es:"compensar / recuperar tiempo",     diff:2 },
  { id:38, text:"lay out",          type:"PV", ctx:["meetings","engineering"],           es:"exponer / presentar estructurado", diff:2 },
  { id:39, text:"set up",           type:"PV", ctx:["daily","projects"],                es:"configurar / establecer / montar", diff:1 },
  { id:40, text:"hand over",        type:"PV", ctx:["construction","projects"],          es:"entregar / handover",             diff:2 },
  { id:41, text:"phase out",        type:"PV", ctx:["o&g","operations"],                es:"eliminar gradualmente",            diff:3 },
  { id:42, text:"scale up",         type:"PV", ctx:["o&g","projects"],                  es:"ampliar / escalar",                diff:2 },
  { id:43, text:"sign off on",      type:"PV", ctx:["projects","management"],            es:"aprobar / dar visto bueno",        diff:3 },
  { id:44, text:"flag up",          type:"PV", ctx:["hse","projects"],                  es:"senalar / alertar problema",       diff:3 },
  { id:45, text:"set out",          type:"PV", ctx:["documentation","engineering"],      es:"establecer / detallar",            diff:2 },
  { id:46, text:"back up",          type:"PV", ctx:["daily","engineering"],              es:"respaldar / apoyar",               diff:1 },
  { id:47, text:"make up",          type:"PV", ctx:["projects","daily"],                es:"recuperar tiempo perdido",         diff:2 },
  { id:48, text:"break out",        type:"PV", ctx:["hse","o&g"],                       es:"estallar / producirse (incendio)", diff:2 },
  { id:49, text:"tie in",           type:"PV", ctx:["o&g","construction"],              es:"conectar / vincular tuberias",     diff:3 },
  { id:50, text:"wear down",        type:"PV", ctx:["daily","construction"],             es:"desgastar gradualmente",           diff:3 },
  { id:51, text:"rely on",          type:"VP", ctx:["daily","engineering"],              es:"confiar en -> ON",                 diff:1 },
  { id:52, text:"consist of",       type:"VP", ctx:["engineering","documentation"],      es:"constar de (coincide)",            diff:2 },
  { id:53, text:"accuse of",        type:"VP", ctx:["daily","legal"],                    es:"acusar de (coincide)",             diff:1 },
  { id:54, text:"insist on",        type:"VP", ctx:["daily","contracts"],                es:"insistir en -> ON (trampa!)",       diff:2 },
  { id:55, text:"prevent from",     type:"VP", ctx:["hse","engineering"],                es:"impedir que -> FROM",              diff:2 },
  { id:56, text:"congratulate on",  type:"VP", ctx:["daily","communication"],            es:"felicitar por -> ON (trampa!)",    diff:2 },
  { id:57, text:"result in",        type:"VP", ctx:["engineering","projects"],           es:"resultar en (IN=consecuencia)",    diff:2 },
  { id:58, text:"suffer from",      type:"VP", ctx:["daily","hse"],                      es:"sufrir de (coincide)",             diff:1 },
  { id:59, text:"concentrate on",   type:"VP", ctx:["daily","work"],                     es:"concentrarse en -> ON (trampa!)",  diff:1 },
  { id:60, text:"warn about",       type:"VP", ctx:["hse","daily"],                      es:"advertir sobre -> ABOUT",          diff:1 },
  { id:61, text:"comply with",      type:"VP", ctx:["hse","o&g","contracts"],            es:"cumplir con (coincide)",           diff:1 },
  { id:62, text:"conform to",       type:"VP", ctx:["engineering","quality"],            es:"ajustarse a / ser conforme",       diff:2 },
  { id:63, text:"agree to",         type:"VP", ctx:["contracts","communication"],        es:"aceptar -> TO (vs AGREE ON)",      diff:2 },
  { id:64, text:"liaise with",      type:"VP", ctx:["projects","communication"],         es:"coordinarse con",                  diff:2 },
  { id:65, text:"commit to",        type:"VP", ctx:["projects","management"],            es:"comprometerse a (coincide)",       diff:1 },
  { id:66, text:"check for",        type:"VP", ctx:["engineering","quality"],            es:"verificar buscando -> FOR",        diff:2 },
  { id:67, text:"report to",        type:"VP", ctx:["management","o&g"],                es:"reportar a (jerarquico)",          diff:1 },
  { id:68, text:"account for",      type:"VP", ctx:["management","finance"],             es:"explicar / representar %",         diff:2 },
  { id:69, text:"adhere to",        type:"VP", ctx:["hse","o&g","contracts"],            es:"adherirse a estrictamente",        diff:2 },
  { id:70, text:"invest in",        type:"VP", ctx:["o&g","finance"],                    es:"invertir en (coincide)",           diff:1 },
  { id:71, text:"contribute to",    type:"VP", ctx:["daily","projects"],                es:"contribuir a (coincide)",          diff:1 },
  { id:72, text:"object to",        type:"VP", ctx:["meetings","contracts"],             es:"objetar / oponerse a",             diff:2 },
  { id:73, text:"refer to",         type:"VP", ctx:["documentation","communication"],    es:"referirse a (coincide)",           diff:1 },
  { id:74, text:"respond to",       type:"VP", ctx:["communication","hse"],              es:"responder a (coincide)",           diff:1 },
  { id:75, text:"apply for",        type:"VP", ctx:["daily","work"],                     es:"solicitar / postularse -> FOR",    diff:1 },
  { id:76, text:"apologize for",    type:"VP", ctx:["daily","communication"],            es:"disculparse por -> FOR",           diff:1 },
  { id:77, text:"comment on",       type:"VP", ctx:["meetings","documentation"],         es:"comentar sobre -> ON",             diff:1 },
  { id:78, text:"interfere with",   type:"VP", ctx:["engineering","operations"],         es:"interferir con (coincide)",        diff:2 },
  { id:79, text:"succeed in",       type:"VP", ctx:["daily","projects"],                es:"exito en -> IN + -ing",            diff:2 },
  { id:80, text:"cope with",        type:"VP", ctx:["daily","hse"],                      es:"hacer frente a / lidiar",          diff:2 },
  { id:81,  text:"increase in",     type:"NP", ctx:["o&g","finance","reports"],          es:"aumento en (coincide)",            diff:1 },
  { id:82,  text:"solution to",     type:"NP", ctx:["engineering","projects"],           es:"solucion a -> TO (no FOR!)",       diff:1 },
  { id:83,  text:"concern about",   type:"NP", ctx:["hse","projects"],                   es:"preocupacion por -> ABOUT",        diff:1 },
  { id:84,  text:"compliance with", type:"NP", ctx:["hse","contracts","o&g"],            es:"cumplimiento con (coincide)",      diff:1 },
  { id:85,  text:"shortage of",     type:"NP", ctx:["o&g","construction"],               es:"escasez de (coincide)",            diff:1 },
  { id:86,  text:"report on",       type:"NP", ctx:["documentation","projects"],         es:"informe sobre -> ON",              diff:1 },
  { id:87,  text:"approval for",    type:"NP", ctx:["projects","management"],            es:"aprobacion para -> FOR",           diff:1 },
  { id:88,  text:"delay in",        type:"NP", ctx:["construction","projects"],          es:"retraso en (coincide)",            diff:1 },
  { id:89,  text:"agreement on",    type:"NP", ctx:["contracts","meetings"],             es:"acuerdo sobre -> ON",              diff:2 },
  { id:90,  text:"impact on",       type:"NP", ctx:["o&g","environment","engineering"],  es:"impacto sobre -> ON",              diff:1 },
  { id:91,  text:"alternative to",  type:"NP", ctx:["engineering","projects"],           es:"alternativa a -> TO",              diff:1 },
  { id:92,  text:"risk of",         type:"NP", ctx:["hse","o&g"],                        es:"riesgo de (coincide)",             diff:1 },
  { id:93,  text:"adherence to",    type:"NP", ctx:["hse","contracts"],                  es:"adherencia a (coincide)",          diff:2 },
  { id:94,  text:"demand for",      type:"NP", ctx:["o&g","market"],                     es:"demanda de -> FOR",                diff:1 },
  { id:95,  text:"investment in",   type:"NP", ctx:["o&g","finance"],                    es:"inversion en (coincide)",          diff:1 },
  { id:96,  text:"experience in",   type:"NP", ctx:["o&g","engineering"],                es:"experiencia en sector -> IN",      diff:1 },
  { id:97,  text:"lack of",         type:"NP", ctx:["projects","management"],            es:"falta de (coincide)",              diff:1 },
  { id:98,  text:"pressure on",     type:"NP", ctx:["projects","management"],            es:"presion sobre -> ON",              diff:1 },
  { id:99,  text:"basis for",       type:"NP", ctx:["contracts","engineering"],          es:"base para -> FOR",                 diff:2 },
  { id:100, text:"effect on",       type:"NP", ctx:["engineering","environment"],        es:"efecto sobre -> ON",               diff:1 },
  { id:101, text:"advantage of",    type:"NP", ctx:["daily","engineering"],              es:"ventaja de (coincide)",            diff:1 },
  { id:102, text:"access to",       type:"NP", ctx:["daily","hse","systems"],            es:"acceso a (coincide)",              diff:1 },
  { id:103, text:"attitude towards",type:"NP", ctx:["daily","management"],               es:"actitud hacia -> TOWARDS/TO",      diff:2 },
  { id:104, text:"need for",        type:"NP", ctx:["daily","projects"],                es:"necesidad de -> FOR",              diff:1 },
  { id:105, text:"reason for",      type:"NP", ctx:["daily","projects"],                es:"razon para -> FOR",                diff:1 },
  { id:106, text:"progress on",     type:"NP", ctx:["projects","management"],            es:"progreso en -> ON",                diff:2 },
  { id:107, text:"focus on",        type:"NP", ctx:["daily","projects"],                es:"enfoque en -> ON",                 diff:1 },
  { id:108, text:"consequence of",  type:"NP", ctx:["hse","engineering"],                es:"consecuencia de (coincide)",       diff:1 },
  { id:109, text:"reduction in",    type:"NP", ctx:["o&g","finance","hse"],              es:"reduccion en (coincide)",          diff:1 },
  { id:110, text:"emphasis on",     type:"NP", ctx:["daily","management"],               es:"enfasis en -> ON",                 diff:2 },
  { id:111, text:"response to",     type:"NP", ctx:["hse","communication"],              es:"respuesta a (coincide)",           diff:1 },
  { id:112, text:"update on",       type:"NP", ctx:["projects","communication"],         es:"actualizacion sobre -> ON",        diff:1 },
  { id:113, text:"interface with",  type:"NP", ctx:["engineering","systems"],            es:"interfaz con (coincide)",          diff:2 },
  { id:114, text:"objection to",    type:"NP", ctx:["meetings","contracts"],             es:"objecion a (coincide)",            diff:2 },
  { id:115, text:"contribution to", type:"NP", ctx:["projects","daily"],                es:"contribucion a (coincide)",        diff:1 },
  { id:116, text:"interested in",   type:"AP", ctx:["daily"],                            es:"interesado en (coincide)",         diff:1 },
  { id:117, text:"responsible for", type:"AP", ctx:["daily","management"],               es:"responsable DE -> FOR (trampa!)",  diff:1 },
  { id:118, text:"capable of",      type:"AP", ctx:["daily","engineering"],              es:"capaz de (coincide)",              diff:1 },
  { id:119, text:"aware of",        type:"AP", ctx:["hse","daily"],                      es:"consciente de (coincide)",         diff:1 },
  { id:120, text:"similar to",      type:"AP", ctx:["engineering","daily"],              es:"similar a (coincide)",             diff:1 },
  { id:121, text:"different from",  type:"AP", ctx:["daily","engineering"],              es:"diferente DE -> FROM (no than!)",  diff:2 },
  { id:122, text:"excited about",   type:"AP", ctx:["daily"],                            es:"emocionado POR -> ABOUT",          diff:1 },
  { id:123, text:"satisfied with",  type:"AP", ctx:["daily","quality"],                  es:"satisfecho con (coincide)",        diff:1 },
  { id:124, text:"proud of",        type:"AP", ctx:["daily"],                            es:"orgulloso de (coincide)",          diff:1 },
  { id:125, text:"good at",         type:"AP", ctx:["daily","work"],                     es:"bueno EN -> AT (trampa!)",         diff:1 },
  { id:126, text:"compliant with",  type:"AP", ctx:["hse","o&g","contracts"],            es:"conforme con -> WITH",             diff:2 },
  { id:127, text:"consistent with", type:"AP", ctx:["engineering","quality"],            es:"consistente con (coincide)",       diff:2 },
  { id:128, text:"familiar with",   type:"AP", ctx:["daily","engineering"],              es:"familiarizado con (coincide)",     diff:1 },
  { id:129, text:"dependent on",    type:"AP", ctx:["projects","o&g"],                   es:"dependiente DE -> ON (trampa!)",   diff:2 },
  { id:130, text:"superior to",     type:"AP", ctx:["engineering","daily"],              es:"superior a -> TO (no than!)",      diff:2 },
  { id:131, text:"equipped with",   type:"AP", ctx:["o&g","engineering"],                es:"equipado con (coincide)",          diff:1 },
  { id:132, text:"confident in",    type:"AP", ctx:["daily","management"],               es:"confiado EN persona -> IN",        diff:2 },
  { id:133, text:"compatible with", type:"AP", ctx:["engineering","systems"],            es:"compatible con (coincide)",        diff:1 },
  { id:134, text:"concerned about", type:"AP", ctx:["hse","daily"],                      es:"preocupado por -> ABOUT",          diff:1 },
  { id:135, text:"involved in",     type:"AP", ctx:["daily","projects"],                es:"involucrado en (coincide)",        diff:1 },
  { id:136, text:"committed to",    type:"AP", ctx:["projects","management"],            es:"comprometido con -> TO",           diff:2 },
  { id:137, text:"dedicated to",    type:"AP", ctx:["daily","management"],               es:"dedicado a (coincide)",            diff:1 },
  { id:138, text:"based on",        type:"AP", ctx:["engineering","projects"],           es:"basado en -> ON",                  diff:1 },
  { id:139, text:"focused on",      type:"AP", ctx:["daily","projects"],                es:"enfocado en -> ON",                diff:1 },
  { id:140, text:"opposed to",      type:"AP", ctx:["daily","meetings"],                es:"opuesto a (coincide)",             diff:2 },
  { id:141, text:"used to",         type:"AP", ctx:["daily"],                            es:"acostumbrado a (coincide)",        diff:1 },
  { id:142, text:"eligible for",    type:"AP", ctx:["contracts","hr"],                   es:"elegible para -> FOR",             diff:2 },
  { id:143, text:"critical of",     type:"AP", ctx:["daily","management"],               es:"critico CON -> critical OF",       diff:2 },
  { id:144, text:"relevant to",     type:"AP", ctx:["engineering","projects"],           es:"relevante para -> TO",             diff:2 },
  { id:145, text:"prior to",        type:"AP", ctx:["construction","o&g"],               es:"previo a (coincide)",              diff:2 },
  { id:146, text:"subject to",      type:"AP", ctx:["contracts","o&g"],                  es:"sujeto a (coincide)",              diff:2 },
  { id:147, text:"liable for",      type:"AP", ctx:["contracts","legal"],                es:"responsable legal -> FOR",         diff:3 },
  { id:148, text:"inherent in",     type:"AP", ctx:["hse","engineering"],                es:"inherente a -> IN",                diff:3 },
  { id:149, text:"subsequent to",   type:"AP", ctx:["contracts","o&g"],                  es:"posterior a (coincide)",           diff:3 },
  { id:150, text:"detrimental to",  type:"AP", ctx:["hse","o&g"],                        es:"perjudicial para -> TO",           diff:3 },
];

const CATS = [
  { id:"all",   label:"Everything",    sub:"All 150 expressions",                   emoji:"🌐", color:"#6366f1", types:[],                    ctx:[],                                                  diffMin:0 },
  { id:"daily", label:"Daily Life",    sub:"Conversations, work & communication",   emoji:"💬", color:"#22c55e", types:[],                    ctx:["daily","work","communication","meetings"],          diffMin:0 },
  { id:"og",    label:"Oil & Gas",     sub:"Operations, HSE & offshore",           emoji:"⛽", color:"#f59e0b", types:[],                    ctx:["o&g","operations","hse"],                           diffMin:0 },
  { id:"const", label:"Construction",  sub:"Site work & engineering execution",     emoji:"🏗️", color:"#ef4444", types:[],                    ctx:["construction","engineering"],                       diffMin:0 },
  { id:"pm",    label:"Project Mgmt",  sub:"Contracts, planning & documentation",   emoji:"📋", color:"#06b6d4", types:[],                    ctx:["projects","management","contracts","documentation"], diffMin:0 },
  { id:"pv",    label:"Phrasal Verbs", sub:"Give up, carry out, iron out…",        emoji:"🔀", color:"#ec4899", types:["PV"],                ctx:[],                                                  diffMin:0 },
  { id:"preps", label:"Prepositions",  sub:"Verb, Noun & Adj + preposition",        emoji:"🔗", color:"#a78bfa", types:["VP","NP","AP"],      ctx:[],                                                  diffMin:0 },
  { id:"hard",  label:"Hard Mode",     sub:"Difficulty 3/3 — advanced",            emoji:"🔥", color:"#f97316", types:[],                    ctx:[],                                                  diffMin:3 },
];

const TYPE_LABEL = { PV:"Phrasal Verb", VP:"Verb + Prep", NP:"Noun + Prep", AP:"Adj + Prep" };
const TYPE_COLOR = { PV:"#f59e0b", VP:"#38bdf8", NP:"#a78bfa", AP:"#34d399" };
const LOAD_MSGS  = ["Crafting your question...","Adding O&G context...","Calibrating difficulty...","Checking your weak spots...","Consulting the field manual..."];

function getPool(cat) {
  let p = [...BANK];
  if (cat.types.length)  p = p.filter(e => cat.types.includes(e.type));
  if (cat.ctx.length)    p = p.filter(e => e.ctx.some(c => cat.ctx.includes(c)));
  if (cat.diffMin > 0)   p = p.filter(e => e.diff >= cat.diffMin);
  return p.length ? p : [...BANK];
}

function buildSession(perf, sessNum, cat) {
  const p      = getPool(cat);
  const unseen = p.filter(e => !perf[e.id]);
  const weak   = p.filter(e => perf[e.id] && !perf[e.id].mastered)
                  .sort((a,b) => perf[a.id].correct/perf[a.id].attempts - perf[b.id].correct/perf[b.id].attempts);
  const strong = p.filter(e => perf[e.id]?.mastered);
  const size   = sessNum < 3 ? 5 : sessNum < 8 ? 7 : 8;
  const s = [];
  const add = arr => arr.forEach(e => { if (!s.includes(e) && s.length < size) s.push(e); });
  add(unseen.slice(0, Math.ceil(size * .65)));
  add(weak); add(strong.sort(() => Math.random()-.5)); add(p);
  return s.slice(0, size).sort(() => Math.random()-.5);
}

function questionIsClean(sentence, expr) {
  const stripped = sentence.replace(/_{2,}/g, "").toLowerCase();
  if (stripped.includes(expr.text.toLowerCase())) return false;
  if (expr.type !== "PV") {
    const parts = expr.text.toLowerCase().split(" ");
    const re = new RegExp(parts[0] + "\\s+" + parts[parts.length-1] + "\\b", "i");
    if (re.test(stripped)) return false;
  }
  return true;
}

async function callAPI(expr) {
  const isPV = expr.type === "PV";
  const parts = expr.text.split(" ");
  const mainWord = parts[0];
  const lastWord = parts[parts.length-1];
  const prompt = `You are an expert English teacher for Spanish-speaking engineers in oil & gas, construction, and project management. Generate a B2 fill-in-the-blank exercise.

TARGET EXPRESSION: "${expr.text}" (${TYPE_LABEL[expr.type]})
Contexts: ${expr.ctx.join(", ")} | Spanish: ${expr.es} | Difficulty: ${expr.diff}/3

${isPV
? `SENTENCE RULE (PHRASAL VERB): The blank _____ replaces the COMPLETE phrase "${expr.text}". The verb "${mainWord}" must NOT appear in the sentence. Example for "give up": "After months of setbacks, the drilling team decided to _____ the project." OPTIONS: four complete phrasal verbs. Correct: "${expr.text}". Three wrong: similar phrasal verbs.`
: `SENTENCE RULE (PREPOSITION COMBO): The blank _____ replaces ONLY the preposition "${lastWord}". The word "${mainWord}" MUST appear. The preposition "${lastWord}" must NOT appear anywhere — it is the blank. OPTIONS: four prepositions. Correct: "${lastWord}". Three wrong: prepositions Spanish speakers confuse with it.`}

Use professional O&G/engineering terms where natural.
Respond ONLY with single-line JSON, no markdown:
{"sentence":"sentence with _____ blank","opts":["correct","w1","w2","w3"],"ans":"correct","en":"Grammar rule 2 sentences.","es":"Spanish note 2-3 sentences.","tip":"One memorable trick."}
CRITICAL: "ans" must exactly match one of "opts".`;

  // Calls our serverless proxy (/api/chat) which holds the API key securely.
  // The key never travels to the browser.
  const res = await fetch("/api/chat", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:600,messages:[{role:"user",content:prompt}]}),
  });
  if (!res.ok) { const t=await res.text().catch(()=>""); throw new Error(`API ${res.status}: ${t.slice(0,60)}`); }
  const data = await res.json();
  const raw  = (data.content||[]).filter(b=>b.type==="text").map(b=>b.text).join("").trim();
  const clean= raw.replace(/^```[a-z]*\n?/,"").replace(/\n?```$/,"").trim();
  let p; try{p=JSON.parse(clean);}catch{const m=clean.match(/\{[\s\S]*\}/);if(!m)throw new Error("No JSON");p=JSON.parse(m[0]);}
  if(!p.sentence||!Array.isArray(p.opts)||p.opts.length<2||!p.ans) throw new Error("Bad schema");
  if(!p.opts.includes(p.ans)) throw new Error("ans not in opts");
  if(!questionIsClean(p.sentence,expr)) throw new Error("Answer leaked");
  p.opts=[...p.opts].sort(()=>Math.random()-.5);
  return p;
}

function detectMilestone(correct,total,newMastered,improved) {
  const pct=total>0?correct/total:0;
  if(pct===1&&total>=5)       return{type:"perfect",    icon:"🏆",msg:"Perfect score!"};
  if(pct>=.8&&newMastered>=2) return{type:"great",      icon:"🚀",msg:"You're improving!"};
  if(newMastered>=3)          return{type:"mastery",    icon:"⭐",msg:`${newMastered} mastered!`};
  if(pct>=.7&&improved)       return{type:"improving",  icon:"📈",msg:"Score going up!"};
  return null;
}

// ── COMPONENT ──────────────────────────────────────────────────────────────────
export default function App() {
  const [perf,      setPerf]      = useState({});
  const [history,   setHistory]   = useState([]);
  const [totalSess, setTotalSess] = useState(0);
  const [cat,       setCat]       = useState(CATS[0]);
  const [screen,    setScreen]    = useState("home");   // home|focus|loading|question|explain|results|stats
  const [loadMsg,   setLoadMsg]   = useState(LOAD_MSGS[0]);
  const [apiErr,    setApiErr]    = useState(null);
  const [currExpr,  setCurrExpr]  = useState(null);
  const [currQ,     setCurrQ]     = useState(null);
  const [selected,  setSelected]  = useState(null);
  const [endData,   setEndData]   = useState(null);
  const [qKey,      setQKey]      = useState(0);
  const sessRef  = useRef({queue:[],idx:0,results:[],prevMastered:0});
  const msgTimer = useRef(null);

  useEffect(()=>{
    if(screen==="loading"){
      let i=0; msgTimer.current=setInterval(()=>{i=(i+1)%LOAD_MSGS.length;setLoadMsg(LOAD_MSGS[i]);},1800);
    }
    return()=>clearInterval(msgTimer.current);
  },[screen]);

  // persist to localStorage so progress survives refresh
  useEffect(()=>{
    try{const saved=localStorage.getItem("eng_perf");if(saved)setPerf(JSON.parse(saved));}catch{}
    try{const saved=localStorage.getItem("eng_hist");if(saved)setHistory(JSON.parse(saved));}catch{}
    try{const saved=localStorage.getItem("eng_sess");if(saved)setTotalSess(Number(saved));}catch{}
  },[]);
  useEffect(()=>{try{localStorage.setItem("eng_perf",JSON.stringify(perf));}catch{}},[perf]);
  useEffect(()=>{try{localStorage.setItem("eng_hist",JSON.stringify(history));}catch{}},[history]);
  useEffect(()=>{try{localStorage.setItem("eng_sess",String(totalSess));}catch{}},[totalSess]);

  const seen     = Object.keys(perf).length;
  const mastered = Object.values(perf).filter(p=>p.mastered).length;
  const allAtt   = Object.values(perf).reduce((s,p)=>s+p.attempts,0);
  const allCor   = Object.values(perf).reduce((s,p)=>s+p.correct,0);
  const accuracy = allAtt>0?Math.round((allCor/allAtt)*100):0;
  const pctC = p=>p>=80?"#4ade80":p>=60?"#fbbf24":"#f87171";

  const loadQ = useCallback(async(expr)=>{
    clearInterval(msgTimer.current);
    setScreen("loading"); setLoadMsg(LOAD_MSGS[0]);
    setCurrExpr(null); setApiErr(null);
    for(let a=0;a<3;a++){
      try{
        const q=await callAPI(expr);
        setCurrExpr(expr); setCurrQ(q); setSelected(null);
        setQKey(k=>k+1); setScreen("question"); return;
      }catch(e){ if(a===2){setApiErr(e.message);setScreen("home");} }
    }
  },[]);

  const startSession = useCallback(async(newCat)=>{
    const c=newCat||cat; setCat(c); setApiErr(null);
    const prevM=Object.values(perf).filter(p=>p.mastered).length;
    const queue=buildSession(perf,totalSess,c);
    if(!queue.length){setApiErr("No expressions available.");return;}
    sessRef.current={queue,idx:0,results:[],prevMastered:prevM};
    setTotalSess(n=>n+1);
    await loadQ(queue[0]);
  },[cat,perf,totalSess,loadQ]);

  const handleSelect = useCallback((opt)=>{
    if(selected||!currQ||!currExpr) return;
    setSelected(opt);
    const ok=opt===currQ.ans;
    setPerf(prev=>{
      const p=prev[currExpr.id]||{attempts:0,correct:0,streak:0,mastered:false};
      const streak=ok?p.streak+1:0;
      return{...prev,[currExpr.id]:{attempts:p.attempts+1,correct:p.correct+(ok?1:0),streak,mastered:streak>=3}};
    });
    sessRef.current.results.push({expr:currExpr,correct:ok});
    setScreen("explain");
  },[selected,currQ,currExpr]);

  const handleNext = useCallback(async()=>{
    const sess=sessRef.current;
    sess.idx+=1;
    if(sess.idx>=sess.queue.length){
      const results=sess.results;
      const correct=results.filter(r=>r.correct).length;
      const total=results.length;
      setPerf(cur=>{
        const newM=Object.values(cur).filter(p=>p.mastered).length-sess.prevMastered;
        const lastH=history.length>0?history[history.length-1]:null;
        const improved=lastH?(correct/total)>(lastH.correct/lastH.total):false;
        const ms=detectMilestone(correct,total,newM,improved);
        setHistory(h=>[...h,{correct,total,ts:Date.now()}]);
        setEndData({results,correct,total,milestone:ms});
        setScreen("results");
        return cur;
      });
    }else{ await loadQ(sess.queue[sess.idx]); }
  },[history,loadQ]);

  // ── shared mobile wrapper ──────────────────────────────────────────────────
  const MobileShell = ({children, noTab})=>(
    <div style={M.shell}>
      <div style={M.safeTop}/>
      <div style={M.scrollArea}>{children}</div>
      {!noTab && (
        <div style={M.tabBar}>
          {[
            {s:"home",   icon:"⊞", label:"Home"},
            {s:"focus",  icon:"🎯", label:"Focus"},
            {s:"stats",  icon:"📊", label:"Stats"},
          ].map(t=>(
            <button key={t.s} style={{...M.tab,...(screen===t.s?{color:"#f59e0b"}:{})}}
              onClick={()=>setScreen(t.s)}>
              <span style={{fontSize:20,lineHeight:1}}>{t.icon}</span>
              <span style={{fontSize:9,letterSpacing:.5,marginTop:2}}>{t.label}</span>
            </button>
          ))}
        </div>
      )}
      <div style={M.safeBot}/>
    </div>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // HOME TAB
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="home") return (
    <MobileShell>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=IBM+Plex+Mono:wght@400;500&family=Lora:ital@1&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
        button{font-family:inherit;border:none;cursor:pointer}
      `}</style>

      {/* Hero */}
      <div style={M.hero}>
        <div style={M.heroKicker}>⛽ B2 · 150 EXPRESSIONS · ADAPTIVE</div>
        <div style={M.heroTitle}>Industry<br/>English<br/><span style={{color:"#f59e0b",fontStyle:"italic"}}>Mastery</span></div>
      </div>

      {/* Stats strip */}
      <div style={M.statsStrip}>
        {[["Seen",seen,"#e2e8f0"],["Mastered",mastered,"#4ade80"],["Accuracy",accuracy+"%",pctC(accuracy)],["Sessions",totalSess,"#e2e8f0"]].map(([l,v,c])=>(
          <div key={l} style={M.statCell}>
            <span style={{...M.statBig,color:c}}>{v}</span>
            <span style={M.statSml}>{l}</span>
          </div>
        ))}
      </div>

      {apiErr&&<div style={M.errBanner}>⚠️ {apiErr}</div>}

      {/* Active focus card */}
      <div style={{padding:"0 16px 8px"}}>
        <div style={M.sectionLabel}>ACTIVE FOCUS</div>
        <div style={{...M.focusHero, background:`linear-gradient(135deg,${cat.color}22,${cat.color}08)`, borderColor:cat.color+"55"}}>
          <span style={{fontSize:36}}>{cat.emoji}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:18,fontWeight:800,color:"#f8fafc"}}>{cat.label}</div>
            <div style={{fontSize:12,color:cat.color+"bb",marginTop:2}}>{cat.sub}</div>
            <div style={{fontSize:11,color:"#334155",marginTop:4}}>
              {getPool(cat).length} expressions · tap Focus to change
            </div>
          </div>
        </div>
      </div>

      {/* Mastery progress */}
      <div style={{padding:"0 16px 16px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <span style={M.sectionLabel}>MASTERY PROGRESS</span>
          <span style={{fontSize:11,color:"#4ade80",fontFamily:"monospace"}}>{mastered}/150</span>
        </div>
        <div style={M.progressTrack}>
          <div style={{...M.progressFill,width:`${(mastered/150)*100}%`}}/>
        </div>
        <div style={{fontSize:10,color:"#1e3a5f",marginTop:4}}>
          3 correct in a row = mastered · Score 80%+ = improvement detected
        </div>
      </div>

      {/* Recent sessions */}
      {history.length>0&&(
        <div style={{padding:"0 16px 16px"}}>
          <div style={M.sectionLabel}>RECENT SESSIONS</div>
          <div style={M.histRow}>
            {history.slice(-8).map((h,i)=>{
              const p=Math.round((h.correct/h.total)*100);
              return(
                <div key={i} style={M.histCol}>
                  <div style={{...M.histFill,height:`${Math.max(p,4)}%`,background:pctC(p)}}/>
                  <span style={{fontSize:8,color:pctC(p),fontFamily:"monospace"}}>{p}%</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Start CTA */}
      <div style={{padding:"0 16px 24px"}}>
        <button style={{...M.startCTA,background:cat.color}} onClick={()=>startSession(cat)}>
          <span style={{fontSize:28}}>{cat.emoji}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:17,fontWeight:800,color:"#060b14"}}>
              {totalSess===0?"Start Learning":"New Session"}
            </div>
            <div style={{fontSize:11,color:"rgba(0,0,0,.55)",marginTop:2}}>
              {cat.label} · {totalSess<3?5:totalSess<8?7:8} AI-generated questions
            </div>
          </div>
          <span style={{fontSize:22,color:"rgba(0,0,0,.4)"}}>▶</span>
        </button>
      </div>
    </MobileShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // FOCUS TAB — 8 category cards
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="focus") return (
    <MobileShell>
      <div style={{padding:"16px 16px 8px"}}>
        <div style={M.pageTitle}>Choose Focus</div>
        <div style={{fontSize:12,color:"#334155",marginBottom:16}}>Tap a card to select · Tap Start to begin</div>
      </div>
      <div style={M.catGrid}>
        {CATS.map(c=>{
          const p=getPool(c);
          const seenC=p.filter(e=>perf[e.id]).length;
          const mastC=p.filter(e=>perf[e.id]?.mastered).length;
          const pBar=p.length>0?Math.round((seenC/p.length)*100):0;
          const active=cat.id===c.id;
          return(
            <div key={c.id}
              onClick={()=>{setCat(c);}}
              style={{...M.catCard,
                borderTopColor:c.color, borderTopWidth:3,
                background:active?"#0d1828":"#0a0f1a",
                borderColor:active?c.color:"#1a2535",
                boxShadow:active?`0 0 0 1px ${c.color}44`:"none",
              }}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                <span style={{fontSize:28}}>{c.emoji}</span>
                {active
                  ?<span style={{fontSize:9,fontWeight:700,color:c.color,background:c.color+"15",border:`1px solid ${c.color}44`,borderRadius:20,padding:"2px 7px"}}>ACTIVE</span>
                  :<span style={{fontSize:9,color:"#1e3a5f",fontFamily:"monospace"}}>{p.length}</span>
                }
              </div>
              <div style={{fontSize:14,fontWeight:700,color:active?c.color:"#f1f5f9",marginBottom:3}}>{c.label}</div>
              <div style={{fontSize:10,color:"#334155",lineHeight:1.4,marginBottom:10,minHeight:28}}>{c.sub}</div>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                <span style={{fontSize:9,color:"#1e3a5f",fontFamily:"monospace"}}>{p.length} expressions</span>
                {mastC>0&&<span style={{fontSize:9,color:"#4ade80"}}>⭐ {mastC}</span>}
              </div>
              <div style={{height:3,background:"#111d2e",borderRadius:2}}>
                <div style={{height:"100%",borderRadius:2,width:`${pBar}%`,background:pBar>0?c.color:"transparent"}}/>
              </div>
              {seenC>0&&<div style={{fontSize:8,color:"#1e3a5f",marginTop:3,fontFamily:"monospace"}}>{seenC}/{p.length} seen</div>}
            </div>
          );
        })}
      </div>
      <div style={{padding:"12px 16px 24px"}}>
        <button style={{...M.startCTA,background:cat.color}} onClick={()=>startSession(cat)}>
          <span style={{fontSize:24}}>{cat.emoji}</span>
          <div style={{flex:1}}>
            <div style={{fontSize:16,fontWeight:800,color:"#060b14"}}>Start — {cat.label}</div>
            <div style={{fontSize:11,color:"rgba(0,0,0,.5)",marginTop:1}}>
              {totalSess<3?5:totalSess<8?7:8} AI-generated questions
            </div>
          </div>
          <span style={{fontSize:20,color:"rgba(0,0,0,.4)"}}>▶</span>
        </button>
      </div>
    </MobileShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // STATS TAB
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="stats") return (
    <MobileShell>
      <div style={{padding:"16px 16px 0"}}>
        <div style={M.pageTitle}>Your Progress</div>
      </div>
      <div style={{padding:"12px 16px"}}>
        {/* Big stats */}
        <div style={M.bigStatsGrid}>
          {[["🎯","Accuracy",accuracy+"%",pctC(accuracy)],["⭐","Mastered",mastered,"#4ade80"],["👁️","Seen",seen,"#e2e8f0"],["🔁","Sessions",totalSess,"#f59e0b"]].map(([ic,l,v,c])=>(
            <div key={l} style={M.bigStat}>
              <span style={{fontSize:24,marginBottom:4}}>{ic}</span>
              <span style={{...M.statBig,color:c,fontSize:28}}>{v}</span>
              <span style={{fontSize:10,color:"#334155",marginTop:2}}>{l}</span>
            </div>
          ))}
        </div>
        {/* Mastery bar */}
        <div style={M.statsCard}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontSize:12,color:"#64748b",letterSpacing:1}}>MASTERY</span>
            <span style={{fontSize:12,color:"#4ade80",fontFamily:"monospace"}}>{mastered} / 150</span>
          </div>
          <div style={{height:8,background:"#111d2e",borderRadius:4}}>
            <div style={{height:"100%",borderRadius:4,width:`${(mastered/150)*100}%`,
              background:"linear-gradient(90deg,#22c55e,#4ade80)",transition:"width .5s"}}/>
          </div>
          <div style={{fontSize:10,color:"#1e3a5f",marginTop:6}}>
            Master = 3 correct in a row. Keep going!
          </div>
        </div>
        {/* Per-category breakdown */}
        <div style={M.statsCard}>
          <div style={{fontSize:12,color:"#64748b",letterSpacing:1,marginBottom:12}}>BY CATEGORY</div>
          {CATS.map(c=>{
            const p=getPool(c);
            const seenC=p.filter(e=>perf[e.id]).length;
            const mastC=p.filter(e=>perf[e.id]?.mastered).length;
            const pBar=p.length>0?Math.round((seenC/p.length)*100):0;
            return(
              <div key={c.id} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{fontSize:12,color:"#94a3b8"}}>{c.emoji} {c.label}</span>
                  <span style={{fontSize:10,color:"#334155",fontFamily:"monospace"}}>
                    {mastC} mastered · {seenC}/{p.length}
                  </span>
                </div>
                <div style={{height:4,background:"#111d2e",borderRadius:2}}>
                  <div style={{height:"100%",borderRadius:2,width:`${pBar}%`,background:c.color}}/>
                </div>
              </div>
            );
          })}
        </div>
        {/* History chart */}
        {history.length>0&&(
          <div style={M.statsCard}>
            <div style={{fontSize:12,color:"#64748b",letterSpacing:1,marginBottom:10}}>SESSION HISTORY</div>
            <div style={{display:"flex",gap:6,alignItems:"flex-end",height:64}}>
              {history.slice(-12).map((h,i)=>{
                const p=Math.round((h.correct/h.total)*100);
                return(
                  <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",gap:3}}>
                    <div style={{width:"100%",borderRadius:2,height:`${Math.max(p,4)}%`,background:pctC(p),minHeight:3}}/>
                    <span style={{fontSize:7,color:pctC(p),fontFamily:"monospace"}}>{p}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {/* Reset */}
        <button style={{...M.ghostBtn,marginBottom:32}} onClick={()=>{if(window.confirm("Reset all progress?")){setPerf({});setHistory([]);setTotalSess(0);try{localStorage.removeItem("eng_perf");localStorage.removeItem("eng_hist");localStorage.removeItem("eng_sess");}catch{}}}}>
          Reset Progress
        </button>
      </div>
    </MobileShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // LOADING
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="loading") return (
    <MobileShell noTab>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes pulse{0%,100%{opacity:.25}50%{opacity:1}}`}</style>
      <div style={M.fullCenter}>
        <div style={M.spinner}/>
        <p style={{fontSize:14,color:"#475569",animation:"pulse 2s ease infinite",marginTop:20,letterSpacing:1}}>
          {loadMsg}
        </p>
        <p style={{fontSize:10,color:"#1e3a5f",marginTop:8,fontFamily:"monospace"}}>
          Question {(sessRef.current.idx||0)+1} / {sessRef.current.queue.length||"?"}
        </p>
      </div>
    </MobileShell>
  );

  // ══════════════════════════════════════════════════════════════════════════
  // QUESTION — zero hints
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="question"){
    if(!currQ||!currExpr) return <MobileShell noTab><div style={M.fullCenter}><p style={{color:"#f87171"}}>Loading...</p></div></MobileShell>;
    const sess=sessRef.current;
    const prog=sess.queue.length>0?((sess.idx+1)/sess.queue.length)*100:0;
    return(
      <MobileShell noTab key={qKey}>
        {/* Top bar */}
        <div style={M.qTopBar}>
          <button style={M.qBackBtn} onClick={()=>setScreen("home")}>✕</button>
          <div style={M.qProgTrack}>
            <div style={{...M.qProgFill,width:`${prog}%`}}/>
          </div>
          <span style={{fontSize:11,color:"#475569",fontFamily:"monospace",minWidth:32,textAlign:"right"}}>
            {sess.idx+1}/{sess.queue.length}
          </span>
        </div>

        {/* Dot indicators */}
        <div style={M.dotRow}>
          {sess.queue.map((_,i)=>(
            <div key={i} style={{...M.qDot,
              background:i<sess.idx?"#4ade80":i===sess.idx?"#e2e8f0":"#1e3a5f",
              transform:i===sess.idx?"scale(1.3)":"scale(1)",
            }}/>
          ))}
        </div>

        {/* Question */}
        <div style={M.qBody}>
          <div style={M.qLabel}>Fill in the blank</div>
          <p style={M.qSentence}>{currQ.sentence}</p>
        </div>

        {/* Options — large touch targets */}
        <div style={M.optList}>
          {currQ.opts.map(o=>(
            <button key={o} style={M.optBtn} onClick={()=>handleSelect(o)}>{o}</button>
          ))}
        </div>
      </MobileShell>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // EXPLANATION — revealed after answering
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="explain"){
    if(!currQ||!currExpr) return <MobileShell noTab><div style={M.fullCenter}><p style={{color:"#f87171"}}>Error</p></div></MobileShell>;
    const ok=selected===currQ.ans;
    const acc=TYPE_COLOR[currExpr.type]||"#f59e0b";
    const sess=sessRef.current;
    return(
      <MobileShell noTab>
        {/* Result header */}
        <div style={{...M.resultHeader,background:ok?"#052e16":"#450a0a"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:8}}>
            <span style={{fontSize:32}}>{ok?"✅":"❌"}</span>
            <div>
              <div style={{fontSize:18,fontWeight:800,color:"#f8fafc"}}>{ok?"Correct!":"Incorrect"}</div>
              {!ok&&<div style={{fontSize:13,color:"#94a3b8",marginTop:1}}>Answer: <strong style={{color:"#f1f5f9"}}>"{currQ.ans}"</strong></div>}
            </div>
            {/* Expression revealed only here */}
            <div style={{marginLeft:"auto",textAlign:"right"}}>
              <div style={{fontSize:13,fontWeight:700,color:acc,fontFamily:"monospace"}}>{currExpr.text}</div>
              <div style={{fontSize:9,color:acc+"88",marginTop:1}}>{TYPE_LABEL[currExpr.type]}</div>
            </div>
          </div>
          {/* Dot row */}
          <div style={{...M.dotRow,padding:0}}>
            {sess.queue.map((_,i)=>(
              <div key={i} style={{...M.qDot,
                background:i<sess.idx?"#4ade80":i===sess.idx?(ok?"#4ade80":"#f87171"):"#1e3a5f"
              }}/>
            ))}
          </div>
        </div>

        {/* Explanation blocks */}
        <div style={{padding:"0 16px 16px"}}>
          <div style={M.expBlock}>
            <div style={M.expTag}>🇬🇧 EXPLANATION</div>
            <p style={M.expText}>{currQ.en||"—"}</p>
          </div>
          <div style={M.expBlock}>
            <div style={M.expTag}>🇪🇸 PARA HISPANOHABLANTES</div>
            <p style={M.expText}>{currQ.es||"—"}</p>
          </div>
          <div style={M.tipBlock}>
            <p style={M.tipText}>{currQ.tip||"—"}</p>
          </div>
        </div>

        {/* Sticky next button */}
        <div style={M.stickyNext}>
          <button style={{...M.nextBtn,background:acc}} onClick={handleNext}>
            {sess.idx+1>=sess.queue.length?"See Results →":"Next Question →"}
          </button>
        </div>
      </MobileShell>
    );
  }

  // ══════════════════════════════════════════════════════════════════════════
  // RESULTS
  // ══════════════════════════════════════════════════════════════════════════
  if(screen==="results"&&endData){
    const{results,correct,total,milestone}=endData;
    const pct=total>0?Math.round((correct/total)*100):0;
    const medal=pct===100?"🏆":pct>=80?"🥇":pct>=60?"🥈":"📚";
    return(
      <MobileShell noTab>
        <div style={{padding:"24px 16px 16px",textAlign:"center"}}>
          {milestone&&(
            <div style={M.msBanner}>
              {milestone.icon} <strong>{milestone.msg}</strong>
            </div>
          )}
          <div style={{fontSize:56,marginBottom:8}}>{medal}</div>
          <div style={{fontSize:26,fontWeight:800,color:"#f8fafc",marginBottom:4}}>
            {pct===100?"Perfect!":pct>=80?"Excellent!":pct>=60?"Good work!":"Keep going!"}
          </div>
          <div style={{...M.bigCircle,borderColor:pctC(pct)}}>
            <span style={{...M.circleNum,color:pctC(pct)}}>{correct}</span>
            <span style={{fontSize:16,color:"#334155"}}>/{total}</span>
          </div>
          <div style={{fontSize:24,fontWeight:700,color:pctC(pct),marginTop:8}}>{pct}%</div>
        </div>

        {/* Per-question dots */}
        <div style={{padding:"0 16px 16px"}}>
          <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap",padding:"8px 0"}}>
            {results.map((r,i)=>(
              <div key={i} style={{textAlign:"center"}}>
                <div style={{width:12,height:12,borderRadius:"50%",background:r.correct?"#4ade80":"#f87171",margin:"0 auto"}}/>
                <div style={{fontSize:7,color:"#1e3a5f",marginTop:3,fontFamily:"monospace",maxWidth:36,overflow:"hidden",whiteSpace:"nowrap"}}>{r.expr?.text}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Session stats row */}
        <div style={{...M.statsCard,margin:"0 16px 16px"}}>
          <div style={{display:"flex",justifyContent:"space-around"}}>
            <div style={{textAlign:"center"}}><div style={{fontSize:20,fontWeight:700,color:"#4ade80"}}>{mastered}</div><div style={{fontSize:10,color:"#475569"}}>Mastered</div></div>
            <div style={{textAlign:"center"}}><div style={{...M.statBig,color:pctC(accuracy),fontSize:20}}>{accuracy}%</div><div style={{fontSize:10,color:"#475569"}}>All-time</div></div>
            <div style={{textAlign:"center"}}><div style={{fontSize:20,fontWeight:700,color:"#f59e0b"}}>{totalSess}</div><div style={{fontSize:10,color:"#475569"}}>Sessions</div></div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{padding:"0 16px 32px",display:"flex",flexDirection:"column",gap:10}}>
          <button style={{...M.nextBtn,background:cat.color}} onClick={()=>startSession(cat)}>
            ▶ New Session — {cat.emoji} {cat.label}
          </button>
          <button style={{...M.ghostBtn}} onClick={()=>setScreen("focus")}>
            🎯 Change Focus
          </button>
          <button style={{...M.ghostBtn}} onClick={()=>setScreen("home")}>
            ⊞ Dashboard
          </button>
        </div>
      </MobileShell>
    );
  }

  return <MobileShell><div style={M.fullCenter}><p style={{color:"#475569"}}>Loading…</p></div></MobileShell>;
}

// ── MOBILE STYLES ─────────────────────────────────────────────────────────────
const M = {
  // Shell
  shell:       {display:"flex",flexDirection:"column",height:"100vh",background:"#060b14",color:"#e2e8f0",fontFamily:"'Syne','Segoe UI',sans-serif",overflow:"hidden",maxWidth:430,margin:"0 auto",position:"relative"},
  safeTop:     {height:"env(safe-area-inset-top, 12px)",background:"#060b14",flexShrink:0},
  safeBot:     {height:"env(safe-area-inset-bottom, 8px)",background:"#0a0f1a",flexShrink:0},
  scrollArea:  {flex:1,overflowY:"auto",overflowX:"hidden",WebkitOverflowScrolling:"touch"},
  // Bottom tab bar
  tabBar:      {display:"flex",background:"#0a0f1a",borderTop:"1px solid #111d2e",flexShrink:0},
  tab:         {flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"10px 0",color:"#334155",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",minHeight:56,transition:"color .15s"},
  // Home
  hero:        {padding:"20px 16px 12px"},
  heroKicker:  {fontSize:9,letterSpacing:3,color:"#1e3a5f",marginBottom:8},
  heroTitle:   {fontSize:40,fontWeight:800,lineHeight:1.05,color:"#f8fafc"},
  statsStrip:  {display:"grid",gridTemplateColumns:"repeat(4,1fr)",background:"#0d1520",borderTop:"1px solid #111d2e",borderBottom:"1px solid #111d2e",margin:"12px 0"},
  statCell:    {padding:"12px 4px",textAlign:"center"},
  statBig:     {display:"block",fontFamily:"'IBM Plex Mono',monospace",fontSize:18,fontWeight:500},
  statSml:     {display:"block",fontSize:8,letterSpacing:2,color:"#334155",marginTop:2},
  sectionLabel:{fontSize:9,letterSpacing:3,color:"#1e3a5f",marginBottom:8},
  focusHero:   {borderRadius:16,padding:"16px",border:"1px solid",display:"flex",alignItems:"center",gap:14,marginBottom:0},
  progressTrack:{height:6,background:"#0d1520",border:"1px solid #111d2e",borderRadius:3,overflow:"hidden"},
  progressFill:{height:"100%",background:"linear-gradient(90deg,#1d4ed8,#4ade80)",borderRadius:3,transition:"width .5s"},
  histRow:     {display:"flex",gap:5,alignItems:"flex-end",height:48,background:"#0d1520",border:"1px solid #111d2e",borderRadius:8,padding:"6px 10px"},
  histCol:     {flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",gap:2},
  histFill:    {width:"100%",borderRadius:1,minHeight:2},
  startCTA:    {width:"100%",borderRadius:14,padding:"16px 20px",display:"flex",alignItems:"center",gap:14,border:"none",cursor:"pointer",transition:"all .15s",WebkitTapHighlightColor:"transparent"},
  errBanner:   {margin:"0 16px 12px",background:"#450a0a",border:"1px solid #7f1d1d",borderRadius:8,padding:"10px 14px",fontSize:13,color:"#fca5a5",lineHeight:1.5},
  // Focus page
  pageTitle:   {fontSize:24,fontWeight:800,color:"#f8fafc",marginBottom:4},
  catGrid:     {display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,padding:"0 16px 8px"},
  catCard:     {borderRadius:12,padding:"14px",border:"1px solid",borderTopWidth:3,userSelect:"none",cursor:"pointer",transition:"border-color .18s,background .18s",WebkitTapHighlightColor:"transparent"},
  // Stats
  bigStatsGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12},
  bigStat:     {background:"#0d1520",border:"1px solid #111d2e",borderRadius:12,padding:"16px 12px",display:"flex",flexDirection:"column",alignItems:"center"},
  statsCard:   {background:"#0d1520",border:"1px solid #111d2e",borderRadius:12,padding:"16px",marginBottom:10},
  ghostBtn:    {width:"100%",background:"transparent",border:"1px solid #1e293b",borderRadius:12,padding:"14px",color:"#475569",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"},
  // Loading
  fullCenter:  {display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"60vh",gap:12},
  spinner:     {width:48,height:48,borderRadius:"50%",border:"3px solid #1e293b",borderTopColor:"#f59e0b",animation:"spin 1s linear infinite"},
  // Question
  qTopBar:     {display:"flex",alignItems:"center",gap:10,padding:"12px 16px 8px"},
  qBackBtn:    {fontSize:16,color:"#475569",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",padding:"4px 8px",borderRadius:8},
  qProgTrack:  {flex:1,height:4,background:"#1e293b",borderRadius:2,overflow:"hidden"},
  qProgFill:   {height:"100%",background:"#f59e0b",borderRadius:2,transition:"width .3s"},
  dotRow:      {display:"flex",gap:5,justifyContent:"center",padding:"4px 16px 8px",flexWrap:"wrap"},
  qDot:        {width:8,height:8,borderRadius:"50%",transition:"all .2s",flexShrink:0},
  qBody:       {padding:"12px 16px 4px"},
  qLabel:      {fontSize:9,letterSpacing:3,color:"#334155",textTransform:"uppercase",marginBottom:12},
  qSentence:   {fontFamily:"'Lora',Georgia,serif",fontSize:20,lineHeight:1.8,color:"#f1f5f9",fontStyle:"italic"},
  optList:     {display:"flex",flexDirection:"column",gap:10,padding:"16px 16px 0"},
  optBtn:      {background:"#0f1929",border:"1px solid #1e293b",borderRadius:12,padding:"18px 20px",color:"#94a3b8",fontSize:17,fontFamily:"'IBM Plex Mono',monospace",textAlign:"left",width:"100%",cursor:"pointer",minHeight:56,WebkitTapHighlightColor:"transparent"},
  // Explanation
  resultHeader:{padding:"20px 16px 14px"},
  expBlock:    {marginBottom:14},
  expTag:      {fontSize:9,letterSpacing:2,color:"#334155",marginBottom:6},
  expText:     {fontSize:13,lineHeight:1.8,color:"#64748b",margin:0},
  tipBlock:    {background:"#061810",border:"1px solid #064e3b",borderRadius:10,padding:"14px",marginBottom:8},
  tipText:     {fontSize:13,color:"#34d399",lineHeight:1.7,margin:0},
  stickyNext:  {position:"sticky",bottom:0,padding:"10px 16px 16px",background:"linear-gradient(to top,#060b14 80%,transparent)"},
  nextBtn:     {width:"100%",padding:"16px",border:"none",borderRadius:12,fontSize:16,fontWeight:700,color:"#060b14",cursor:"pointer",fontFamily:"inherit"},
  // Results
  msBanner:    {background:"linear-gradient(135deg,#1a2e05,#0a2118)",border:"1px solid #15803d",borderRadius:10,padding:"10px 14px",fontSize:13,color:"#86efac",lineHeight:1.5,marginBottom:16,display:"inline-block"},
  bigCircle:   {width:110,height:110,borderRadius:"50%",border:"3px solid",background:"#0d1520",display:"inline-flex",alignItems:"baseline",justifyContent:"center",margin:"12px auto 0"},
  circleNum:   {fontSize:40,fontWeight:700,fontFamily:"'IBM Plex Mono',monospace"},
};
