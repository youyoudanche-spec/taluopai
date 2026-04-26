const majorArcana = [
  { name: "愚者", symbol: "✧", keyword: "开始、冒险", message: "新周期开始，放下旧负担，轻装前进会更顺。" },
  { name: "魔术师", symbol: "☽", keyword: "行动、掌控", message: "资源齐备，主动出击的效率会远超预期。" },
  { name: "女祭司", symbol: "◈", keyword: "直觉、洞察", message: "外界噪音很多，真正有效的信息在你内心。" },
  { name: "皇后", symbol: "❂", keyword: "丰盛、滋养", message: "人际与关系升温，温柔和耐心会带来好结果。" },
  { name: "皇帝", symbol: "♜", keyword: "秩序、责任", message: "先立规则再求速度，你的掌控力会明显提升。" },
  { name: "教皇", symbol: "✢", keyword: "传统、指引", message: "向有经验的人求助，可少走弯路。" },
  { name: "恋人", symbol: "♡", keyword: "选择、联结", message: "关键在于真诚表达，关系与合作将出现突破。" },
  { name: "战车", symbol: "⚚", keyword: "推进、胜利", message: "集中目标持续推进，本周将迎来阶段性成果。" },
  { name: "力量", symbol: "♆", keyword: "自信、韧性", message: "柔中带刚是你近期最强优势，稳住情绪就能赢。" },
  { name: "隐者", symbol: "⌖", keyword: "沉淀、反思", message: "放慢节奏会得到更清晰的方向感。" },
  { name: "命运之轮", symbol: "☼", keyword: "转机、循环", message: "停滞正在结束，抓住变化窗口就能翻盘。" },
  { name: "正义", symbol: "⚖", keyword: "平衡、公正", message: "理性判断和边界感，将帮你守住利益。" },
  { name: "倒吊人", symbol: "⌛", keyword: "等待、换位", message: "暂时停顿不是失败，而是必要的视角切换。" },
  { name: "死神", symbol: "☠", keyword: "结束、重生", message: "放下不再适合的事物，新的机会才会腾出空间。" },
  { name: "节制", symbol: "⚗", keyword: "调和、节奏", message: "把握分寸，稳步整合资源，成果会越来越稳。" },
  { name: "恶魔", symbol: "⛓", keyword: "束缚、欲望", message: "识别让你分心的诱因，主动断舍离会更轻松。" },
  { name: "高塔", symbol: "⚡", keyword: "突变、觉醒", message: "短期震荡后会有新秩序，别被表面变化吓退。" },
  { name: "星星", symbol: "✶", keyword: "疗愈、希望", message: "状态正在修复，持续投入会收到温柔回报。" },
  { name: "月亮", symbol: "☾", keyword: "潜意识、迷雾", message: "先求证再决策，别让情绪放大不确定性。" },
  { name: "太阳", symbol: "✺", keyword: "成功、明朗", message: "整体运势上扬，越主动展示，机会越多。" },
  { name: "审判", symbol: "☄", keyword: "觉醒、召唤", message: "过去的努力开始回响，迎来重要节点。" },
  { name: "世界", symbol: "◉", keyword: "完成、圆满", message: "一个阶段接近收尾，你将进入更高维度循环。" }
];

const spreadPresets = {
  "3": ["过去", "现在", "未来"],
  "5": ["现状", "挑战", "建议", "近期", "结果"],
  "10": ["现状", "阻碍", "潜意识", "过去", "目标", "近期", "你自己", "外界", "希望/恐惧", "最终走向"]
};

const spreadEl = document.getElementById("spread");
const drawBtn = document.getElementById("drawBtn");
const resetBtn = document.getElementById("resetBtn");
const resultEl = document.getElementById("result");
const spreadSizeEl = document.getElementById("spreadSize");

const cards = buildFullDeck();
let drawn = [];
let flippedCount = 0;
let hasStarted = false;
let backgroundMusic = null;
let currentSpreadSlots = [...spreadPresets["3"]];

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function buildFullDeck() {
  const suitConfig = {
    "权杖": { symbol: "🜂", theme: "行动", energy: "推进", baseMessage: "执行力提升，适合启动新计划。" },
    "圣杯": { symbol: "🜄", theme: "情感", energy: "连接", baseMessage: "情感流动增强，适合修复关系。" },
    "宝剑": { symbol: "🜁", theme: "思维", energy: "决策", baseMessage: "逻辑清晰度上升，适合做关键选择。" },
    "星币": { symbol: "🜃", theme: "现实", energy: "积累", baseMessage: "务实推进有回报，重视长期价值。" }
  };
  const ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "侍从", "骑士", "王后", "国王"];
  const rankKeywords = {
    "A": "开端", "2": "平衡", "3": "合作", "4": "稳固", "5": "冲突", "6": "调整", "7": "考验",
    "8": "加速", "9": "收束", "10": "阶段完成", "侍从": "消息", "骑士": "行动", "王后": "滋养", "国王": "掌控"
  };
  const minor = [];
  Object.keys(suitConfig).forEach((suit) => {
    ranks.forEach((rank) => {
      minor.push({
        name: `${suit}${rank}`,
        symbol: suitConfig[suit].symbol,
        arcana: "小阿卡纳",
        suit,
        keyword: `${suitConfig[suit].theme}、${rankKeywords[rank]}`,
        message: `${suitConfig[suit].baseMessage} 近期关键词是${rankKeywords[rank]}，建议按节奏稳步推进。`
      });
    });
  });
  return [...majorArcana.map((card) => ({ ...card, arcana: "大阿卡纳", suit: "大阿卡纳" })), ...minor];
}

function drawCardArt(canvas, card) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const seed = hashCode(card.name);
  const hueA = seed % 360;
  const hueB = (hueA + 70) % 360;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, `hsl(${hueA}, 75%, 22%)`);
  bg.addColorStop(1, `hsl(${hueB}, 72%, 15%)`);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.45, h * 0.22, 10, w * 0.45, h * 0.22, w * 0.55);
  glow.addColorStop(0, "rgba(255,255,255,0.34)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,232,186,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.46, w * 0.3, 0, Math.PI * 2);
  ctx.stroke();

  const sceneDrawer = {
    "太阳": () => {
      ctx.fillStyle = "rgba(255,220,120,0.92)";
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.36, w * 0.17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,222,146,0.9)";
      ctx.lineWidth = 4;
      for (let i = 0; i < 8; i += 1) {
        const a = (Math.PI * 2 * i) / 8;
        const x1 = w * 0.5 + Math.cos(a) * w * 0.22;
        const y1 = h * 0.36 + Math.sin(a) * w * 0.22;
        const x2 = w * 0.5 + Math.cos(a) * w * 0.31;
        const y2 = h * 0.36 + Math.sin(a) * w * 0.31;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    },
    "星星": () => {
      ctx.fillStyle = "rgba(255,246,205,0.9)";
      for (let i = 0; i < 16; i += 1) {
        const x = (seed * (i + 3)) % w;
        const y = (seed * (i + 7)) % Math.floor(h * 0.55);
        const r = 1 + (i % 3);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = "bold 78px serif";
      ctx.textAlign = "center";
      ctx.fillText("✶", w * 0.5, h * 0.42);
    },
    "命运之轮": () => {
      ctx.strokeStyle = "rgba(255,224,150,0.9)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.4, w * 0.23, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.4, w * 0.14, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i += 1) {
        const a = (Math.PI * 2 * i) / 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.4);
        ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.23, h * 0.4 + Math.sin(a) * w * 0.23);
        ctx.stroke();
      }
    },
    "圣杯": () => {
      ctx.fillStyle = "rgba(147,218,255,0.85)";
      ctx.beginPath();
      ctx.moveTo(w * 0.35, h * 0.24);
      ctx.quadraticCurveTo(w * 0.5, h * 0.1, w * 0.65, h * 0.24);
      ctx.lineTo(w * 0.6, h * 0.38);
      ctx.lineTo(w * 0.4, h * 0.38);
      ctx.closePath();
      ctx.fill();
    },
    "权杖": () => {
      ctx.strokeStyle = "rgba(255,210,146,0.9)";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(w * 0.3, h * 0.42);
      ctx.lineTo(w * 0.68, h * 0.2);
      ctx.stroke();
    },
    "宝剑": () => {
      ctx.fillStyle = "rgba(198,224,255,0.86)";
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.16);
      ctx.lineTo(w * 0.58, h * 0.42);
      ctx.lineTo(w * 0.42, h * 0.42);
      ctx.closePath();
      ctx.fill();
    },
    "星币": () => {
      ctx.fillStyle = "rgba(255,222,147,0.9)";
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.3, w * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const suitScene = card.suit && sceneDrawer[card.suit];
  if (sceneDrawer[card.name]) {
    sceneDrawer[card.name]();
  } else if (suitScene) {
    suitScene();
  } else {
    ctx.fillStyle = `hsla(${hueB},54%,34%,0.75)`;
    ctx.beginPath();
    ctx.moveTo(w * 0.12, h * 0.7);
    ctx.quadraticCurveTo(w * 0.33, h * 0.62, w * 0.5, h * 0.7);
    ctx.quadraticCurveTo(w * 0.67, h * 0.62, w * 0.88, h * 0.7);
    ctx.lineTo(w * 0.88, h);
    ctx.lineTo(w * 0.12, h);
    ctx.closePath();
    ctx.fill();
  }

  ctx.font = "bold 76px serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,245,222,0.94)";
  ctx.fillText(card.symbol, w * 0.5, h * 0.52);
}

function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createCardSlot(label, index) {
  const slot = document.createElement("article");
  slot.className = "card-slot";

  const title = document.createElement("p");
  title.className = "slot-title";
  title.textContent = label || `位置 ${index + 1}`;

  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.dataset.index = String(index);
  card.setAttribute("aria-label", `${label}位置塔罗牌`);

  const back = document.createElement("div");
  back.className = "card-face card-back";

  const front = document.createElement("div");
  front.className = "card-face card-front";
  front.innerHTML = `
    <div class="card-art"></div>
    <div class="card-info">
      <h3 class="card-title">未揭示</h3>
      <p class="card-keyword">点击翻牌</p>
    </div>
  `;

  card.append(back, front);
  card.addEventListener("click", onFlipCard);
  slot.append(title, card);
  return slot;
}

function renderBoard(slotsToRender = currentSpreadSlots) {
  spreadEl.innerHTML = "";
  slotsToRender.forEach((label, index) => {
    spreadEl.appendChild(createCardSlot(label, index));
  });
}

function renderWaitingBoard() {
  spreadEl.innerHTML = `
    <p class="spread-placeholder">点击「开始占卜」后，牌阵将显现</p>
  `;
}

function getCurrentSlots() {
  const count = spreadSizeEl ? Number(spreadSizeEl.value) : 3;
  return spreadPresets[String(count)] || spreadPresets["3"];
}

function startAmbientMusic() {
  if (backgroundMusic) {
    backgroundMusic.play().catch(() => {});
    return;
  }
  backgroundMusic = new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_5e2fa3c69f.mp3?filename=calm-meditation-112191.mp3");
  backgroundMusic.loop = true;
  backgroundMusic.volume = 0.28;
  backgroundMusic.play().catch(() => {});
}

function startDraw() {
  if (!hasStarted) {
    hasStarted = true;
    startAmbientMusic();
  }

  currentSpreadSlots = [...getCurrentSlots()];
  renderBoard(currentSpreadSlots);
  const drawCount = currentSpreadSlots.length;
  drawn = shuffle(cards).slice(0, drawCount);
  flippedCount = 0;

  document.querySelectorAll(".card").forEach((card, idx) => {
    card.classList.remove("flipped");
    card.disabled = false;
    const front = card.querySelector(".card-front");
    front.innerHTML = `
      <div class="card-art">
        <canvas class="card-canvas" width="360" height="520" aria-hidden="true"></canvas>
      </div>
      <div class="card-info">
        <h3 class="card-title">${drawn[idx].name}</h3>
        <p class="card-keyword">${drawn[idx].keyword}</p>
      </div>
    `;
    const canvas = front.querySelector(".card-canvas");
    drawCardArt(canvas, drawn[idx]);
  });

  resultEl.innerHTML = `
    <h2>你的运势解读</h2>
    <p class="placeholder">请依次翻开全部牌面，系统会生成你的近期运势解读...</p>
  `;
}

function onFlipCard(event) {
  if (!drawn.length) return;
  const card = event.currentTarget;
  if (card.classList.contains("flipped")) return;

  card.classList.add("flipped");
  card.disabled = true;
  flippedCount += 1;

  if (flippedCount === drawn.length) {
    showResult();
  }
}

function showResult() {
  const slots = currentSpreadSlots;
  const headline = drawn.slice(0, 3).map((card) => `【${card.name}】`).join(" · ");
  const dominant = drawn[0];
  const weekLevel = 65 + (hashCode(headline) % 31);
  const trend = weekLevel >= 85 ? "强势上升" : weekLevel >= 75 ? "稳步走高" : "先抑后扬";

  const perCardInterpretation = drawn
    .map((card, index) => {
      const pos = slots[index] || `位置 ${index + 1}`;
      return `${pos}【${card.name}】（${card.keyword}）：${card.message}`;
    })
    .join("\n\n");

  const comprehensive = `综合解读（近期 7 天）：你的运势指数为 ${weekLevel}/100，整体趋势为「${trend}」。从牌面组合看，你目前正处在“旧节奏收尾 + 新节奏开启”的过渡窗口，前半周更适合做梳理和定优先级，后半周更适合主动推进与对外表达。关系层面上，建议减少情绪化反应，采用“先确认事实、再表达立场”的沟通方式，你会明显感到阻力下降。事务层面上，最关键的是把注意力集中在 1-2 件高价值事项上，避免被临时任务反复打断；如果你能在未来 48 小时内先完成一个小里程碑，后续连锁好运会更容易被激活。财务与现实议题偏向稳健，不宜冲动冒进，适合做长期积累和结构优化。总体来说，这是一组“可通过主动策略放大好运”的牌面：你越有节奏、越专注、越坦诚，近期运势回升会越明显。`;

  const text = `本次抽牌：${headline}\n\n逐牌解读：\n${perCardInterpretation}\n\n${comprehensive}`;
  resultEl.innerHTML = `
    <h2>你的运势解读</h2>
    <p>${text.replace(/\n/g, "<br>")}</p>
  `;
}

drawBtn.addEventListener("click", startDraw);
if (spreadSizeEl) {
  spreadSizeEl.addEventListener("change", renderWaitingBoard);
}
resetBtn.addEventListener("click", () => {
  drawn = [];
  flippedCount = 0;
  renderWaitingBoard();
  resultEl.innerHTML = `
    <h2>你的运势解读</h2>
    <p class="placeholder">抽牌后将显示命运指引...</p>
  `;
});

renderWaitingBoard();
