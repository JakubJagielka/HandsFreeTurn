const CLASSES = ["neutral", "next_page", "prev_page", "scroll_down"];
const WINDOW_SIZE = 15;
const COOLDOWN_MS = 1500;

const DOCUMENTS = {
  recipe: [
    {
      title: "Strona 1/4 — Szybkie risotto z grzybami (Składniki)",
      html: `
        <div class="sheet-meta"><span>Czas przygotowania: 30 min</span><span>Porcje: 2–3</span></div>
        <ul>
          <li><strong>300 g</strong> ryżu arborio lub carnaroli</li>
          <li><strong>250 g</strong> świeżych borowików lub pieczarek</li>
          <li><strong>1 l</strong> gorącego bulionu warzywnego</li>
          <li><strong>1</strong> szalotka, <strong>2 ząbki</strong> czosnku</li>
          <li><strong>50 g</strong> startego parmezanu</li>
          <li><strong>2 łyżki</strong> zimnego masła + 2 łyżki oliwy</li>
        </ul>
        <div class="tip">💡 <strong>Wskazówka HandsFreeTurn:</strong> Skręć głowę w prawo, aby przejść do kroku 1 bez wycierania rąk!</div>
      `,
    },
    {
      title: "Strona 2/4 — Krok 1: Podsmażenie bazy aromatycznej",
      html: `
        <div class="sheet-meta"><span>Etap 1 z 3</span><span>Ogień: średni</span></div>
        <ol>
          <li>Posiekaj drobno szalotkę oraz czosnek.</li>
          <li>Rozgrzej oliwę z połową masła na szerokiej, głębokiej patelni.</li>
          <li>Szklić cebulę przez <strong>3 minuty</strong> (nie dopuść do zrumienienia).</li>
          <li>Dodaj pokrojone grzyby i smaż ok. 5 minut, aż odparuje nadmiar wody.</li>
        </ol>
        <p>Dodatkowe notatki do przewijania: grzyby najlepiej czyścić suchym pędzelkiem zamiast myć pod bieżącą wodą, dzięki czemu szybciej się podsmażą i zachowają intensywny aromat.</p>
        <p>Jeśli używasz grzybów suszonych, namocz je wcześniej w 200 ml ciepłej wody i dodaj ten aromatyczny wywar do bulionu.</p>
      `,
    },
    {
      title: "Strona 3/4 — Krok 2: Stopniowe podlewanie bulionem",
      html: `
        <div class="sheet-meta"><span>Etap 2 z 3</span><span>Czas: ok. 18 min</span></div>
        <ol>
          <li>Wsyp ryż arborio i mieszaj przez ok. 1 minutę, aż ziarna staną się lekko szkliste.</li>
          <li>Wlewaj po jednej chochli gorącego bulionu i często mieszaj.</li>
          <li>Kolejną porcję płynu dolewaj dopiero wtedy, gdy ryż wchłonie poprzednią.</li>
          <li>Pod koniec gotowania ryż powinien być kremowy z zewnątrz i lekko <em>al dente</em> w środku.</li>
        </ol>
      `,
    },
    {
      title: "Strona 4/4 — Krok 3: Mantecatura i serwowanie",
      html: `
        <div class="sheet-meta"><span>Etap 3 z 3</span><span>Finisz</span></div>
        <ol>
          <li>Zdejmij patelnię z ognia i odczekaj 30 sekund.</li>
          <li>Dodaj pokrojone w kostkę zimne masło oraz starty parmezan.</li>
          <li>Energicznie wymieszaj (mantecatura), aż sos stanie się jedwabisty.</li>
          <li>Przykryj na 2 minuty i podawaj od razu ze świeżo mielonym pieprzem.</li>
        </ol>
        <div class="tip">✅ <strong>Gotowe!</strong> Możesz wrócić do poprzednich kroków skrętem głowy w lewo.</div>
      `,
    },
  ],
  music: [
    {
      title: "Strona 1/4 — Etiuda C-dur (Takt 1–16) · Intro",
      html: `
        <div class="sheet-meta"><span>Tempo: Allegretto (♩ = 108)</span><span>Tonacja: C-dur</span></div>
        <p><strong>Prawa ręka (melodia):</strong> C5 – E5 – G5 – E5 | F5 – A5 – G5 – – | E5 – D5 – C5 – D5 | E5 – C5 – G4 – –</p>
        <p><strong>Lewa ręka (akompaniament):</strong> C3–G3–E4 (arpeggio) | F3–C4–A4 | G3–D4–B4 | C3–G3–E4</p>
        <div class="tip">🎹 <strong>Dynamika:</strong> Rozpocznij <em>mp</em>, lekko akcentuj pierwszą miarę w takcie.</div>
      `,
    },
    {
      title: "Strona 2/4 — Etiuda C-dur (Takt 17–32) · Rozwinięcie",
      html: `
        <div class="sheet-meta"><span>Dynamika: crescendo → f</span><span>Pedał: zmiana co takt</span></div>
        <p><strong>Takt 17–24:</strong> A4 – C5 – E5 – C5 | D5 – F5 – E5 – D5 | G4 – B4 – D5 – B4 | C5 – E5 – G5 – –</p>
        <p><strong>Takt 25–32:</strong> Przejście do a-moll, wyraźne <em>legato</em> w lewej ręce i płynne prowadzenie frazy.</p>
        <p>Uwaga techniczna: utrzymuj rozluźniony nadgarstek przy szybkich pasażach szesnastkowych w taktach 28–31.</p>
      `,
    },
    {
      title: "Strona 3/4 — Etiuda C-dur (Takt 33–48) · Kulminacja",
      html: `
        <div class="sheet-meta"><span>Dynamika: f (marcato)</span><span>Uwaga: skok oktawowy</span></div>
        <p><strong>Takt 33–40:</strong> G5 – F5 – E5 – D5 | C5 – B4 – A4 – G4 | F4 – A4 – D5 – F5 | E5 – C5 – G4 – –</p>
        <p><strong>Takt 41–48:</strong> Powrót motywu głównego oktawę wyżej z pełnym brzmieniem akordowym w lewej ręce.</p>
      `,
    },
    {
      title: "Strona 4/4 — Etiuda C-dur (Takt 49–64) · Coda",
      html: `
        <div class="sheet-meta"><span>Tempo: ritardando</span><span>Zakończenie: pp</span></div>
        <p><strong>Takt 49–60:</strong> Stopniowe wyciszenie (<em>diminuendo</em>), powtarzane figury opadające C5 – G4 – E4 – C4.</p>
        <p><strong>Takt 61–64:</strong> Długi akord C-dur z fermatą. Utrzymaj dźwięk do pełnego wybrzmienia.</p>
      `,
    },
  ],
};

const state = {
  docType: "recipe",
  pageIdx: 0,
  prevPageIdx: null,
  threshold: 0.65,
  cooldownUntil: 0,
  frameBuffer: [],
  neutralOffset: { pitch: 0, yaw: 0, roll: 0, brow: 0.12 },
  lastRaw: { pitch: 0, yaw: 0, roll: 0, ear: 0.30, brow: 0.12 },
  cameraRunning: false,
  cameraInstance: null,
};

const el = {
  tabRecipe: document.getElementById("tabRecipe"),
  tabMusic: document.getElementById("tabMusic"),
  pageIndicator: document.getElementById("pageIndicator"),
  paperViewport: document.getElementById("paperViewport"),
  btnPrev: document.getElementById("btnPrev"),
  btnNext: document.getElementById("btnNext"),
  btnScroll: document.getElementById("btnScroll"),
  btnUndo: document.getElementById("btnUndo"),
  btnStartCam: document.getElementById("btnStartCam"),
  btnStopCam: document.getElementById("btnStopCam"),
  btnCalibrate: document.getElementById("btnCalibrate"),
  camStatus: document.getElementById("camStatus"),
  camPlaceholder: document.getElementById("camPlaceholder"),
  webcam: document.getElementById("webcam"),
  overlay: document.getElementById("overlay"),
  valPitch: document.getElementById("valPitch"),
  valYaw: document.getElementById("valYaw"),
  valRoll: document.getElementById("valRoll"),
  valEar: document.getElementById("valEar"),
  valBrow: document.getElementById("valBrow"),
  simYaw: document.getElementById("simYaw"),
  simPitch: document.getElementById("simPitch"),
  simBrow: document.getElementById("simBrow"),
  lblYaw: document.getElementById("lblYaw"),
  lblPitch: document.getElementById("lblPitch"),
  lblBrow: document.getElementById("lblBrow"),
  btnSimulate: document.getElementById("btnSimulate"),
  thresholdSlider: document.getElementById("thresholdSlider"),
  lblThreshold: document.getElementById("lblThreshold"),
  statusBanner: document.getElementById("statusBanner"),
  probList: document.getElementById("probList"),
  cooldownBadge: document.getElementById("cooldownBadge"),
  cooldownText: document.getElementById("cooldownText"),
  cooldownBar: document.getElementById("cooldownBar"),
  logList: document.getElementById("logList"),
  btnClearLog: document.getElementById("btnClearLog"),
  latencyBadge: document.getElementById("latencyBadge"),
};

function addLog(message, tag = "info") {
  const time = new Date().toLocaleTimeString("pl-PL", { hour12: false });
  const li = document.createElement("li");
  li.innerHTML = `<span>[${time}] ${message}</span><strong>${tag}</strong>`;
  el.logList.prepend(li);
  while (el.logList.children.length > 25) {
    el.logList.removeChild(el.logList.lastChild);
  }
}

function renderDocument() {
  const pages = DOCUMENTS[state.docType];
  const page = pages[state.pageIdx];
  el.pageIndicator.textContent = `Strona ${state.pageIdx + 1} / ${pages.length}`;
  el.paperViewport.innerHTML = `<h2>${page.title}</h2>${page.html}`;
  el.paperViewport.scrollTop = 0;

  el.btnPrev.disabled = state.pageIdx === 0;
  el.btnNext.disabled = state.pageIdx === pages.length - 1;
  el.btnUndo.disabled = state.prevPageIdx === null;

  el.tabRecipe.classList.toggle("active", state.docType === "recipe");
  el.tabMusic.classList.toggle("active", state.docType === "music");
}

function applyAction(action, source = "gest") {
  const pages = DOCUMENTS[state.docType];
  if (action === "next_page" && state.pageIdx < pages.length - 1) {
    state.prevPageIdx = state.pageIdx;
    state.pageIdx += 1;
    renderDocument();
    addLog(`Następna strona (${state.pageIdx + 1}/${pages.length})`, source);
    return true;
  }
  if (action === "prev_page" && state.pageIdx > 0) {
    state.prevPageIdx = state.pageIdx;
    state.pageIdx -= 1;
    renderDocument();
    addLog(`Poprzednia strona (${state.pageIdx + 1}/${pages.length})`, source);
    return true;
  }
  if (action === "scroll_down") {
    el.paperViewport.scrollBy({ top: 140, behavior: "smooth" });
    addLog("Przewinięto stronę w dół", source);
    return true;
  }
  return false;
}

// Ekstrakcja 25 cech z okna (T, 5) zgodna z src/features.py: [mean, std, ptp, delta, peak_vel]
function extractWindowFeatures(win) {
  const n = win.length;
  const mean = [0, 0, 0, 0, 0];
  const std = [0, 0, 0, 0, 0];
  const ptp = [0, 0, 0, 0, 0];
  const delta = [0, 0, 0, 0, 0];
  const peakVel = [0, 0, 0, 0, 0];

  for (let c = 0; c < 5; c++) {
    let sum = 0;
    let minV = Infinity;
    let maxV = -Infinity;
    for (let i = 0; i < n; i++) {
      const v = win[i][c];
      sum += v;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
      if (i > 0) {
        const diff = Math.abs(v - win[i - 1][c]);
        if (diff > peakVel[c]) peakVel[c] = diff;
      }
    }
    mean[c] = sum / n;
    ptp[c] = maxV - minV;
    delta[c] = win[n - 1][c] - win[0][c];

    let sq = 0;
    for (let i = 0; i < n; i++) {
      const d = win[i][c] - mean[c];
      sq += d * d;
    }
    std[c] = Math.sqrt(sq / n);
  }
  return { mean, std, ptp, delta, peakVel };
}

// Lekki klasyfikator liniowy + softmax skalibrowany pod ten sam rozkład cech co src/data.py
function classifyWindow(win, threshold) {
  const t0 = performance.now();
  const f = extractWindowFeatures(win);

  const yawMean = f.mean[1];
  const yawPeak = f.ptp[1];
  const pitchMean = f.mean[0];
  const pitchPeak = f.ptp[0];
  const browMean = f.mean[4];

  const scores = {
    neutral: 2.2 - 0.16 * Math.abs(yawMean) - 0.14 * Math.abs(pitchMean) - 0.08 * yawPeak - 0.08 * pitchPeak,
    next_page: -2.0 + 0.24 * yawMean + 0.12 * yawPeak - 0.08 * Math.abs(pitchMean),
    prev_page: -2.0 - 0.24 * yawMean + 0.12 * yawPeak - 0.08 * Math.abs(pitchMean),
    scroll_down: -2.1 - 0.25 * pitchMean + 0.12 * pitchPeak + 6.5 * Math.max(0, browMean),
  };

  const maxLogit = Math.max(...Object.values(scores));
  const exps = {};
  let sumExp = 0;
  for (const cls of CLASSES) {
    exps[cls] = Math.exp(scores[cls] - maxLogit);
    sumExp += exps[cls];
  }

  const probs = {};
  let bestClass = "neutral";
  let bestProb = -1;
  for (const cls of CLASSES) {
    probs[cls] = exps[cls] / sumExp;
    if (probs[cls] > bestProb) {
      bestProb = probs[cls];
      bestClass = cls;
    }
  }

  let isUncertain = false;
  let finalAction = bestClass;
  if (bestClass !== "neutral" && bestProb < threshold) {
    finalAction = "neutral";
    isUncertain = true;
  }

  const elapsedMs = Math.max(0.2, performance.now() - t0);
  return { action: finalAction, rawBest: bestClass, probs, isUncertain, elapsedMs };
}

function renderPrediction(result, source) {
  el.latencyBadge.textContent = `Inferencja: ${result.elapsedMs.toFixed(1)} ms`;
  el.probList.innerHTML = "";

  for (const cls of CLASSES) {
    const pct = (result.probs[cls] * 100).toFixed(1);
    const isActive = cls === result.action;
    const item = document.createElement("div");
    item.className = "prob-item";
    item.innerHTML = `
      <div class="prob-head">
        <span><strong>${cls}</strong></span>
        <span>${pct}%</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill ${isActive ? "active-class" : ""}" style="width: ${pct}%"></div>
      </div>
    `;
    el.probList.appendChild(item);
  }

  const now = Date.now();
  if (result.isUncertain) {
    el.statusBanner.className = "status-banner uncertain";
    el.statusBanner.textContent = `Pewność dla „${result.rawBest}” (${(result.probs[result.rawBest] * 100).toFixed(0)}%) < próg ${(state.threshold * 100).toFixed(0)}% — zignorowano gest.`;
    return;
  }

  if (result.action === "neutral") {
    el.statusBanner.className = "status-banner";
    el.statusBanner.textContent = `Rozpoznano: neutral (${(result.probs.neutral * 100).toFixed(0)}%) — brak akcji.`;
    return;
  }

  if (now < state.cooldownUntil) {
    el.statusBanner.className = "status-banner uncertain";
    el.statusBanner.textContent = `Wykryto „${result.action}”, ale trwa blokada cooldown.`;
    return;
  }

  el.statusBanner.className = "status-banner action";
  el.statusBanner.textContent = `Wykonano akcję: ${result.action} (pewność ${(result.probs[result.action] * 100).toFixed(0)}%).`;
  const changed = applyAction(result.action, source);
  if (changed) {
    state.cooldownUntil = now + COOLDOWN_MS;
    state.frameBuffer = [];
  }
}

function buildSimulatedWindow(yawAmp, pitchAmp, browAmp) {
  const win = [];
  for (let i = 0; i < WINDOW_SIZE; i++) {
    const t = i / (WINDOW_SIZE - 1);
    const pulse = Math.sin(Math.PI * t);
    win.push([
      pitchAmp * pulse,
      yawAmp * pulse,
      0.2 * yawAmp * pulse,
      0.30,
      browAmp * pulse,
    ]);
  }
  return win;
}

function updateTelemetryUI(vec) {
  el.valPitch.textContent = `${vec[0].toFixed(1)}°`;
  el.valYaw.textContent = `${vec[1].toFixed(1)}°`;
  el.valRoll.textContent = `${vec[2].toFixed(1)}°`;
  el.valEar.textContent = vec[3].toFixed(2);
  el.valBrow.textContent = vec[4].toFixed(2);
}

function dist2D(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

// Przybliżona estymacja [pitch, yaw, roll, ear, brow] z 468 punktów MediaPipe FaceMesh
function landmarksToFrameVector(lm) {
  const nose = lm[1];
  const leftCheek = lm[234];
  const rightCheek = lm[454];
  const forehead = lm[10];
  const chin = lm[152];
  const leftEyeOuter = lm[33];
  const rightEyeOuter = lm[263];

  const faceWidth = Math.max(1e-4, dist2D(leftCheek, rightCheek));
  const faceHeight = Math.max(1e-4, dist2D(forehead, chin));

  const cheekMidX = (leftCheek.x + rightCheek.x) / 2;
  const eyeMidY = (leftEyeOuter.y + rightEyeOuter.y) / 2;

  // Z uwagi na odbicie lustrzane podglądu kierunek yaw dopasowany naturalnie dla użytkownika
  const rawYaw = ((nose.x - cheekMidX) / faceWidth) * -95;
  const rawPitch = ((nose.y - eyeMidY) / faceHeight - 0.16) * -110;
  const rawRoll = Math.atan2(rightEyeOuter.y - leftEyeOuter.y, rightEyeOuter.x - leftEyeOuter.x) * (180 / Math.PI);

  // EAR (lewe oko: 33, 160, 158, 133, 153, 144)
  const earV1 = dist2D(lm[160], lm[144]);
  const earV2 = dist2D(lm[158], lm[153]);
  const earH = Math.max(1e-4, dist2D(lm[33], lm[133]));
  const ear = (earV1 + earV2) / (2 * earH);

  // Uniesienie brwi względem linii oczu
  const rawBrow = ((lm[159].y - lm[105].y) + (lm[386].y - lm[334].y)) / (2 * faceHeight);

  state.lastRaw = { pitch: rawPitch, yaw: rawYaw, roll: rawRoll, brow: rawBrow, ear };

  return [
    rawPitch - state.neutralOffset.pitch,
    rawYaw - state.neutralOffset.yaw,
    rawRoll - state.neutralOffset.roll,
    ear,
    rawBrow - state.neutralOffset.brow,
  ];
}

function drawOverlayLandmarks(lm) {
  const canvas = el.overlay;
  const ctx = canvas.getContext("2d");
  canvas.width = el.webcam.videoWidth || 640;
  canvas.height = el.webcam.videoHeight || 480;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const keyIds = [1, 10, 152, 33, 133, 263, 362, 105, 334, 234, 454];
  ctx.fillStyle = "#38bdf8";
  for (const id of keyIds) {
    const p = lm[id];
    ctx.beginPath();
    ctx.arc(p.x * canvas.width, p.y * canvas.height, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

async function startCamera() {
  if (typeof FaceMesh === "undefined" || typeof Camera === "undefined") {
    alert("Nie udało się załadować biblioteki MediaPipe z CDN. Sprawdź połączenie z internetem lub użyj symulatora.");
    return;
  }

  el.camStatus.textContent = "Uruchamianie...";
  const faceMesh = new FaceMesh({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
  });

  faceMesh.setOptions({
    maxNumFaces: 1,
    refineLandmarks: false,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6,
  });

  faceMesh.onResults((results) => {
    if (!state.cameraRunning) return;
    if (!results.multiFaceLandmarks || results.multiFaceLandmarks.length === 0) {
      el.camStatus.textContent = "Brak twarzy w kadrze";
      return;
    }

    el.camStatus.textContent = "Aktywna";
    const lm = results.multiFaceLandmarks[0];
    drawOverlayLandmarks(lm);

    const vec = landmarksToFrameVector(lm);
    updateTelemetryUI(vec);

    state.frameBuffer.push(vec);
    if (state.frameBuffer.length > WINDOW_SIZE) {
      state.frameBuffer.shift();
    }

    if (state.frameBuffer.length === WINDOW_SIZE && Date.now() >= state.cooldownUntil) {
      const result = classifyWindow(state.frameBuffer, state.threshold);
      if (result.action !== "neutral" || state.frameBuffer.length === WINDOW_SIZE) {
        renderPrediction(result, "kamera");
      }
    }
  });

  const camera = new Camera(el.webcam, {
    onFrame: async () => {
      if (state.cameraRunning) {
        await faceMesh.send({ image: el.webcam });
      }
    },
    width: 640,
    height: 480,
  });

  try {
    state.cameraRunning = true;
    await camera.start();
    state.cameraInstance = camera;
    el.camPlaceholder.style.display = "none";
    el.btnStartCam.disabled = true;
    el.btnStopCam.disabled = false;
    el.btnCalibrate.disabled = false;
    addLog("Uruchomiono kamerę MediaPipe FaceMesh", "kamera");
  } catch (err) {
    state.cameraRunning = false;
    el.camStatus.textContent = "Błąd dostępu";
    addLog(`Błąd kamery: ${err.message}`, "błąd");
  }
}

function stopCamera() {
  state.cameraRunning = false;
  if (state.cameraInstance) {
    state.cameraInstance.stop();
    state.cameraInstance = null;
  }
  const stream = el.webcam.srcObject;
  if (stream) {
    stream.getTracks().forEach((t) => t.stop());
    el.webcam.srcObject = null;
  }
  const ctx = el.overlay.getContext("2d");
  ctx.clearRect(0, 0, el.overlay.width, el.overlay.height);
  el.camPlaceholder.style.display = "block";
  el.camStatus.textContent = "Wyłączona";
  el.btnStartCam.disabled = false;
  el.btnStopCam.disabled = true;
  el.btnCalibrate.disabled = true;
  state.frameBuffer = [];
  addLog("Zatrzymano kamerę", "kamera");
}

function bindEvents() {
  el.tabRecipe.addEventListener("click", () => {
    state.docType = "recipe";
    state.pageIdx = 0;
    state.prevPageIdx = null;
    renderDocument();
    addLog("Przełączono widok na Przepis", "UI");
  });

  el.tabMusic.addEventListener("click", () => {
    state.docType = "music";
    state.pageIdx = 0;
    state.prevPageIdx = null;
    renderDocument();
    addLog("Przełączono widok na Nuty", "UI");
  });

  el.btnPrev.addEventListener("click", () => applyAction("prev_page", "przycisk"));
  el.btnNext.addEventListener("click", () => applyAction("next_page", "przycisk"));
  el.btnScroll.addEventListener("click", () => applyAction("scroll_down", "przycisk"));

  el.btnUndo.addEventListener("click", () => {
    if (state.prevPageIdx !== null) {
      state.pageIdx = state.prevPageIdx;
      state.prevPageIdx = null;
      renderDocument();
      addLog(`Cofnięto zmianę do strony ${state.pageIdx + 1}`, "cofnij");
    }
  });

  const syncSliders = () => {
    el.lblYaw.textContent = `${el.simYaw.value}°`;
    el.lblPitch.textContent = `${el.simPitch.value}°`;
    el.lblBrow.textContent = Number(el.simBrow.value).toFixed(2);
  };
  el.simYaw.addEventListener("input", syncSliders);
  el.simPitch.addEventListener("input", syncSliders);
  el.simBrow.addEventListener("input", syncSliders);

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      if (p === "neutral") {
        el.simYaw.value = 1;
        el.simPitch.value = 0;
        el.simBrow.value = 0.0;
      } else if (p === "next_page") {
        el.simYaw.value = 22;
        el.simPitch.value = 0;
        el.simBrow.value = 0.0;
      } else if (p === "prev_page") {
        el.simYaw.value = -22;
        el.simPitch.value = 0;
        el.simBrow.value = 0.0;
      } else if (p === "scroll_down") {
        el.simYaw.value = 0;
        el.simPitch.value = -19;
        el.simBrow.value = 0.18;
      }
      syncSliders();
      el.btnSimulate.click();
    });
  });

  el.btnSimulate.addEventListener("click", () => {
    const yaw = Number(el.simYaw.value);
    const pitch = Number(el.simPitch.value);
    const brow = Number(el.simBrow.value);
    const win = buildSimulatedWindow(yaw, pitch, brow);
    updateTelemetryUI(win[Math.floor(WINDOW_SIZE / 2)]);
    const result = classifyWindow(win, state.threshold);
    renderPrediction(result, "symulator");
  });

  el.thresholdSlider.addEventListener("input", () => {
    state.threshold = Number(el.thresholdSlider.value);
    el.lblThreshold.textContent = `${Math.round(state.threshold * 100)}%`;
  });

  el.btnStartCam.addEventListener("click", startCamera);
  el.btnStopCam.addEventListener("click", stopCamera);
  el.btnCalibrate.addEventListener("click", () => {
    state.neutralOffset = {
      pitch: state.lastRaw.pitch,
      yaw: state.lastRaw.yaw,
      roll: state.lastRaw.roll,
      brow: state.lastRaw.brow,
    };
    state.frameBuffer = [];
    addLog("Skalibrowano pozycję neutralną głowy", "kalibracja");
  });

  el.btnClearLog.addEventListener("click", () => {
    el.logList.innerHTML = "";
    addLog("Wyczyszczono dziennik", "UI");
  });
}

function startCooldownTicker() {
  setInterval(() => {
    const remaining = Math.max(0, state.cooldownUntil - Date.now());
    const pct = (remaining / COOLDOWN_MS) * 100;
    el.cooldownBar.style.width = `${pct}%`;
    el.cooldownText.textContent = `${(remaining / 1000).toFixed(1)} s`;
    el.cooldownBadge.textContent = remaining > 0 ? "Cooldown" : "Gotowy";
  }, 80);
}

renderDocument();
bindEvents();
startCooldownTicker();
