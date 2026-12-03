import { lessons } from "./exam.js";
import { coachIntroduction, hasPhrase, missingTopics, normalize, respellWords, speechWords, wordMeaning } from "./feedback.js";
import { lessonAudio } from "./lesson-audio.js";

const icons = {
  user: '<circle cx="12" cy="8" r="3"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16"/>',
  tools: '<path d="M14 6a4 4 0 0 1 5.4-3.7l-2.8 2.8 2.3 2.3 2.8-2.8a4 4 0 0 1-5.9 5l-8.7 9a2 2 0 1 1-2.8-2.8l9.1-8.7A4 4 0 0 1 14 6Z"/>',
  team: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-16a3 3 0 1 1 0 6m4 10v-2a4 4 0 0 0-3-4"/>',
  hardware: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h.01M11 10h.01M15 10h.01M17 14h.01M7 14h6"/>',
  future: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  book: '<path d="M12 6a5 5 0 0 0-4-2H3v15h5a5 5 0 0 1 4 2 5 5 0 0 1 4-2h5V4h-5a5 5 0 0 0-4 2v15"/>',
  exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2m-6 6h6m-6 4h6m-6 4h3"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-3 0h6"/>',
  speaker: '<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  slow: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5h3"/>',
  pause: '<path d="M9 5v14m6-14v14"/>',
  play: '<path d="m8 5 12 7-12 7V5Z"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1"/><path d="m21 15-5-5L6 20"/>',
  eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01"/>',
  sound: '<path d="M3 10v4m4-7v10m5-13v16m5-13v10m4-7v4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
};

const $ = (id) => document.getElementById(id);
const recognitionType = window.SpeechRecognition || window.webkitSpeechRecognition;
const synthesis = window.speechSynthesis;
const teacherRate = .86;
const slowRate = .71;
const progressKey = "ingles-en-voz-progress-v1";
const voiceCard = document.querySelector(".voice-card");
const questionCard = document.querySelector(".question-card");
const lessonArea = document.querySelector(".lesson-area");
const studyPanel = document.querySelector(".study-panel");
const interview = $("entrevista");
const interviewVideo = $("interview-video");
const translationHeaders = ["En inglés", "Pronunciación", "En español"];
const translatorOptions = { sourceLanguage: "en", targetLanguage: "es" };
let translator;
let translatorRequest;
let lessonIndex = 0;
let turnIndex = 0;
let examMode = false;
let modelVisible = true;
let activeTarget;
let session;
let playback;
let interviewReturnHash = "";
const completed = new Set();
const voiceCommands = new Set(["repeat question", "next question", "show answer", "speak slowly"]);

try {
  const saved = JSON.parse(localStorage.getItem(progressKey) || "[]");
  if (Array.isArray(saved)) saved.filter((index) => Number.isInteger(index) && lessons[index]).forEach((index) => completed.add(index));
} catch {
  // Storage may be unavailable without affecting the study session.
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function drawIcon(node, name) {
  node.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[name] + "</svg>";
}

function icon(name, className) {
  const node = element("span", className);
  node.dataset.icon = name;
  drawIcon(node, name);
  return node;
}

function audioButton(text) {
  const button = element("button", "text-audio");
  button.type = "button";
  button.append(icon("speaker"));
  button.setAttribute("aria-label", "Escuchar: " + text);
  button.addEventListener("click", () => speak(text));
  return button;
}

function translationTable(rows, { audio = false, practice = false } = {}) {
  const frame = element("div", "table-frame");
  const table = element("table", "translation");
  const head = table.createTHead().insertRow();
  for (const label of translationHeaders) {
    const heading = element("th", "", label);
    heading.scope = "col";
    head.append(heading);
  }
  const body = table.createTBody();
  for (const [english, phonetic, spanish, tip] of rows) {
    const row = body.insertRow();
    const englishCell = row.insertCell();
    englishCell.append(element("span", "", english));
    englishCell.lang = "en-US";
    if (audio) {
      englishCell.append(document.createElement("br"), audioButton(english));
    }
    const phoneticCell = row.insertCell();
    phoneticCell.textContent = phonetic;
    row.insertCell().textContent = spanish;
    if (tip) phoneticCell.append(element("span", "target-tip", tip));
    if (practice) {
      const button = element("button", "target-action", "Repetir con micrófono");
      button.type = "button";
      button.addEventListener("click", () => {
        activeTarget = [english, phonetic, spanish, tip];
        updateVoice();
        $("speak-answer").focus();
        startListening();
      });
      phoneticCell.append(button);
    }
  }
  frame.append(table);
  return frame;
}

function updateProgress() {
  $("progress").value = completed.size;
  $("progress-count").textContent = completed.size + " de " + lessons.length;
  for (const button of $("lessons").querySelectorAll("[data-lesson]")) {
    const index = Number(button.dataset.lesson);
    const done = completed.has(index);
    button.querySelector(".lesson-done").hidden = !done;
    if (index === lessonIndex) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
    button.setAttribute("aria-label", lessons[index].title + (done ? ", practicada" : ""));
  }
}

function makeNavigation() {
  for (const [index, lesson] of lessons.entries()) {
    if (index === 5) $("lessons").append(element("p", "extra-heading", "Preguntas extra"));
    const button = element("button", "lesson-link");
    button.type = "button";
    button.dataset.lesson = index;
    const label = element("span");
    const order = lesson.extra ? "Extra " + (index - 4) : "Pregunta " + (index + 1);
    label.append(element("strong", "", lesson.title), element("span", "lesson-order", order));
    button.append(icon(lesson.icon, "lesson-icon"), label, icon("check", "lesson-done"));
    button.addEventListener("click", () => selectLesson(index, { speakOut: examMode || Boolean(lesson.turns), reveal: true }));
    $("lessons").append(button);
  }
}

function updateModel() {
  $("model-wrap").hidden = !modelVisible;
  $("speak-model").hidden = !modelVisible;
  $("toggle-model").hidden = modelVisible;
  $("toggle-model").setAttribute("aria-expanded", String(modelVisible));
  $("targets").hidden = !modelVisible;
}

function showModel() {
  modelVisible = true;
  updateModel();
}

function currentExercise() {
  const lesson = lessons[lessonIndex];
  return lesson.turns?.[turnIndex] || lesson;
}

function measureStudyPanel() {
  const offset = Math.round(lessonArea.getBoundingClientRect().top + window.scrollY);
  studyPanel.style.setProperty("--study-offset", offset + "px");
  voiceCard.style.setProperty("--study-height", studyPanel.offsetHeight + "px");
}

function renderQuestionSteps(turns) {
  const steps = $("question-steps");
  steps.replaceChildren();
  steps.hidden = !turns;
  for (const [index, turn] of (turns || []).entries()) {
    const button = element("button", "button outline", turn.title);
    button.type = "button";
    if (index === turnIndex) button.setAttribute("aria-current", "step");
    button.addEventListener("click", () => {
      if (index === turnIndex) {
        speak(turn.question[0]);
        return;
      }
      selectLesson(lessonIndex, { turn: index, speakOut: true });
      steps.children[index].focus({ preventScroll: true });
    });
    steps.append(button);
  }
}

function renderLesson() {
  const lesson = lessons[lessonIndex];
  const exercise = currentExercise();
  const number = lesson.extra ? "Pregunta extra " + (lessonIndex - 4) + " de 2" : "Pregunta " + (lessonIndex + 1) + " de 5";
  $("question-number").textContent = lesson.turns ? number + " · " + (turnIndex + 1) + " de " + lesson.turns.length : number;
  $("lesson-focus").textContent = lesson.focus;
  renderQuestionSteps(lesson.turns);
  $("question-content").replaceChildren(translationTable([exercise.question]));
  $("model-content").replaceChildren(translationTable(exercise.model, { audio: true }));
  $("model-wrap").scrollTop = 0;
  $("target-content").replaceChildren(translationTable(exercise.targets, { audio: true, practice: true }));
  $("question-overview").hidden = !lesson.turns;
  $("question-overview").open = false;
  $("overview-content").replaceChildren(...(lesson.turns ? [translationTable([lesson.question], { audio: true })] : []));
  $("picture").hidden = !lesson.picture;
  if (lesson.picture) {
    const [source, title] = lesson.picture;
    if ($("picture-img").getAttribute("src") !== source) {
      $("picture").open = !lesson.turns;
      $("picture-title").textContent = title;
      $("picture-img").src = source;
      $("picture-img").alt = title;
    }
  } else {
    $("picture-img").removeAttribute("src");
  }
  $("targets").open = false;
  $("previous").disabled = lessonIndex === 0;
  $("next").textContent = lessonIndex === lessons.length - 1 ? "Volver a la primera" : "Siguiente pregunta";
  updateModel();
  updateProgress();
  updateVoice();
}

function selectLesson(index, { turn = 0, speakOut = false, reveal = false } = {}) {
  if (!lessons[index]) return;
  cancelListening();
  stopSpeaking();
  lessonIndex = index;
  turnIndex = lessons[index].turns?.[turn] ? turn : 0;
  activeTarget = undefined;
  modelVisible = !examMode;
  clearTranscript();
  $("feedback").hidden = true;
  $("feedback").replaceChildren();
  setStatus();
  renderLesson();
  const turnHash = turnIndex ? "-" + (turnIndex + 1) : "";
  history.replaceState(null, "", "#pregunta-" + (index + 1) + turnHash);
  if (reveal && (window.matchMedia("(max-width: 740px)").matches || questionCard.getBoundingClientRect().top < 0)) {
    questionCard.scrollIntoView({ block: "start" });
  }
  if (speakOut) speak(currentExercise().question[0]);
}

function setMode(simulation) {
  if (examMode === simulation) return;
  examMode = simulation;
  $("exam-mode").setAttribute("aria-pressed", String(examMode));
  $("guided-mode").setAttribute("aria-pressed", String(!examMode));
  selectLesson(lessonIndex, { turn: turnIndex, speakOut: examMode });
}

function setStatus(text, error = false) {
  $("status").hidden = !text;
  $("status").dataset.error = String(error);
  $("status").textContent = text || "";
}

function updateVoice() {
  const listening = Boolean(session);
  voiceCard.dataset.state = listening ? "listening" : "idle";
  $("voice-hint").textContent = activeTarget ? "Decí en inglés: " + activeTarget[0] : "Respondé en inglés con el micrófono.";
  const button = $("speak-answer");
  const label = session?.stopping ? "Procesando…" : listening ? "Terminar respuesta" : activeTarget ? "Repetir palabra" : "Responder por voz";
  button.replaceChildren(icon(listening ? "stop" : "mic"), element("span", "", label));
  button.disabled = Boolean(session?.stopping);
  let clearTarget = $("clear-target");
  if (activeTarget && !clearTarget) {
    clearTarget = element("button", "target-action", "Volver a la pregunta");
    clearTarget.type = "button";
    clearTarget.id = "clear-target";
    clearTarget.addEventListener("click", () => {
      cancelListening();
      activeTarget = undefined;
      setStatus();
      updateVoice();
    });
    $("voice-hint").after(clearTarget);
  }
  if (clearTarget) clearTarget.hidden = !activeTarget;
}

function updatePlayback(origin) {
  const button = $("toggle-playback");
  questionCard.classList.toggle("speaking", Boolean(playback && !playback.paused));
  if (!playback && document.activeElement === button) {
    const previous = origin?.isConnected && origin.matches("button:not(:disabled)") && !origin.closest("[hidden]") ? origin : $("speak-question");
    previous.focus({ preventScroll: true });
  }
  button.hidden = !playback;
  if (!playback) return;
  const iconName = playback.paused ? "play" : "pause";
  drawIcon(button.querySelector("[data-icon]"), iconName);
  $("playback-label").textContent = playback.paused ? "Reproducir" : "Pausar";
}

function togglePlayback() {
  if (!playback) return;
  playback.paused = !playback.paused;
  updatePlayback();
  if (playback.paused) playback.pause();
  else playback.play();
}

function stopSpeaking() {
  if (!playback) return;
  const current = playback;
  playback = undefined;
  current.stop();
  updatePlayback(current.origin);
}

function showInterview(autoplay = false) {
  if (interview.open) return;
  cancelListening();
  stopSpeaking();
  if (location.hash !== "#entrevista") {
    interviewReturnHash = location.hash;
    history.replaceState(null, "", "#entrevista");
  }
  interview.showModal();
  if (autoplay) interviewVideo.play().catch(() => {});
}

function speak(text, { rate = teacherRate, lang = "en-US" } = {}) {
  cancelListening();
  stopSpeaking();
  const current = { origin: document.activeElement, paused: false };
  playback = current;
  updatePlayback();
  function finish(error) {
    if (playback !== current) return;
    playback = undefined;
    updatePlayback(current.origin);
    if (error) setStatus("No se pudo reproducir el audio. Volvé a tocar Escuchar para reintentar.", true);
  }
  function speakWithBrowser() {
    if (!synthesis || !window.SpeechSynthesisUtterance) {
      finish(true);
      return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang;
    speech.rate = rate;
    speech.pitch = .96;
    const accents = synthesis.getVoices().filter((voice) => voice.lang.split(/[-_]/)[0].toLowerCase() === lang.slice(0, 2));
    const exact = accents.filter((voice) => voice.lang.replace("_", "-").toLowerCase() === lang.toLowerCase());
    const choices = exact.length ? exact : accents;
    const voice = choices.find((choice) => /natural|neural|enhanced|premium/i.test(choice.name)) || choices[0];
    if (voice) speech.voice = voice;
    speech.onend = () => finish(false);
    speech.onerror = (event) => finish(!["canceled", "interrupted"].includes(event.error));
    let started = false;
    current.play = () => {
      if (started) {
        synthesis.resume();
        return;
      }
      started = true;
      try {
        synthesis.speak(speech);
      } catch {
        finish(true);
      }
    };
    current.pause = () => synthesis.pause();
    current.stop = () => {
      if (!started) return;
      synthesis.cancel();
      if (current.paused) synthesis.resume();
    };
    if (!current.paused) current.play();
  }

  const clip = lang === "en-US" ? lessonAudio.get(text) : undefined;
  if (!clip) {
    speakWithBrowser();
    return;
  }
  const audio = new Audio(new URL(clip, import.meta.url));
  audio.defaultPlaybackRate = rate / teacherRate;
  audio.playbackRate = audio.defaultPlaybackRate;
  audio.preservesPitch = true;
  function fallback() {
    if (playback !== current || current.play !== playClip) return;
    audio.pause();
    speakWithBrowser();
  }
  function playClip() {
    audio.play().catch((error) => {
      if (error.name !== "AbortError") fallback();
    });
  }
  current.play = playClip;
  current.pause = () => audio.pause();
  current.stop = current.pause;
  audio.onended = () => { if (current.play === playClip) finish(false); };
  audio.onerror = fallback;
  current.play();
}

const recognitionErrors = {
  "not-allowed": "Permití el micrófono en este sitio y volvé a intentar.",
  "service-not-allowed": "El servicio de voz está bloqueado. Abrí la web en Chrome y revisá los permisos del sitio.",
  "audio-capture": "No encontré un micrófono disponible. Conectá uno y volvé a intentar.",
  "no-speech": "No detecté voz. Acercate al micrófono y volvé a intentar.",
  "network": "El servicio de voz no respondió. Revisá tu conexión y volvé a intentar.",
  "language-not-supported": "El reconocimiento en inglés no está disponible en este navegador.",
};

function cancelListening() {
  if (!session) return;
  const previous = session;
  session = undefined;
  clearTimeout(previous.timeout);
  previous.recognition.abort();
  updateVoice();
  setStatus();
}

function finishListening(current) {
  if (session !== current) return;
  clearTimeout(current.timeout);
  session = undefined;
  updateVoice();
  const transcript = current.results.filter(Boolean).join(" ").trim();
  if (current.error && (current.error !== "no-speech" || !transcript)) {
    setStatus(recognitionErrors[current.error] || "El micrófono se interrumpió. Volvé a intentar.", true);
  } else if (!transcript) {
    setStatus(recognitionErrors["no-speech"], true);
  } else {
    setStatus();
    if (!current.target && voiceCommands.has(normalize(transcript))) {
      clearTranscript();
      runVoiceCommand(normalize(transcript));
      return;
    }
    renderFeedback(transcript, current.target);
  }
}

function stopListening() {
  if (!session || session.stopping) return;
  const current = session;
  current.stopping = true;
  clearTimeout(current.timeout);
  setStatus("Procesando lo que escuché…");
  updateVoice();
  current.timeout = setTimeout(() => {
    finishListening(current);
    current.recognition.abort();
  }, 5000);
  current.recognition.stop();
}

function startListening() {
  if (session) {
    stopListening();
    return;
  }
  if (!recognitionType || !window.isSecureContext) {
    setStatus("El micrófono requiere reconocimiento de voz. Abrí esta web en Chrome con HTTPS o desde localhost.", true);
    return;
  }
  stopSpeaking();
  const recognition = new recognitionType();
  const current = {
    recognition,
    target: activeTarget,
    results: [],
    stopping: false,
  };
  recognition.lang = "en-US";
  recognition.continuous = !activeTarget;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    if (session === current && !current.stopping) {
      setStatus(current.target ? "Te escucho. Decí la palabra en inglés." : "Te escucho… Cuando termines, tocá Terminar respuesta.");
    }
  };
  recognition.onresult = (event) => {
    if (session !== current) return;
    for (let index = event.resultIndex; index < event.results.length; index++) {
      const result = event.results[index];
      if (result.isFinal) current.results[index] = result[0].transcript;
    }
    const live = Array.from(event.results, (result) => result[0].transcript.trim()).join(" ");
    const normalized = normalize(current.results.filter(Boolean).join(" "));
    if (!current.target && voiceCommands.has(normalized)) stopListening();
    if (!current.stopping && live) renderTranscript(live, { target: current.target });
  };
  recognition.onerror = (event) => {
    if (session === current) {
      current.error = event.error;
      finishListening(current);
    }
  };
  recognition.onend = () => finishListening(current);
  session = current;
  clearTranscript();
  $("feedback").hidden = true;
  setStatus("Activando el micrófono…");
  updateVoice();
  current.timeout = setTimeout(stopListening, 75000);
  try {
    recognition.start();
  } catch {
    current.error = "not-allowed";
    finishListening(current);
  }
}

function goNext(speakOut = examMode) {
  if (lessons[lessonIndex].turns?.[turnIndex + 1]) {
    selectLesson(lessonIndex, { turn: turnIndex + 1, speakOut: true, reveal: true });
    return;
  }
  const index = (lessonIndex + 1) % lessons.length;
  selectLesson(index, { speakOut: speakOut || Boolean(lessons[index].turns), reveal: true });
}

function goPrevious() {
  if (turnIndex) {
    selectLesson(lessonIndex, { turn: turnIndex - 1, speakOut: true, reveal: true });
    return;
  }
  const index = lessonIndex - 1;
  const turns = lessons[index]?.turns;
  selectLesson(index, { turn: turns ? turns.length - 1 : 0, speakOut: examMode || Boolean(turns), reveal: true });
}

function speakModel() {
  speak(currentExercise().model.map(([english]) => english).join(" "));
}

function runVoiceCommand(command) {
  const question = currentExercise().question[0];
  switch (command) {
    case "repeat question": speak(question); break;
    case "next question": goNext(true); break;
    case "show answer": showModel(); speakModel(); break;
    case "speak slowly": speak(question, { rate: slowRate }); break;
    default: return false;
  }
  return true;
}

const formatter = new Intl.ListFormat("es-AR", { style: "long", type: "conjunction" });

function exactTranscript(text, exercise) {
  const all = exercise.model.map(([english]) => english).join(" ");
  const rows = [...exercise.model, ...exercise.targets, exercise.question];
  if (normalize(all) === normalize(text)) return exercise.model;
  const found = rows.find(([english]) => normalize(english) === normalize(text));
  return found ? [found.slice(0, 3)] : null;
}

function fillFreeTranslation(spanish, text) {
  if (!window.Translator?.create) {
    spanish.textContent = "Traducción libre disponible en Chrome de escritorio compatible.";
    return;
  }
  if (translator) {
    translator.translate(text).then((translated) => {
      spanish.textContent = translated;
    }).catch(() => {
      spanish.textContent = "No se pudo traducir esta respuesta.";
    });
    return;
  }
  const button = element("button", "target-action", "Traducir al español");
  button.type = "button";
  spanish.replaceChildren(button);
  button.addEventListener("click", async () => {
    button.disabled = true;
    button.textContent = "Preparando traducción…";
    try {
      if (!translatorRequest) {
        translatorRequest = Translator.create({
          ...translatorOptions,
          monitor(monitor) {
            monitor.addEventListener("downloadprogress", (event) => {
              button.textContent = "Descargando · " + Math.round(event.loaded * 100) + "%";
            });
          },
        });
      }
      translator = await translatorRequest;
      spanish.textContent = await translator.translate(text);
    } catch {
      translatorRequest = undefined;
      button.textContent = "Reintentar traducción";
      button.disabled = false;
      spanish.replaceChildren(button, element("p", "feedback-note", "El traductor del navegador no está disponible por ahora."));
    }
  });
}

function clearTranscript() {
  const transcript = $("transcript");
  transcript.hidden = true;
  transcript.replaceChildren();
  delete transcript.dataset.text;
}

function transcriptPosition(frame) {
  if (!frame || frame.scrollHeight - frame.clientHeight - frame.scrollTop <= 16) return null;
  return frame.scrollTop;
}

function restoreTranscriptPositions(frames, positions) {
  frames.forEach((frame, index) => { frame.scrollTop = positions[index] ?? frame.scrollHeight; });
}

function renderTranscript(text, { final = false, target } = {}) {
  const transcript = $("transcript");
  if (!final && transcript.dataset.text === text) return;
  transcript.dataset.text = text;
  const positions = [
    transcript.querySelector(":scope > .table-frame"),
    transcript.querySelector(".spoken-words > .table-frame"),
  ].map(transcriptPosition);
  const exercise = currentExercise();
  const exact = final && exactTranscript(text, exercise);
  const coached = lessonIndex === 0 && !target ? coachIntroduction(text) : { names: new Set() };
  const summary = translationTable(exact || [[text, "…", coached.spanish || "—"]], { audio: final });
  const [, pronunciation, spanish] = summary.querySelectorAll("tbody td");
  const words = speechWords(text);
  const details = element("details", "spoken-words");
  details.open = transcript.querySelector(".spoken-words")?.open ?? true;
  const guide = translationTable(words.map((word) => [word, "…", wordMeaning(word, coached.names)]), { audio: final });
  details.append(element("summary", "", "Palabra por palabra"), guide);
  transcript.replaceChildren(element("h3", "", "Lo que entendí"), summary, details);
  transcript.hidden = false;
  const frames = [summary, guide];
  restoreTranscriptPositions(frames, positions);

  if (final && !exact && !coached.spanish) fillFreeTranslation(spanish, text);
  const cells = guide.querySelectorAll("tbody td:nth-child(2)");
  respellWords(words).then((spellings) => {
    if (!summary.isConnected) return;
    const currentPositions = frames.map(transcriptPosition);
    spellings.forEach((spelling, index) => { cells[index].textContent = spelling; });
    if (!exact) pronunciation.textContent = spellings.join(" ") || "—";
    restoreTranscriptPositions(frames, currentPositions);
  });
  if (final && coached.suggestion && normalize(coached.suggestion) !== normalize(text)) {
    const suggestion = element("div", "suggested-phrase");
    const written = translationTable([[coached.suggestion, "…", coached.spanish]], { audio: true });
    suggestion.append(element("h3", "", "Una forma de decirlo"), written);
    transcript.append(suggestion);
    respellWords(speechWords(coached.suggestion)).then((spellings) => {
      written.querySelector("tbody td:nth-child(2)").textContent = spellings.join(" ");
    });
  }
}

function renderFeedback(transcript, target) {
  const exercise = currentExercise();
  const normalized = normalize(transcript);
  let message;
  const feedback = $("feedback");
  const heading = element("h3", "", "Devolución del profe");
  renderTranscript(transcript, { final: true, target });
  feedback.replaceChildren(heading);
  if (target) {
    const [name, , , tip] = target;
    const matched = hasPhrase(normalized, name);
    message = matched ? "Reconocí la palabra " + name + ". " + tip : "Esperaba escuchar " + name + ". " + tip + " Probá de nuevo.";
    feedback.append(translationTable([target], { audio: true }));
  } else {
    completed.add(lessonIndex);
    try {
      localStorage.setItem(progressKey, JSON.stringify([...completed]));
    } catch {
      // Progress stays available until the page is closed.
    }
    updateProgress();
    const matched = exercise.targets.filter(([name]) => hasPhrase(normalized, name));
    const missing = missingTopics(normalized, exercise.topics);
    const clarity = matched.length
      ? "Reconocí " + formatter.format(matched.map(([name]) => name)) + "."
      : "Podés practicar la pronunciación con las palabras de esta pregunta.";
    const coverage = missing.length ? " Podrías ampliar tu respuesta con " + formatter.format(missing) + "." : " Tu respuesta incluyó las ideas principales.";
    message = clarity + coverage;
    feedback.append(translationTable(matched.length ? matched : exercise.targets, { audio: true, practice: true }));
    if (examMode) showModel();
  }

  const note = element("p", "feedback-note", "La devolución se basa en lo que entendió el reconocimiento de voz. El ruido y las pausas pueden influir.");
  const read = element("button", "button secondary", "Escuchar devolución");
  read.prepend(icon("speaker"));
  read.type = "button";
  read.addEventListener("click", () => speak(message, { lang: "es-AR" }));
  heading.after(element("p", "", message));
  feedback.append(note, read);
  feedback.hidden = false;
  speak(message, { lang: "es-AR" });
}

document.querySelectorAll("[data-icon]").forEach((node) => drawIcon(node, node.dataset.icon));
makeNavigation();
const requested = location.hash.match(/^#pregunta-(\d+)(?:-(\d+))?$/);
const requestedLesson = Number(requested?.[1]) - 1;
const requestedTurn = Number(requested?.[2]) - 1;
if (lessons[requestedLesson]) {
  lessonIndex = requestedLesson;
  if (lessons[lessonIndex].turns?.[requestedTurn]) turnIndex = requestedTurn;
}
renderLesson();
measureStudyPanel();
const studyObserver = new ResizeObserver(measureStudyPanel);
for (const area of [studyPanel, document.querySelector(".heading"), $("lessons").closest(".sidebar")]) {
  studyObserver.observe(area);
}
window.addEventListener("resize", measureStudyPanel);

$("guided-mode").addEventListener("click", () => setMode(false));
$("exam-mode").addEventListener("click", () => setMode(true));
$("speak-question").addEventListener("click", () => speak(currentExercise().question[0]));
$("toggle-playback").addEventListener("click", togglePlayback);
$("slow-question").addEventListener("click", () => speak(currentExercise().question[0], { rate: slowRate }));
$("speak-model").addEventListener("click", speakModel);
$("toggle-model").addEventListener("click", () => { showModel(); $("speak-model").focus(); });
$("speak-answer").addEventListener("click", startListening);
$("previous").addEventListener("click", goPrevious);
$("next").addEventListener("click", () => goNext());
$("watch-interview").addEventListener("click", () => showInterview(true));
interview.addEventListener("close", () => {
  interviewVideo.pause();
  if (location.hash === "#entrevista") {
    history.replaceState(null, "", interviewReturnHash || location.pathname + location.search);
  }
  interviewReturnHash = "";
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#entrevista") showInterview();
  else if (interview.open) interview.close();
});
window.addEventListener("pagehide", () => { cancelListening(); stopSpeaking(); interviewVideo.pause(); });
if (location.hash === "#entrevista") showInterview();
