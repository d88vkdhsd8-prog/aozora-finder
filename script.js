const questions = [
  { text:"休日の午後、あなたが過ごしたいのは？", choices:[
    ["静かな場所で、ひとり考えごとをする","reflect"],["知らない街や場所へ出かける","adventure"],["誰かと話して、気持ちを分かち合う","human"],["不思議な世界に思いをめぐらせる","wonder"]] },
  { text:"物語を読むなら、どんな始まりに惹かれる？", choices:[
    ["心に残る、何気ない日常の一場面","human"],["謎や違和感が漂う出来事","mystery"],["見たことのない世界の描写","wonder"],["主人公の心の声や独白","reflect"]] },
  { text:"作品を読み終えたあと、残っていてほしいものは？", choices:[
    ["人の気持ちへの理解","human"],["驚きや発見","mystery"],["余韻や考えるきっかけ","reflect"],["わくわくする想像","wonder"]] },
  { text:"気になる物語の舞台は？", choices:[
    ["昔の日本や懐かしい町","human"],["旅先や遠い異国","adventure"],["現実とは少し違う世界","wonder"],["身近な街に潜む秘密","mystery"]] },
  { text:"登場人物にいちばん求める魅力は？", choices:[
    ["まっすぐな行動力","adventure"],["複雑でリアルな心の動き","reflect"],["意外な一面や秘密","mystery"],["優しさや人間らしさ","human"]] },
  { text:"本を選ぶとき、いちばん気になるのは？", choices:[
    ["テーマやメッセージ","reflect"],["先が気になる展開","mystery"],["世界観や設定","wonder"],["人物同士の関係","human"]] },
  { text:"少し疲れた日に読みたいのは？", choices:[
    ["心があたたかくなる話","human"],["日常を忘れられる冒険","adventure"],["静かに自分と向き合える話","reflect"],["不思議で幻想的な話","wonder"]] },
  { text:"物語の中で気になる要素は？", choices:[
    ["隠された真実","mystery"],["人と人とのすれ違い","human"],["未知の場所や出来事","adventure"],["夢や空想のような情景","wonder"]] },
  { text:"どちらかというと、あなたの考え方は？", choices:[
    ["理由をじっくり考えて納得したい","reflect"],["まず動いて確かめたい","adventure"],["小さな違和感によく気づく","mystery"],["自由に想像を広げるのが好き","wonder"]] },
  { text:"読書のテンポはどれが好み？", choices:[
    ["ゆっくり味わいたい","reflect"],["次々に展開してほしい","adventure"],["少しずつ謎が解けてほしい","mystery"],["場面の空気に浸りたい","human"]] },
  { text:"心に残る一文があるとしたら？", choices:[
    ["人間の本質を突く言葉","reflect"],["勇気をくれる言葉","adventure"],["誰かを思う優しい言葉","human"],["世界の見え方が変わる言葉","wonder"]] },
  { text:"物語の結末はどんなものが好き？", choices:[
    ["読み終えて考え続ける結末","reflect"],["意外な真相が明かされる結末","mystery"],["希望を感じる結末","adventure"],["余韻のある美しい結末","wonder"]] },
  { text:"気になるテーマは？", choices:[
    ["友情や愛情、家族","human"],["正義や秘密、真実","mystery"],["自由や挑戦、旅","adventure"],["夢や孤独、自分探し","reflect"]] },
  { text:"物語に求める「非日常」は？", choices:[
    ["知らない時代を体験すること","adventure"],["人の心の奥をのぞくこと","reflect"],["現実の裏側にある謎","mystery"],["幻想的な世界へ行くこと","wonder"]] },
  { text:"最後に、今の気分に近いのは？", choices:[
    ["誰かの気持ちに触れたい","human"],["刺激や新鮮さがほしい","adventure"],["じっくり考える時間がほしい","reflect"],["不思議な世界に浸りたい","wonder"],["謎を解くように読みたい","mystery"]] }
];

const types = {
  reflect:{name:"思索する読書家",desc:"言葉の奥にある意味や、人の心の揺れをじっくり味わうタイプ。読み終えたあとも、物語について考える時間を楽しめそう。"},
  adventure:{name:"冒険する開拓者",desc:"新しい景色や出来事に心が動くタイプ。未知の世界へ踏み出す主人公と一緒に、物語の旅を楽しめそう。"},
  human:{name:"心をつなぐ共感者",desc:"人との関わりや、ささやかな感情の変化に惹かれるタイプ。登場人物の気持ちに寄り添いながら読めそう。"},
  wonder:{name:"想像を広げる夢想家",desc:"現実から少し離れた世界や、自由な発想が好きなタイプ。物語ならではの不思議な景色を楽しめそう。"},
  mystery:{name:"真実を追う探究者",desc:"小さな違和感や隠された真実が気になるタイプ。手がかりを追いながら、物語の奥へ進むのが好きそう。"}
};

// 作品データは診断動作を確認するための候補です。公開前に青空文庫の収録状況・作品ページ・権利表示を確認してください。
const books = {
  reflect:[
    {title:"こころ",author:"夏目漱石",genre:"人間・心理",reason:"人の心の奥や、他者との距離についてじっくり考えられる作品。"},
    {title:"夢十夜",author:"夏目漱石",genre:"幻想・短編",reason:"夢のような十の物語が、読み終えたあとにも不思議な余韻を残します。"},
    {title:"高瀬舟",author:"森鴎外",genre:"人間・思索",reason:"短い物語の中に、価値観や人間について考える問いが込められています。"}
  ],
  adventure:[
    {title:"走れメロス",author:"太宰治",genre:"友情・冒険",reason:"信頼を胸に走る主人公の姿から、行動する力を感じられます。"},
    {title:"十五少年漂流記",author:"ジュール・ヴェルヌ（訳者版による）",genre:"冒険",reason:"未知の環境で知恵を出し合う、冒険物語のわくわくを味わえます。"},
    {title:"海底二万里",author:"ジュール・ヴェルヌ（訳者版による）",genre:"冒険・科学",reason:"未知の海の世界をめぐる旅が、好奇心を刺激してくれます。"}
  ],
  human:[
    {title:"小さな王国",author:"谷崎潤一郎",genre:"人間・短編",reason:"人間関係の機微や、子どもたちの世界の面白さに触れられます。"},
    {title:"ごん狐",author:"新美南吉",genre:"心あたたまる物語",reason:"相手を思う気持ちとすれ違いについて、静かに考えさせられる作品。"},
    {title:"手袋を買いに",author:"新美南吉",genre:"心あたたまる物語",reason:"親子の思いやりが伝わる、やさしい読後感の物語です。"}
  ],
  wonder:[
    {title:"銀河鉄道の夜",author:"宮沢賢治",genre:"幻想・SF",reason:"星空を旅するような世界観と、深い余韻を楽しめます。"},
    {title:"注文の多い料理店",author:"宮沢賢治",genre:"不思議・短編",reason:"不思議な出来事が続く、想像力をくすぐる物語です。"},
    {title:"山月記",author:"中島敦",genre:"幻想・人間",reason:"現実と幻想が交わる物語を通して、自分自身について考えられます。"}
  ],
  mystery:[
    {title:"D坂の殺人事件",author:"江戸川乱歩",genre:"探偵・ミステリー",reason:"観察と推理を楽しみながら、謎の先にある真相を追えます。"},
    {title:"心理試験",author:"江戸川乱歩",genre:"探偵・ミステリー",reason:"心理と推理が交差する展開で、探究心をくすぐります。"},
    {title:"藪の中",author:"芥川龍之介",genre:"謎・人間",reason:"複数の証言から真実を考える、読み手に問いを残す作品です。"}
  ]
};

const $ = (id) => document.getElementById(id);
const startButton = $("start-button"), quizSection = $("quiz-section"), resultSection = $("result-section");
let current = 0, answers = [];

function showQuiz() {
  $("top").classList.add("hidden");
  document.querySelector(".intro").classList.add("hidden");
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  current = 0; answers = [];
  renderQuestion();
  quizSection.scrollIntoView({behavior:"smooth"});
}
function renderQuestion() {
  const q = questions[current];
  $("question-count").textContent = `QUESTION ${String(current+1).padStart(2,"0")} / ${questions.length}`;
  $("progress-percent").textContent = `${Math.round((current+1)/questions.length*100)}%`;
  $("progress-fill").style.width = `${(current+1)/questions.length*100}%`;
  $("question-text").textContent = q.text;
  $("choices").innerHTML = "";
  q.choices.forEach(([label,key], index) => {
    const button = document.createElement("button");
    button.className = "choice" + (answers[current] === key ? " selected" : "");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", answers[current] === key ? "true" : "false");
    button.addEventListener("click", () => {
      answers[current] = key;
      [...$("choices").children].forEach(el => {el.classList.remove("selected");el.setAttribute("aria-pressed","false");});
      button.classList.add("selected"); button.setAttribute("aria-pressed","true");
      $("next-button").disabled = false;
      $("selection-hint").textContent = "選択済み";
    });
    $("choices").appendChild(button);
  });
  $("back-button").disabled = current === 0;
  $("next-button").disabled = !answers[current];
  $("next-button").textContent = current === questions.length-1 ? "結果を見る →" : "次へ →";
  $("selection-hint").textContent = answers[current] ? "選択済み" : "選択肢を選んでね";
}
function showResult() {
  const scores = {reflect:0,adventure:0,human:0,wonder:0,mystery:0};
  answers.forEach(key => scores[key]++);
  const winner = Object.keys(scores).sort((a,b) => scores[b]-scores[a])[0];
  const pool = books[winner];
  // 同点時も毎回同じ候補になりすぎないよう、同点タイプから最初の最高得点を採用
  const book = pool[(answers.filter(x => x === winner).length + answers.length) % pool.length];
  $("type-name").textContent = types[winner].name;
  $("type-description").textContent = types[winner].desc;
  $("book-title").textContent = book.title;
  $("book-author").textContent = book.author;
  $("book-genre").textContent = book.genre;
  $("recommend-reason").textContent = book.reason;
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({behavior:"smooth"});
}
startButton.addEventListener("click", showQuiz);
$("next-button").addEventListener("click", () => {
  if (!answers[current]) return;
  if (current === questions.length-1) showResult();
  else {current++;renderQuestion();}
});
$("back-button").addEventListener("click", () => {if(current>0){current--;renderQuestion();}});
$("retry-button").addEventListener("click", showQuiz);
$("home-button").addEventListener("click", () => {
  resultSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  $("top").classList.remove("hidden");
  document.querySelector(".intro").classList.remove("hidden");
  $("top").scrollIntoView({behavior:"smooth"});
});
