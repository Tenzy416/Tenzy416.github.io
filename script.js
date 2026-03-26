/* =============================================
   神秘占卜閣 — script.js
   =============================================

   ▼ 若要自訂占卜主題，只需修改下方 FORTUNE_DATA 即可：
     - name       : 運勢類型名稱（顯示在徽章）
     - title      : 結果大標題（顯示在卡片頂部）
     - quote      : 結語（有趣或鼓勵的一句話）
     - aspects    : 四個面向分析
         icon     : emoji 圖示
         label    : 面向名稱
         stars    : 星星評分字串（可用 ⭐ 組合）
         desc     : 簡短說明
     - bgAccent   : 卡片邊框發光顏色（可選，預設紫色）
   ============================================= */

// =============================================
// 【占卜資料庫】— 集中修改區
// =============================================
const FORTUNE_DATA = [
  {
    name: "大吉",
    title: "✨ 紫氣東來·萬事如意",
    quote: "今天是宇宙特地為你準備的禮物，記得把握！",
    bgAccent: "#a855f7",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐⭐⭐", desc: "貴人相助，升職加薪指日可待。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐⭐", desc: "思路清晰，考試如有神助。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐⭐", desc: "桃花盛開，遇見心動之人。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐⭐⭐", desc: "財源廣進，小心意外之財。" }
    ]
  },
  {
    name: "吉",
    title: "🌟 星光護佑·前程似錦",
    quote: "風雨過後見彩虹，堅持就是你最大的武器。",
    bgAccent: "#60a5fa",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐⭐", desc: "穩步前進，努力被看見。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐", desc: "學習順暢，新知識如水流入。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐", desc: "關係升溫，彼此越來越靠近。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐⭐", desc: "收入穩定，投資小勝。" }
    ]
  },
  {
    name: "中吉",
    title: "🌙 月華流光·靜待花開",
    quote: "慢慢來比較快，此刻的積累是明日的綻放。",
    bgAccent: "#34d399",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐", desc: "平穩發展，沉住氣靜待時機。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐", desc: "努力成效漸顯，別放棄。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐", desc: "感情平淡而溫馨，細水長流。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐", desc: "量入為出，謹慎理財最穩當。" }
    ]
  },
  {
    name: "小吉",
    title: "🌸 春風拂面·微光漸明",
    quote: "每一步微小的進展，都是偉大旅程的一部分。",
    bgAccent: "#f472b6",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐", desc: "小有成果，保持熱情。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐", desc: "需多花時間複習，成效可期。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐", desc: "意外邂逅讓你心跳加速。" },
      { icon: "💰", label: "財運", stars: "⭐⭐", desc: "開銷略增，記帳有助於控制。" }
    ]
  },
  {
    name: "平",
    title: "🍃 平靜如水·蓄勢待發",
    quote: "平靜的湖面下，擁有改變世界的力量。",
    bgAccent: "#6b7280",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐", desc: "普通的一天，做好份內事。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐", desc: "維持現有步調，勿鬆懈。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐", desc: "感情需要多一點主動。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐", desc: "收支相抵，財務持平。" }
    ]
  },
  {
    name: "逆轉吉",
    title: "⚡ 逆風飛翔·破繭而出",
    quote: "最黑暗的地方，往往就在黎明之前。你就是那道光。",
    bgAccent: "#fbbf24",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐", desc: "困境中見轉機，勇敢提出想法。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐", desc: "臨時抱佛腳意外有效今天。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐", desc: "舊情人傳訊？保持冷靜。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐", desc: "意外小收入讓你破涕為笑。" }
    ]
  },
  {
    name: "末吉",
    title: "🌊 浪底翻騰·潛龍勿用",
    quote: "今天低調，明天閃耀。韜光養晦是一種智慧。",
    bgAccent: "#38bdf8",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐", desc: "不宜大動作，靜觀其變。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐", desc: "專注基礎，別急著求快。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐", desc: "多聆聽，少說話，感情加分。" },
      { icon: "💰", label: "財運", stars: "⭐⭐", desc: "暫緩大型消費，等待時機。" }
    ]
  },
  {
    name: "趣味吉",
    title: "🎲 命運惡作劇·笑著走人",
    quote: "今天宇宙說要考驗你的幽默感——你通過了！",
    bgAccent: "#fb923c",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐", desc: "今天最佳工作成果：準時下班。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐", desc: "靈感從廁所傳來，記得記下。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐", desc: "對方對你的迷糊感到心動。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐", desc: "意外找到塵封紅包，小賺！" }
    ]
  },
  {
    name: "凶中帶吉",
    title: "🔥 鳳凰涅槃·浴火重生",
    quote: "挑戰是宇宙送給強者的禮物，而你正是那個強者。",
    bgAccent: "#ef4444",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐", desc: "壓力大，但解決後成就滿滿。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐", desc: "考卷難，但你比你想的更聰明。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐", desc: "爭吵後的和好讓感情更深。" },
      { icon: "💰", label: "財運", stars: "⭐⭐", desc: "破財消災，往後反而好運連連。" }
    ]
  },
  {
    name: "開悟吉",
    title: "🧘 因果圓滿·豁然開朗",
    quote: "你已經擁有所有答案，只需靜下心來傾聽自己。",
    bgAccent: "#a3e635",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐⭐", desc: "靈感爆發，創意方案令人驚豔。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐", desc: "豁然貫通，複雜概念突然秒懂。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐", desc: "清楚了解自己要什麼，感情更穩。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐⭐", desc: "審視財務結構，找到省錢好方法。" }
    ]
  },
  {
    name: "隱者吉",
    title: "🌌 星辰指路·獨行千里",
    quote: "有時候，最遠的路反而是最直的路。",
    bgAccent: "#818cf8",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐", desc: "獨立作業效果最好，別怕單打獨鬥。" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐", desc: "自習效果勝過讀書會，享受獨處。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐", desc: "先愛自己，才能好好愛別人。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐", desc: "慢錢穩當，別被快錢迷惑。" }
    ]
  },
  {
    name: "超爆吉",
    title: "🚀 宇宙加持·無敵今天",
    quote: "今天你就是宇宙的寵兒，趕快去買彩券（誤）！",
    bgAccent: "#fbbf24",
    aspects: [
      { icon: "💼", label: "工作運", stars: "⭐⭐⭐⭐⭐", desc: "你說什麼老闆都說好，善加利用！" },
      { icon: "📚", label: "學業運", stars: "⭐⭐⭐⭐⭐", desc: "過目不忘，今天背什麼都進腦袋。" },
      { icon: "💕", label: "愛情運", stars: "⭐⭐⭐⭐⭐", desc: "魅力值爆表，全場眼光都在你身上。" },
      { icon: "💰", label: "財運", stars: "⭐⭐⭐⭐⭐", desc: "錢包充實感爆棚，記得存起來！" }
    ]
  }
];

// =============================================
// 星空 Canvas — 背景效果
// =============================================
(function initStars() {
  const canvas = document.getElementById("starCanvas");
  const ctx = canvas.getContext("2d");

  let stars = [];
  const STAR_COUNT = 120;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        r:     Math.random() * 1.4 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.008 + 0.003,
        dir:   Math.random() > 0.5 ? 1 : -1
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1 || s.alpha <= 0) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 200, 255, ${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(drawStars);
  }

  window.addEventListener("resize", () => { resize(); createStars(); });
  resize();
  createStars();
  drawStars();
})();

// =============================================
// 占卜邏輯
// =============================================
const inputSection   = document.getElementById("inputSection");
const diviningSection = document.getElementById("diviningSection");
const resultSection  = document.getElementById("resultSection");
const divineBtn      = document.getElementById("divineBtn");
const againBtn       = document.getElementById("againBtn");
const nameInput      = document.getElementById("nameInput");
const resultCard     = document.getElementById("resultCard");
const resultBadge    = document.getElementById("resultBadge");
const resultTitle    = document.getElementById("resultTitle");
const aspectsGrid    = document.getElementById("aspectsGrid");
const resultQuote    = document.getElementById("resultQuote");

/** 隨機選取一筆運勢 */
function pickFortune() {
  const idx = Math.floor(Math.random() * FORTUNE_DATA.length);
  return FORTUNE_DATA[idx];
}

/** 產生星星 HTML（已含文字） */
function renderAspects(aspects) {
  return aspects.map((a, i) => {
    // 對應 CSS class
    const classMap = ["aspect-work", "aspect-study", "aspect-love", "aspect-money"];
    return `
      <div class="aspect-item ${classMap[i] || ''}">
        <div class="aspect-icon">${a.icon}</div>
        <div class="aspect-label">${a.label}</div>
        <div class="aspect-stars">${a.stars}</div>
        <div class="aspect-desc">${a.desc}</div>
      </div>`;
  }).join("");
}

/** 顯示結果卡片 */
function showResult(fortune, name) {
  const displayName = name ? `${name}，` : "";
  resultBadge.textContent = fortune.name;
  resultTitle.textContent = fortune.title;
  aspectsGrid.innerHTML   = renderAspects(fortune.aspects);
  resultQuote.textContent = `❝ ${displayName}${fortune.quote} ❞`;

  // 卡片邊框發光顏色
  if (fortune.bgAccent) {
    resultCard.style.borderColor = fortune.bgAccent + "55";
    resultCard.style.boxShadow   =
      `0 8px 40px ${fortune.bgAccent}33, inset 0 1px 0 rgba(255,255,255,0.08)`;
  }

  // 淡入動畫
  resultCard.classList.remove("reveal-anim");
  void resultCard.offsetWidth; // reflow
  resultCard.classList.add("reveal-anim");
}

/** 占卜流程 */
function doDivination() {
  const name = nameInput.value.trim();

  // 切換到「占卜中」畫面
  inputSection.classList.add("hidden");
  resultSection.classList.add("hidden");
  diviningSection.classList.remove("hidden");

  // 模擬命運計算（隨機延遲 1.5 ~ 2.5 秒）
  const delay = 1500 + Math.random() * 1000;
  setTimeout(() => {
    const fortune = pickFortune();

    diviningSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    showResult(fortune, name);
  }, delay);
}

/** 事件掛載 */
divineBtn.addEventListener("click", doDivination);

// Enter 鍵也能觸發
nameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") doDivination();
});

againBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  inputSection.classList.remove("hidden");
  nameInput.focus();
});
