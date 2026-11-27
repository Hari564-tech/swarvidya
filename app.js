"use strict";

/* SwarVidya core flow: ask by voice -> simple spoken answer -> practice -> teacher view.
   No API keys. Speech uses the browser Web Speech API, with a text fallback for every step. */

const TOPICS = [
  {
    id: "photosynthesis",
    subject: "Science",
    label: "Photosynthesis",
    keywords: ["photosynthesis", "plant food", "plants make food", "sunlight food", "leaf food"],
    answers: {
      en: "Photosynthesis is how plants make their own food. The leaves take sunlight, water from the soil, and carbon dioxide from the air, and make food for the plant. Think of a mango tree: sunlight is its kitchen stove, and the leaves are the cooks.",
      te: "కిరణజన్య సంయోగక్రియ అంటే మొక్కలు తమ ఆహారాన్ని తామే తయారు చేసుకోవడం. ఆకులు సూర్యరశ్మి, నీరు, గాలిలోని కార్బన్ డయాక్సైడ్ తీసుకుని మొక్కకు ఆహారం చేస్తాయి.",
      hi: "प्रकाश संश्लेषण वह प्रक्रिया है जिससे पौधे अपना भोजन बनाते हैं। पत्तियाँ सूरज की रोशनी, पानी और हवा से कार्बन डाइऑक्साइड लेकर पौधे के लिए भोजन बनाती हैं।"
    },
    quiz: {
      question: "Which gas do plants take in from the air to make food?",
      accept: ["carbon dioxide", "co2", "carbon-di-oxide"],
      explain: "Plants take in carbon dioxide from the air. With sunlight and water, they make food and release oxygen."
    }
  },
  {
    id: "fractions",
    subject: "Maths",
    label: "Fractions",
    keywords: ["fraction", "half", "quarter", "numerator", "denominator"],
    answers: {
      en: "A fraction shows a part of a whole thing. If you cut a roti into 4 equal parts and take 1 part, that is 1/4 — one out of four. The top number is the parts you take, the bottom number is the total equal parts.",
      te: "భిన్నం అంటే ఒక పూర్తి వస్తువులో ఒక భాగం. ఒక రొట్టెను 4 సమాన భాగాలుగా చేసి 1 భాగం తీసుకుంటే అది 1/4.",
      hi: "भिन्न किसी पूरी चीज़ का एक हिस्सा दिखाती है। एक रोटी को 4 बराबर भागों में काटकर 1 भाग लें, तो वह 1/4 है।"
    },
    quiz: {
      question: "A roti is cut into 4 equal parts. You take 1 part. What fraction did you take?",
      accept: ["1/4", "one fourth", "one quarter", "1 by 4", "one by four"],
      explain: "You took 1 part out of 4 equal parts, so the fraction is 1/4."
    }
  },
  {
    id: "water-cycle",
    subject: "Science",
    label: "Water cycle",
    keywords: ["water cycle", "evaporation", "rain cycle", "clouds form", "condensation"],
    answers: {
      en: "The water cycle is water moving in a circle. The sun heats water in ponds and seas, it rises as vapour, cools into clouds, and falls back as rain. The rain fills ponds and wells again, and the circle starts over.",
      te: "నీటి చక్రం అంటే నీరు వృత్తంలా తిరగడం. సూర్యుడు నీటిని వేడి చేస్తే అది ఆవిరిగా మారి మేఘాలు అవుతుంది, తరువాత వర్షంగా కురుస్తుంది.",
      hi: "जल चक्र में पानी एक घेरे में घूमता है। सूरज पानी को गर्म करता है, वह भाप बनकर बादल बनता है, और फिर बारिश बनकर गिरता है।"
    },
    quiz: {
      question: "When the sun heats pond water and it rises into the air, what is this called?",
      accept: ["evaporation", "evaporate", "evaporates"],
      explain: "It is called evaporation — liquid water changing into vapour because of heat."
    }
  },
  {
    id: "nouns-verbs",
    subject: "English",
    label: "Nouns and verbs",
    keywords: ["noun", "verb", "naming word", "action word"],
    answers: {
      en: "A noun is a naming word — a person, place or thing, like Ramu, school or book. A verb is an action word — what someone does, like run, read or play. In 'Ramu reads a book', Ramu is the noun and reads is the verb.",
      te: "నామవాచకం అంటే పేరు చెప్పే పదం, ఉదాహరణకు రాము, పాఠశాల. క్రియ అంటే పని చెప్పే పదం, ఉదాహరణకు చదవడం, ఆడటం.",
      hi: "संज्ञा नाम बताने वाला शब्द है, जैसे राम, स्कूल। क्रिया काम बताने वाला शब्द है, जैसे पढ़ना, खेलना।"
    },
    quiz: {
      question: "In the sentence 'Ramu reads a book', which word is the verb?",
      accept: ["reads", "read"],
      explain: "'Reads' is the verb because it shows the action Ramu is doing."
    }
  },
  {
    id: "freedom-movement",
    subject: "Social",
    label: "Indian freedom movement",
    keywords: ["freedom movement", "independence", "gandhi", "british rule", "freedom struggle"],
    answers: {
      en: "India was ruled by the British for nearly 200 years. Leaders like Mahatma Gandhi led peaceful movements, and people across India joined together. After a long struggle, India became independent on 15 August 1947.",
      te: "భారతదేశం దాదాపు 200 సంవత్సరాలు బ్రిటిష్ పాలనలో ఉంది. మహాత్మా గాంధీ లాంటి నాయకుల నేతృత్వంలో ప్రజలు పోరాడి 1947 ఆగస్టు 15న స్వాతంత్ర్యం పొందారు.",
      hi: "भारत लगभग 200 वर्षों तक अंग्रेज़ों के शासन में था। महात्मा गांधी जैसे नेताओं के नेतृत्व में लोगों ने संघर्ष किया और 15 अगस्त 1947 को भारत स्वतंत्र हुआ।"
    },
    quiz: {
      question: "In which year did India become independent?",
      accept: ["1947"],
      explain: "India became independent on 15 August 1947."
    }
  }
];

const LANG_CODES = { en: "en-IN", te: "te-IN", hi: "hi-IN" };

function normalize(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9/ ]+/g, " ").replace(/\s+/g, " ").trim();
}

function findTopic(question) {
  const q = normalize(question);
  if (!q) return null;
  for (const topic of TOPICS) {
    if (topic.keywords.some((k) => q.includes(normalize(k)))) return topic;
  }
  return null;
}

function answerFor(question, lang) {
  const topic = findTopic(question);
  if (!topic) {
    return {
      topic: null,
      text: "I am still learning that topic. For this demo I can explain photosynthesis, fractions, the water cycle, nouns and verbs, and the Indian freedom movement. Try asking one of those."
    };
  }
  return { topic, text: topic.answers[lang] || topic.answers.en };
}

function checkQuizAnswer(topic, answer) {
  const a = normalize(answer);
  if (!a || !topic) return false;
  return topic.quiz.accept.some((ok) => a.includes(normalize(ok)));
}

/* ---------- Browser wiring (skipped when loaded in Node for tests) ---------- */
if (typeof document !== "undefined") {
  const $ = (id) => document.getElementById(id);
  const storeKey = "swarvidya-progress-v1";

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(storeKey)) || { attempts: 0, correct: 0, doubts: [], weak: {} };
    } catch (e) {
      return { attempts: 0, correct: 0, doubts: [], weak: {} };
    }
  }
  function saveProgress(p) {
    try { localStorage.setItem(storeKey, JSON.stringify(p)); } catch (e) { /* private mode */ }
  }
  let progress = loadProgress();

  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = LANG_CODES[$("languageSelect").value] || "en-IN";
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  function listen(onResult, statusEl, btn, labelEl) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      statusEl.textContent = "Voice is not supported in this browser. Please type instead — it works the same.";
      return;
    }
    const rec = new Recognition();
    rec.lang = LANG_CODES[$("languageSelect").value] || "en-IN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    btn.classList.add("listening");
    labelEl.textContent = "Listening… speak now";
    rec.onresult = (event) => {
      const said = event.results[0][0].transcript;
      onResult(said);
    };
    rec.onerror = () => {
      statusEl.textContent = "I could not hear that clearly. Please try again, or type your doubt.";
    };
    rec.onend = () => {
      btn.classList.remove("listening");
      labelEl.textContent = btn.id === "micBtn" ? "Tap and speak" : "Answer by voice";
    };
    rec.start();
  }

  function showAnswer(question) {
    const lang = $("languageSelect").value;
    const result = answerFor(question, lang);
    $("transcriptText").textContent = question;
    $("transcriptBox").hidden = false;
    $("answerText").textContent = result.text;
    $("answerBox").hidden = false;
    $("micStatus").textContent = result.topic
      ? "Here is a simple answer. Tap Listen to hear it."
      : "Try one of the demo topics below.";
    progress.doubts.unshift(question);
    progress.doubts = progress.doubts.slice(0, 5);
    saveProgress(progress);
    renderTeacher();
    if (result.topic) setQuizTopic(result.topic);
  }

  /* Quiz */
  let quizTopic = TOPICS[0];
  let quizIndex = 0;
  function setQuizTopic(topic) {
    quizTopic = topic;
    $("quizTopic").textContent = topic.subject + " · " + topic.label;
    $("quizQuestion").textContent = topic.quiz.question;
    $("quizFeedback").textContent = "";
    $("quizFeedback").className = "quiz-feedback";
    $("quizInput").value = "";
  }
  function checkQuiz(answer) {
    const ok = checkQuizAnswer(quizTopic, answer);
    progress.attempts += 1;
    if (ok) {
      progress.correct += 1;
      $("quizFeedback").textContent = "Correct. " + quizTopic.quiz.explain;
      $("quizFeedback").className = "quiz-feedback good";
      speak("Correct. " + quizTopic.quiz.explain);
    } else {
      progress.weak[quizTopic.label] = (progress.weak[quizTopic.label] || 0) + 1;
      $("quizFeedback").textContent = "Not quite. " + quizTopic.quiz.explain;
      $("quizFeedback").className = "quiz-feedback bad";
      speak("Not quite. " + quizTopic.quiz.explain);
    }
    saveProgress(progress);
    renderTeacher();
  }

  function renderTeacher() {
    $("statAttempts").textContent = progress.attempts;
    $("statCorrect").textContent = progress.correct;
    $("statDoubts").textContent = progress.doubts.length;
    $("quizScore").textContent = progress.correct + " / " + progress.attempts;
    const weak = Object.entries(progress.weak).sort((a, b) => b[1] - a[1]);
    $("weakTopics").innerHTML = weak.length
      ? weak.map(([name, n]) => "<li>" + name + " — missed " + n + (n === 1 ? " time" : " times") + "</li>").join("")
      : "<li>No weak topics yet. Keep practicing.</li>";
    $("recentDoubts").innerHTML = progress.doubts.length
      ? progress.doubts.map((d) => "<li>" + d.replace(/</g, "&lt;") + "</li>").join("")
      : "<li>No doubts asked yet.</li>";
  }

  $("micBtn").addEventListener("click", () =>
    listen(showAnswer, $("micStatus"), $("micBtn"), $("micLabel")));
  $("askBtn").addEventListener("click", () => {
    const q = $("textInput").value.trim();
    if (q) showAnswer(q);
  });
  $("textInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("askBtn").click();
  });
  $("listenBtn").addEventListener("click", () => speak($("answerText").textContent));

  $("quizMicBtn").addEventListener("click", () =>
    listen((said) => { $("quizInput").value = said; checkQuiz(said); },
      $("quizFeedback"), $("quizMicBtn"), $("quizMicLabel")));
  $("quizCheckBtn").addEventListener("click", () => checkQuiz($("quizInput").value));
  $("quizInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("quizCheckBtn").click();
  });
  $("quizNextBtn").addEventListener("click", () => {
    quizIndex = (quizIndex + 1) % TOPICS.length;
    setQuizTopic(TOPICS[quizIndex]);
  });
  $("subjectSelect").addEventListener("change", () => {
    const match = TOPICS.find((t) => t.subject === $("subjectSelect").value);
    if (match) setQuizTopic(match);
  });

  setQuizTopic(TOPICS[0]);
  renderTeacher();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { TOPICS, findTopic, answerFor, checkQuizAnswer, normalize };
}
