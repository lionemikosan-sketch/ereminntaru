const types = {
  camera: {
    name: "カメラタイプ",
    group: "視覚優位",
    color: "#d9624b",
    summary: "写真のような二次元イメージで、見たものを記憶・再現しやすい傾向。",
    advice: "図、写真、色分け、見出し、ページの配置を手がかりにすると理解が進みやすいです。ノートは文章量を増やすより、視覚的なまとまりを作ると相性がよさそうです。"
  },
  threeD: {
    name: "3Dタイプ",
    group: "視覚優位",
    color: "#c79b3b",
    summary: "空間・位置・時間の流れを使って、立体的に理解しやすい傾向。",
    advice: "模型、地図、動画、実演、手順の流れ図が助けになります。頭の中で動かして考えられるので、全体像から細部へ入る進め方が合いやすいです。"
  },
  fantasy: {
    name: "ファンタジータイプ",
    group: "言語優位",
    color: "#776aa8",
    summary: "読んだり聞いたりした言葉から情景を映像化して考えやすい傾向。",
    advice: "物語、たとえ話、具体例、場面設定を使うと覚えやすくなります。抽象的な内容も、人物や状況を想像できる形に変換すると力を出しやすいです。"
  },
  dictionary: {
    name: "辞書タイプ",
    group: "言語優位",
    color: "#2f6f5e",
    summary: "文字や文章、概念、定義を言葉のまま整理して思考しやすい傾向。",
    advice: "定義、箇条書き、分類表、用語集、要約が強い味方です。先に言葉で枠組みを作り、その後に例題や図へ広げると安定しやすいです。"
  },
  radio: {
    name: "ラジオタイプ",
    group: "聴覚優位",
    color: "#4a6f93",
    summary: "話し言葉や音声情報を、言葉の響きや順序ごと処理しやすい傾向。",
    advice: "音読、講義音声、会話での説明、録音の聞き直しが向きます。覚えたい内容は声に出す、誰かに説明する、短いフレーズにするのが有効です。"
  },
  sound: {
    name: "サウンドタイプ",
    group: "聴覚優位",
    color: "#1f8a8a",
    summary: "音色、リズム、抑揚、音階などの音楽的な違いを捉えやすい傾向。",
    advice: "リズム、歌、イントネーション、環境音の手がかりが記憶を助けます。語学や暗記は一定の拍、メロディ、発音の違いと結びつけると入りやすいです。"
  }
};

const questions = [
  { text: "初めて会った人を思い出すとき、顔や服装の印象が先に浮かぶ。", scores: { camera: 2, threeD: 1 } },
  { text: "道順を覚えるとき、曲がり角や建物の見た目を手がかりにする。", scores: { threeD: 2, camera: 1 } },
  { text: "小説や説明文を読むと、場面が映像のように浮かびやすい。", scores: { fantasy: 2 } },
  { text: "新しい言葉を覚えるとき、意味や定義を言葉で整理すると残りやすい。", scores: { dictionary: 2 } },
  { text: "人の説明は、文字で読むより聞いたほうが頭に入りやすいことが多い。", scores: { radio: 2 } },
  { text: "音楽や声の高さ、リズムの違いに気づきやすい。", scores: { sound: 2 } },
  { text: "一度見た資料のどのあたりに何が書かれていたかを覚えている。", scores: { camera: 2 } },
  { text: "立体物の向きや構造を頭の中で回転させて考えられる。", scores: { threeD: 2 } },
  { text: "説明を聞くとき、頭の中で状況を物語のように組み立てる。", scores: { fantasy: 2, radio: 1 } },
  { text: "文章の要点を、見出しやキーワードに分けて整理するのが好き。", scores: { dictionary: 2 } },
  { text: "聞いたフレーズや相手の言い回しが、そのまま耳に残る。", scores: { radio: 2 } },
  { text: "言葉よりも、音の雰囲気やテンポで内容を思い出すことがある。", scores: { sound: 2 } },
  { text: "暗記するときは、蛍光ペンや色、図の配置が強い手がかりになる。", scores: { camera: 2 } },
  { text: "地図や間取りを見ると、実際に歩く感覚まで想像しやすい。", scores: { threeD: 2 } },
  { text: "たとえ話や具体的なエピソードがあると、内容を忘れにくい。", scores: { fantasy: 2 } },
  { text: "難しい内容は、まず言葉の意味を正確に確認したくなる。", scores: { dictionary: 2 } },
  { text: "会議や授業では、聞きながら理解するほうが流れをつかみやすい。", scores: { radio: 2 } },
  { text: "語学では発音、アクセント、イントネーションの違いが気になる。", scores: { sound: 2, radio: 1 } },
  { text: "昔の出来事を、写真の一場面のように思い出すことがある。", scores: { camera: 2, fantasy: 1 } },
  { text: "作業手順は、時間の流れや動きとして覚えるとやりやすい。", scores: { threeD: 2 } },
  { text: "文章を書くとき、先に場面やイメージが浮かび、それを言葉にする。", scores: { fantasy: 2 } },
  { text: "考えを深めるとき、単語、分類、関係性を並べて整理する。", scores: { dictionary: 2 } },
  { text: "電話で聞いた内容を、声の調子や会話の順番と一緒に覚えている。", scores: { radio: 2 } },
  { text: "歌やリズムに乗せると、数字や言葉を覚えやすい。", scores: { sound: 2 } },
  { text: "説明書は、文章より図や完成写真から見たくなる。", scores: { camera: 1, threeD: 2 } },
  { text: "スポーツやダンスの動きは、体の位置関係として理解しやすい。", scores: { threeD: 2 } },
  { text: "抽象的な説明でも、登場人物や場面に置き換えると理解しやすい。", scores: { fantasy: 2 } },
  { text: "要約や箇条書きを作ると、頭の中がすっきりする。", scores: { dictionary: 2 } },
  { text: "音声メモや誰かの説明を聞き返すと、内容が戻ってきやすい。", scores: { radio: 2 } },
  { text: "環境音やBGMが変わると、集中や気分が大きく変わる。", scores: { sound: 2 } },
  { text: "名前より顔を覚えるほうが得意だ。", scores: { camera: 2 } },
  { text: "旅行や移動の記憶は、位置関係やルートとして残りやすい。", scores: { threeD: 2 } },
  { text: "学んだ内容を絵本や映画のワンシーンのように思い出す。", scores: { fantasy: 2 } },
  { text: "新しい分野は、まず用語の体系やルールを押さえたい。", scores: { dictionary: 2 } },
  { text: "誰かの言葉を、声つきで頭の中に再生できることがある。", scores: { radio: 2 } },
  { text: "音程や和音、リズムのずれに比較的気づきやすい。", scores: { sound: 2 } },
  { text: "買い物リストや予定は、書いた場所や見た目で思い出す。", scores: { camera: 2, dictionary: 1 } },
  { text: "全体の構造や関係図をつかむと、細かい情報も理解しやすい。", scores: { threeD: 1, dictionary: 1 } },
  { text: "聞いた話を自分の中で映像化してから、人に説明することが多い。", scores: { fantasy: 2, radio: 1 } },
  { text: "短い音、声、リズムがきっかけで、関連する記憶が戻ることがある。", scores: { sound: 2, radio: 1 } }
];

const labels = [
  { label: "とても当てはまる", value: 4 },
  { label: "まあ当てはまる", value: 3 },
  { label: "どちらともいえない", value: 2 },
  { label: "あまり当てはまらない", value: 1 },
  { label: "当てはまらない", value: 0 }
];

const state = {
  current: 0,
  answers: JSON.parse(localStorage.getItem("cognitive-check-answers") || "[]")
};

const $ = (id) => document.getElementById(id);

function save() {
  localStorage.setItem("cognitive-check-answers", JSON.stringify(state.answers));
}

function renderTypes() {
  $("typeGrid").innerHTML = Object.entries(types).map(([key, type]) => `
    <article class="type-card" style="--accent:${type.color}">
      <h3>${type.group}: ${type.name}</h3>
      <p>${type.summary}</p>
    </article>
  `).join("");
}

function renderAnswers() {
  const answer = state.answers[state.current];
  $("answerStack").innerHTML = labels.map((item) => `
    <button class="answer-button" data-value="${item.value}" data-selected="${answer === item.value}" role="radio" aria-checked="${answer === item.value}">
      <span>${item.label}</span>
      <span class="answer-dot" aria-hidden="true"></span>
    </button>
  `).join("");

  document.querySelectorAll(".answer-button").forEach((button) => {
    button.addEventListener("click", () => {
      state.answers[state.current] = Number(button.dataset.value);
      save();
      if (state.current < questions.length - 1) {
        state.current += 1;
        renderQuestion();
      } else {
        renderQuestion();
      }
    });
  });
}

function renderQuestion() {
  const question = questions[state.current];
  const completed = state.answers.filter((answer) => answer !== undefined && answer !== null).length;
  $("quizCard").hidden = false;
  $("resultView").hidden = true;
  $("intro").hidden = true;
  $("typesPanel").hidden = true;
  $("questionText").textContent = question.text;
  $("questionTag").textContent = `質問 ${state.current + 1}`;
  $("progressText").textContent = `${state.current + 1} / ${questions.length}  回答済み ${completed}`;
  $("progressBar").style.width = `${((state.current + 1) / questions.length) * 100}%`;
  $("backButton").disabled = state.current === 0;
  $("nextButton").hidden = state.current === questions.length - 1;
  $("resultButton").hidden = state.current !== questions.length - 1;
  $("nextButton").disabled = state.answers[state.current] === undefined;
  $("resultButton").disabled = state.answers[state.current] === undefined;
  renderAnswers();
}

function scoreAnswers() {
  const totals = Object.fromEntries(Object.keys(types).map((key) => [key, 0]));
  const maxes = Object.fromEntries(Object.keys(types).map((key) => [key, 0]));

  questions.forEach((question, index) => {
    const answer = state.answers[index] ?? 0;
    Object.entries(question.scores).forEach(([key, weight]) => {
      totals[key] += answer * weight;
      maxes[key] += 4 * weight;
    });
  });

  return Object.keys(types).map((key) => ({
    key,
    ...types[key],
    raw: totals[key],
    max: maxes[key],
    percent: maxes[key] ? Math.round((totals[key] / maxes[key]) * 100) : 0
  })).sort((a, b) => b.percent - a.percent);
}

function renderResult() {
  const scores = scoreAnswers();
  const top = scores[0];
  $("quizCard").hidden = true;
  $("resultView").hidden = false;
  $("resultTitle").textContent = `いちばん高い傾向は「${top.name}」`;
  $("resultLead").textContent = `${top.group}の傾向が比較的強く出ました。認知特性は優劣ではなく、情報の受け取り方の癖として眺めるのが使いやすいです。`;
  $("adviceText").textContent = top.advice;
  $("scoreList").innerHTML = scores.map((score) => `
    <div class="score-row">
      <div class="score-label">
        <span>${score.group}: ${score.name}</span>
        <span>${score.percent}%</span>
      </div>
      <div class="score-meter">
        <div class="score-fill" style="--accent:${score.color}; width:${score.percent}%"></div>
      </div>
    </div>
  `).join("");
}

function start() {
  const firstBlank = state.answers.findIndex((answer) => answer === undefined || answer === null);
  state.current = firstBlank >= 0 ? firstBlank : Math.min(state.current, questions.length - 1);
  renderQuestion();
}

$("startButton").addEventListener("click", start);
$("showTypesButton").addEventListener("click", () => $("typesPanel").scrollIntoView({ behavior: "smooth" }));
$("backButton").addEventListener("click", () => {
  if (state.current > 0) {
    state.current -= 1;
    renderQuestion();
  }
});
$("nextButton").addEventListener("click", () => {
  if (state.current < questions.length - 1) {
    state.current += 1;
    renderQuestion();
  }
});
$("resultButton").addEventListener("click", () => {
  const missing = questions.findIndex((_, index) => state.answers[index] === undefined);
  if (missing >= 0) {
    state.current = missing;
    renderQuestion();
    return;
  }
  renderResult();
});
$("editButton").addEventListener("click", renderQuestion);
$("retakeButton").addEventListener("click", () => {
  state.answers = [];
  state.current = 0;
  save();
  renderQuestion();
});
$("resetButton").addEventListener("click", () => {
  if (confirm("回答をすべてリセットしますか？")) {
    state.answers = [];
    state.current = 0;
    save();
    renderQuestion();
  }
});

renderTypes();
