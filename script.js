// ==========================================
// 【占卜結果資料區】
// 可在此集中修改占卜結果名稱、各項運勢及結語
// ==========================================
const fortuneResults = [
    {
        type: "✨ 大吉 ✨",
        work: "貴人相助，事半功倍",
        study: "思緒清晰，過目不忘",
        love: "桃花盛開，心想事成",
        money: "財源廣進，投資有回報",
        desc: "今日星象對你極為有利，所有的付出都將得到豐厚的回報。大膽去實踐你的想法吧！",
        closing: "幸運女神正對著你微笑呢！"
    },
    {
        type: "🌟 中吉 🌟",
        work: "平穩發展，有小突破",
        study: "穩紮穩打，漸入佳境",
        love: "溫馨平靜，互相理解",
        money: "收支平衡，偶有小偏財",
        desc: "這是一個安穩中帶有驚喜的日子，只要保持平常心，就能順利度過並獲得小確幸。",
        closing: "微小的光芒，也能照亮前進的路。"
    },
    {
        type: "⭐ 小吉 ⭐",
        work: "需多溝通，能解誤會",
        study: "稍感吃力，但能克服",
        love: "平淡是真，偶有波瀾",
        money: "緊守錢包，避免衝動",
        desc: "運勢平平，但這正是累積實力的好時機。稍微改變一下日常軌跡，說不定有意外收穫。",
        closing: "深呼吸，慢慢來比較快！"
    },
    {
        type: "💫 神祕吉 💫",
        work: "靈感湧現，創意爆發",
        study: "觸類旁通，另闢蹊徑",
        love: "驚喜相遇，不期而遇",
        money: "直覺敏銳，能抓良機",
        desc: "今日你的直覺特別準確，放下過多的理性分析，跟隨內心的指引去行動吧。",
        closing: "宇宙正在給你發出神祕的信號！"
    },
    {
        type: "🔥 突破吉 🔥",
        work: "打破僵局，迎來轉機",
        study: "茅塞頓開，理解飛躍",
        love: "勇敢表白，打破曖昧",
        money: "突破瓶頸，有新財源",
        desc: "困擾你許久的問題將在今天迎刃而解，拿出你的勇氣和決心，跨過那道坎！",
        closing: "破繭而出的蝴蝶是最美麗的！"
    },
    {
        type: "☕ 療癒吉 ☕",
        work: "適合充電，重新規劃",
        study: "勞逸結合，效率更高",
        love: "互相傾訴，心靈契合",
        money: "適合買份小禮物犒賞自己",
        desc: "今天是個適合放慢腳步的日子，不需要逼迫自己太緊，好好照顧自己的身心靈。",
        closing: "愛自己，是終身浪漫的開始。"
    },
    {
        type: "🛡️ 平安吉 🛡️",
        work: "墨守成規，安全第一",
        study: "複習舊業，溫故知新",
        love: "平淡如水，細水長流",
        money: "保守理財，避免風險",
        desc: "沒有大起大落，就是最好的消息。今天是個適合防守、鞏固基礎的日子。",
        closing: "平安就是最大的福氣。"
    },
    {
        type: "🤝 貴人吉 🤝",
        work: "團隊合作，無往不利",
        study: "得人指點，進步神速",
        love: "長輩介紹，意外合拍",
        money: "朋友相助，獲得資訊",
        desc: "別自己一個人埋頭苦幹，今天你要多與人交流，你的貴人就在你的身邊。",
        closing: "一個人走得快，但一群人走得遠。"
    },
    {
        type: "🏃 挑戰吉 🏃",
        work: "任務繁重，考驗耐心",
        study: "遇到難題，需多思考",
        love: "意見分歧，考驗包容",
        money: "意外支出，注意儲蓄",
        desc: "今天可能會有一些挑戰出現，但這些都是為了讓你變得更強大而準備的試金石。通關後將大有收穫！",
        closing: "風浪再大，也無法阻止你航向目標！"
    },
    {
        type: "🌈 奇蹟吉 🌈",
        work: "不可能變成可能",
        study: "超常發揮，令人驚豔",
        love: "宿命般的浪漫邂逅",
        money: "天降橫財，好運連連",
        desc: "千萬分之一的機率發生在你身上！今天充滿了無限可能，請張開雙臂迎接奇蹟。",
        closing: "相信魔法，魔法就會存在！"
    }
];

// ==========================================
// DOM 元素選取與互動邏輯
// ==========================================

const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const interactionArea = document.getElementById('interaction-area');
const loadingArea = document.getElementById('loading');
const resultArea = document.getElementById('result-area');
const subtitle = document.getElementById('subtitle');

// 結果欄位元素
const resType = document.getElementById('result-type');
const resWork = document.getElementById('res-work');
const resStudy = document.getElementById('res-study');
const resLove = document.getElementById('res-love');
const resMoney = document.getElementById('res-money');
const resDesc = document.getElementById('result-desc');
const resClosing = document.getElementById('result-closing');

// 點擊【進行占卜】按鈕
drawBtn.addEventListener('click', () => {
    // 隱藏按鈕與副標題，顯示水晶球載入動畫
    drawBtn.classList.add('hidden');
    subtitle.classList.add('hidden');
    loadingArea.classList.remove('hidden');

    // 模擬感應過程 (延遲 2 秒後來顯示結果)
    setTimeout(() => {
        showResult();
    }, 2000);
});

// 點擊【再占卜一次】按鈕
retryBtn.addEventListener('click', () => {
    // 隱藏結果區塊
    resultArea.classList.add('hidden');
    // 顯示互動區塊與初始狀態
    interactionArea.classList.remove('hidden');
    subtitle.classList.remove('hidden');
    drawBtn.classList.remove('hidden');
});

// 顯示抽籤結果的函數
function showResult() {
    // 隱藏載入動畫與整個互動區
    loadingArea.classList.add('hidden');
    interactionArea.classList.add('hidden');
    
    // 隨機抽取一個結果
    const randomIndex = Math.floor(Math.random() * fortuneResults.length);
    const result = fortuneResults[randomIndex];

    // 將資料填入 DOM
    resType.textContent = result.type;
    resWork.textContent = result.work;
    resStudy.textContent = result.study;
    resLove.textContent = result.love;
    resMoney.textContent = result.money;
    resDesc.textContent = result.desc;
    resClosing.textContent = result.closing;

    // 顯示結果區塊
    resultArea.classList.remove('hidden');
}
