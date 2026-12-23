function pickRandomText(texts) {
  if (!Array.isArray(texts)) {
    throw new TypeError("texts must be an array.");
  }
  if (texts.length === 0) {
    throw new RangeError("texts must not be empty.");
  }

  return texts[Math.floor(Math.random() * texts.length)];
}

const starRiddleMarker = "猜猜看，我們是誰";

const textParts = [
  {
    label: "【白樺之森】",
    sequential: true,
    texts: [
      "你在山腰的一個公車站下了車，跟隨路標的指引，進入這座森林。",
      "這裡曾經是打卡勝地，聽說湖畔的風景特別美，但實在偏遠，現在又是淡季，四周不見人影。",
      "木棧道旁的白樺木矗立，風聲沙沙，你總覺得有雙眼睛盯著你......是白樺木吧。",
      "在光無法企及的森林裡有什麼呢？<br>\
      出發吧，新生的星光！向著迷霧、向著深淵，向著未知的篇章。"
    ]
  },
  {
    label: "【森林使者的六問】",
    requiresOrdering: true,
    texts: [
      "木棧道的不遠處傳來噠噠聲，靠近一看，兩隻迷你馬在木質舞台上跳舞。<br>\
      「啊，啊！兩匹馬兒在這小小的城市遊巡，他們是彼岸的使者，他們區分善惡，他們——」<br>\
      那隻純白的鸚鵡好像是這齣戲的旁白？<br>\
      「忘詞了。」<br>\
      鸚鵡忘詞了，那一紅一黑兩匹馬看起來很不高興，馬蹄敲擊舞台，噠噠、咚，未完成的戲目就在三隻小動物的打鬧中被忘記了。<br>\
      「別打了，別打了——我的羽毛要掉了，啊！」<br>\
      【未完成的第？問】",
      
      "一位金髮少年出現，手裡抓著一隻撲騰的兔子。<br>\
      「哎呀，客人是今天來嗎？歡迎歡迎！」少年高舉雙手向你表示歡迎，兔子則趁機跳走了。<br>\
      「兔子！我我我快點出題！早上四隻腳中午兩隻腳晚上三隻腳請問這個東西有幾個眼睛！嗚哇我要去追兔子了！對了對了我是獵人，要記得我噢！」<br>\
      【小獵人的第？問】",

      "白樺木睜開眼，發出咕嚕嚕的響聲。<br>\
      「迷途的星光，讓我給你一些提示吧。」白樺木睜開眼，給你一個指引。<br>\
      「第一問在日夜的間隙、當日月交替時，可惜兩位使者未能親自出題。」<br>\
      「老樹給你的指引是第三問。」<br>\
      【白樺木的第三問】",

      "森林裡突然起了霧，身後傳來一個低沉的聲音。<br>\
      「迷失方向的訪客，或許你需要一些幫助......」你回頭看見那人身形高大，不過黑袍遮住了臉。<br>\
      「我是這座森林裡的巫師、迷霧中的執燈人，別擔心，我可不吃小孩，呵呵......」<br>\
      「好啦，說回正題——」<br>\
      <strong>你所追尋的目標，在道路的盡頭</strong><br>\
      「注意腳邊、注意方向......別再進到迷霧裡囉。」巫師將燈籠遞給你，讓你沿著步道繼續前進。<br>\
      「待會見，我的星光。」<br>\
      巫師的聲音與身影一同消失在迷霧中，而你在燈油耗盡的前一刻總算回到晴空之下。<br>\
      【不存在的第？問】",

      "一隻烏鴉停在你面前。<br>\
      烏鴉的腳上綁著一張紙條，他靈巧地解開繩結，將紙條遞給你。<br>\
      【預言家的斗篷是五彩斑斕的黑，在天上盤旋，向路過的旅人講解森林的規則。】<br>\
      【森林中有一隻狼人、一位獵人、一個守衛、孤單的巫師與兩個平民，當然還有預言家。請問：森林裡有幾個人？】<br>\
      【預言家的第？問】",

      "三隻小松鼠在你身旁繞圈，隨後帶你來到一個樹墩坐下。<br>\
      三隻小松鼠搬來三顆小小的玻璃珠，一顆金黃、一顆湛藍，最後一顆是透明的。<br>\
      將玻璃珠交給你後，小松鼠又合力搬來一個小木盒，木盒裡有張紙條：將玻璃珠分給小松鼠們，有幾種方法呢？<br>\
      【小松鼠的第？問】"
    ]
  },
  {
    label: "【白樺棧道的盡頭】",
    sequential: true,
    texts: [
      "「叮咚！回答正確！」<br>",
      "小小的獵人再次出現，這次小兔子乖乖待在他腳邊。<br>",
      "「光找到了方向，那就是——」<br>",
      "烏鴉從你眼前掠過，再次睜開眼，你已抵達道路的盡頭，手中不知何時出現了一個黑色蝴蝶結。<br>",
      "「待會見，小星光。」<br>獲得道具-【黑色蝴蝶結】"
    ]
  },
  {
    label: "【更遠的地方】",
    sequential: true,
    texts: [
      "迷途的旅人在白樺森林中遇到了烈日與明月、白鳥與黑鴉，他們歡迎你的到來，並為你指明方向。",
      "你也見過那黑袍巫師與金髮獵人，在那迷霧之中、在那謎團之中。",
      "迷途的旅人，你可還記得預言家的紙條？<br>",
      "<strong>森林中有一隻狼人、一位獵人、一個守衛、孤單的巫師與兩個平民，當然還有預言家。</strong>",
      "森林中有座高塔，高塔頂端那人能實現所有願望。<br>\
      總有人因此到訪......",
      "森林中有座高塔，塔內有獨屬於塔的規則。<br>\
      解開謎題、遵循規則、登上塔，向他許願。<br>",
      "<strong>⟡ 六芒星的謎題</strong><br>\
      前往星光所在之處解開謎題",
      "<small>玩家將作為故事的主角展開冒險</small>"

    ]
  },
  {
    label: "【星光所在之處】",
    repeatable: true,
    texts: [
      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【一閃一閃亮晶晶】<br>【天上掛著六芒星】<br>\
      獲得星光× <dice6> ",

      "<strong>⟢ 追尋星光的足跡</strong>\
      【群星在歌唱】<br>【群星在尋找】<br>【星光的足跡】<br>\
      還請星光在此歌唱。\
      <small>擲3d6，結果大於等於12時獲得【星光】×6</small>\
      (輸出<dice6>+<dice6>+<dice6>=總和)",

      "<strong>⟢ 追尋星光的足跡</strong>\
      <br>【群星在閃耀】<br>【群星在尋找】<br>【星光的足跡】\
      還請星光在此一舞。\
      <small>擲3d6，結果大於等於12時獲得【星光】×6</small>\
      (輸出<dice6>+<dice6>+<dice6>=總和)",


      "<strong>⟡ 追尋星光的足跡</strong>\
      【銀月高懸於天】\
      【星光】數量歸0\
      獲得道具【銀月之證】×1",

      "<strong>⟢ 追尋星光的足跡</strong>\
      「一閃一閃亮晶晶」\
      「漫天都是小星星」\
      「「猜猜看，我們是誰？」」\
      輸入文字回答，至多嘗試三次，此後不再出現"

    ]
  },
  {
    label: "【星光築成的高塔】",
    sequential: true,
    terminal: true,
    texts: [
      
      "<strong>【星光築成的高塔】</strong>"
    ]
  },
  {
    label: "【星光墜落之塔】",
    sequential: true,
    terminal: true,
    texts: [

      "<strong>【星光墜落之塔】</strong>"
    
    ]
  }
];
const starlightThresholdStory = [
  "星光沿著軌道前行，來到這片土地。",
  "火焰般的山林裡有座白色高塔。塔身華麗，繁複而精美的大理石雕刻被藤蔓爬上，許是好些年未有人打理，但你仍能看出建造者的用心。",
  "星光沿著步道前行，來到這座森林。",
  "世界是如此寬廣，如同你的旅途，自遠方而來、於久遠終結。是什麼風把你吹到這了？是什麼吸引你來到此處？是夢、是希望，是命運。",
  "星光沿著廊道前行，進入這座高塔。",
  "天幕像無數寶石灑在仙子織成的綢緞之上，那是無一詞彙能形容的美。高塔又是哪位匠人的傑作？你想起迷霧中那位黑袍巫師。"
].join("<br><br>");
const remainingTexts = textParts.map((part) => [...part.texts]);
const orderingPartIndex = textParts.findIndex((part) => part.requiresOrdering);
const starlightPartIndex = textParts.findIndex((part) => part.label.includes("【星光所在之處】"));
const builtTowerPartIndex = textParts.findIndex((part) => part.label === "【星光築成的高塔】");
const fallenTowerPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔】");

const randomTextButton = document.querySelector("#random-text-button");
const randomTextPart = document.querySelector("#random-text-part");
const randomTextOutput = document.querySelector("#random-text-output");
const starlightCount = document.querySelector("#starlight-count");
const starRiddleForm = document.querySelector("#star-riddle-form");
const starRiddleAnswer = document.querySelector("#star-riddle-answer");
const starRiddleFeedback = document.querySelector("#star-riddle-feedback");
const textOrderContainer = document.querySelector("#text-order-container");
const textOrderList = document.querySelector("#text-order-list");
const backpackEmpty = document.querySelector("#backpack-empty");
const backpackInstructions = document.querySelector("#backpack-instructions");
const backpackItemsList = document.querySelector("#backpack-items");
const checkTextOrderButton = document.querySelector("#check-text-order");
const textOrderFeedback = document.querySelector("#text-order-feedback");
const randomTextHistoryContainer = document.querySelector("#random-text-history-container");
const randomTextHistory = document.querySelector("#random-text-history");
const randomTextHistoryPlaceholder = document.querySelector("#random-text-history-placeholder");
const drawnTexts = [];
const recordedPartLabels = new Set();
let currentPartIndex = 0;
let typingTimer = null;
let draggedItem = null;
let draggedItemList = null;
let typingCharacters = [];
let typingCharacterIndex = 0;
let starlight = 0;
let starlightThresholdStoryShown = false;
let starRiddleAttempts = 0;
let starRiddleSolved = false;
let starRiddleConsumed = false;
let starRiddlePromptPending = false;
let pendingStoryPartIndex = null;

function updateStarlightDisplay() {
  starlightCount.textContent = `目前星光：${starlight}`;
  starlightCount.hidden = currentPartIndex !== starlightPartIndex;
}

function rollD6() {
  return Math.floor(Math.random() * 6) + 1;
}

function removeParentheticalText(text) {
  return text.replace(/\([^()]*\)|（[^（）]*）/g, "");
}

function resolveTextEffects(text) {
  let resolvedText = removeParentheticalText(text);

  resolvedText = resolvedText.replace(/【星光】數量歸\s*0/gi, (instruction) => {
    starlight = 0;
    return instruction;
  });

  const threeDiceRule = resolvedText.match(
    /擲\s*3d6[\s\S]*?結果(大於等於|大於)\s*(\d+)\s*時獲得【星光】[×x]\s*(\d+)/i
  );
  if (threeDiceRule) {
    const rolls = [rollD6(), rollD6(), rollD6()];
    const total = rolls.reduce((sum, roll) => sum + roll, 0);
    const [, comparison, thresholdText, rewardText] = threeDiceRule;
    const threshold = Number(thresholdText);
    const reward = Number(rewardText);
    const meetsCondition = comparison === "大於等於" ? total >= threshold : total > threshold;

    if (meetsCondition) {
      starlight += reward;
    }

    resolvedText = resolvedText.replace(
      /擲\s*3d6/i,
      `擲3d6，${rolls.join("+")}=${total}`
    );
  }

  const pointChangePattern = /(獲得|增加|得到|失去|減少|扣除|消耗)\s*(<dice6>|\d+)\s*點星光/gi;
  resolvedText = resolvedText.replace(pointChangePattern, (match, action, amountText) => {
    const amount = amountText.toLowerCase() === "<dice6>" ? rollD6() : Number(amountText);
    const isLoss = /^(失去|減少|扣除|消耗)$/.test(action);
    starlight = Math.max(0, starlight + (isLoss ? -amount : amount));
    return `${action} ${amount} 點星光`;
  });

  const multiplierChangePattern = /(獲得|增加|得到|失去|減少|扣除|消耗)\s*星光\s*[×x]\s*(<dice6>|\d+)/gi;
  resolvedText = resolvedText.replace(multiplierChangePattern, (match, action, amountText) => {
    const amount = amountText.toLowerCase() === "<dice6>" ? rollD6() : Number(amountText);
    const isLoss = /^(失去|減少|扣除|消耗)$/.test(action);
    starlight = Math.max(0, starlight + (isLoss ? -amount : amount));
    return `${action}星光× ${amount}`;
  }).replace(/<dice6>/gi, () => String(rollD6()));

  updateStarlightDisplay();
  return resolvedText;
}

function addThresholdStoryIfUnlocked(text) {
  if (starlight < 66 || starlightThresholdStoryShown) {
    return text;
  }

  starlightThresholdStoryShown = true;
  pendingStoryPartIndex = starRiddleSolved ? fallenTowerPartIndex : builtTowerPartIndex;
  return `${text}<br><br>${starlightThresholdStory}`;
}

function handleStarRiddleSubmit(event) {
  event.preventDefault();
  if (!starRiddlePromptPending) {
    return;
  }

  starRiddleAttempts += 1;
  if (starRiddleAnswer.value.trim() === "薩爾") {
    starRiddleSolved = true;
    starRiddleConsumed = true;
    starRiddlePromptPending = false;
    starRiddleForm.hidden = true;
    starRiddleFeedback.textContent = "「一閃一閃亮晶晶」<br>\
    「漫天都是小星星」<br>\
    「掛在天上放光明」<br>\
    「好像……嗯？你好呀，新生的星光。」<br>\
    「你好，明日之星、好奇的旅人。」<br>\
    <strong>「「你找到薩爾啦！」」</strong><br>\
    薩爾有著相同的面孔、相同的聲音，一左一右牽起你的手。<br>\
    <strong>「「你是誰？為什麼在這裡？」」</strong><br>\
    <strong>「「薩爾認識你嗎？」」</strong>";
    starRiddleFeedback.hidden = false;
    randomTextButton.disabled = false;
    return;
  }

  if (starRiddleAttempts >= 3) {
    starRiddleConsumed = true;
    starRiddlePromptPending = false;
    starRiddleForm.hidden = true;
    starRiddleFeedback.textContent = "三次嘗試已用完，這則詞條將不再出現。";
    starRiddleFeedback.hidden = false;
    randomTextButton.disabled = false;
    return;
  }

  starRiddleFeedback.textContent = `回答錯誤，還可嘗試 ${3 - starRiddleAttempts} 次。`;
  starRiddleFeedback.hidden = false;
  starRiddleAnswer.value = "";
  starRiddleAnswer.focus();
}

function formatTextBreaks(text) {
  return text.replace(/\s*<br\s*\/?>\s*/gi, "\n");
}

function getTextSegments(text) {
  const formattedText = formatTextBreaks(text);
  const formattingTagPattern = /<(\/?)(strong|small)\b[^>]*>/gi;
  const segments = [];
  const activeTags = [];
  let lastIndex = 0;
  let match = formattingTagPattern.exec(formattedText);

  while (match) {
    if (match.index > lastIndex) {
      segments.push({
        text: formattedText.slice(lastIndex, match.index),
        tags: [...activeTags]
      });
    }

    const tagName = match[2].toLowerCase();
    if (match[1]) {
      const tagIndex = activeTags.lastIndexOf(tagName);
      if (tagIndex !== -1) {
        activeTags.splice(tagIndex, 1);
      }
    } else {
      activeTags.push(tagName);
    }

    lastIndex = formattingTagPattern.lastIndex;
    match = formattingTagPattern.exec(formattedText);
  }

  if (lastIndex < formattedText.length) {
    segments.push({
      text: formattedText.slice(lastIndex),
      tags: [...activeTags]
    });
  }

  return segments;
}

function appendNextTypingCharacter() {
  const nextCharacter = typingCharacters[typingCharacterIndex];
  nextCharacter.node.appendData(nextCharacter.character);
  typingCharacterIndex += 1;
}

function displayTextGradually(text) {
  if (typingTimer !== null) {
    clearInterval(typingTimer);
  }

  typingCharacters = [];
  typingCharacterIndex = 0;
  randomTextOutput.replaceChildren();

  for (const segment of getTextSegments(text)) {
    const textNode = document.createTextNode("");
    let textContainer = randomTextOutput;
    for (const tagName of segment.tags) {
      const taggedElement = document.createElement(tagName);
      textContainer.append(taggedElement);
      textContainer = taggedElement;
    }
    textContainer.append(textNode);

    for (const character of Array.from(segment.text)) {
      typingCharacters.push({ node: textNode, character });
    }
  }

  if (typingCharacters.length === 0) {
    typingTimer = null;
    return;
  }

  typingTimer = setInterval(() => {
    appendNextTypingCharacter();
    if (typingCharacterIndex === typingCharacters.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 80);
}

function finishTyping() {
  clearInterval(typingTimer);
  typingTimer = null;
  while (typingCharacterIndex < typingCharacters.length) {
    appendNextTypingCharacter();
  }
  typingCharacters = [];
  typingCharacterIndex = 0;
}

function formatTextForHistory(text) {
  return formatTextBreaks(text).replace(/<\/?(?:strong|small)\b[^>]*>/gi, "");
}

function getOrderLabel(text) {
  const match = text.match(/【([^】]+)】\s*$/);
  if (!match) {
    throw new Error("Sortable text must end with a 【】 label.");
  }
  return match[1];
}

function enableDragReordering(item, list) {
  item.draggable = true;
  item.tabIndex = 0;

  item.addEventListener("dragstart", (event) => {
    draggedItem = item;
    draggedItemList = list;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", item.dataset.textIndex || item.textContent);
    item.classList.add("dragging");
  });

  item.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });

  item.addEventListener("drop", (event) => {
    event.preventDefault();
    if (!draggedItem || draggedItemList !== list || draggedItem === item) {
      return;
    }

    const bounds = item.getBoundingClientRect();
    const insertAfter = event.clientY >= bounds.top + bounds.height / 2;
    list.insertBefore(draggedItem, insertAfter ? item.nextSibling : item);
  });

  item.addEventListener("dragend", () => {
    item.classList.remove("dragging");
    draggedItem = null;
    draggedItemList = null;
  });

  item.addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp" && item.previousElementSibling) {
      event.preventDefault();
      list.insertBefore(item, item.previousElementSibling);
    } else if (event.key === "ArrowDown" && item.nextElementSibling) {
      event.preventDefault();
      list.insertBefore(item.nextElementSibling, item);
    }
  });
}

function renderTextOrderItems() {
  textOrderList.replaceChildren();

  const orderedTexts = textParts[orderingPartIndex].texts;
  orderedTexts.map((text, index) => ({ text, index })).reverse().forEach(({ text, index }) => {
    const item = document.createElement("li");
    item.className = "text-order-item";
    item.dataset.textIndex = String(index);
    item.textContent = getOrderLabel(text);
    enableDragReordering(item, textOrderList);
    textOrderList.append(item);
  });
}

function changeBackpackItem(itemName, amount) {
  const existingItem = Array.from(backpackItemsList.children)
    .find((item) => item.dataset.itemName === itemName);
  const currentQuantity = existingItem ? Number(existingItem.dataset.quantity) : 0;
  const quantity = Math.max(0, currentQuantity + amount);

  if (quantity === 0) {
    existingItem?.remove();
  } else {
    const item = existingItem || document.createElement("li");
    item.className = "backpack-item";
    item.dataset.itemName = itemName;
    item.dataset.quantity = String(quantity);
    item.textContent = quantity === 1 ? itemName : `${itemName} ×${quantity}`;

    if (!existingItem) {
      enableDragReordering(item, backpackItemsList);
      backpackItemsList.append(item);
    }
  }

  const hasItems = backpackItemsList.children.length > 0;
  backpackEmpty.hidden = hasItems;
  backpackInstructions.hidden = !hasItems;
  backpackItemsList.hidden = !hasItems;
}

function applyItemEffects(text) {
  const itemEffectPattern = /(獲得|取得|得到|失去|移除|消耗)\s*道具\s*[-－]?\s*【([^】]+)】(?:\s*[×x]\s*(\d+))?/gi;
  for (const match of removeParentheticalText(text).matchAll(itemEffectPattern)) {
    const [, action, itemName, amountText] = match;
    const amount = Number(amountText || 1);
    const isLoss = /^(失去|移除|消耗)$/.test(action);
    changeBackpackItem(itemName, isLoss ? -amount : amount);
  }
}

randomTextButton.addEventListener("click", () => {
  if (starRiddlePromptPending) {
    return;
  }

  if (!textOrderContainer.hidden) {
    return;
  }

  if (typingTimer !== null) {
    finishTyping();
    return;
  }

  if (pendingStoryPartIndex !== null) {
    currentPartIndex = pendingStoryPartIndex;
    pendingStoryPartIndex = null;
    randomTextPart.textContent = textParts[currentPartIndex].label;
    updateStarlightDisplay();
  }

  while (remainingTexts[currentPartIndex].length === 0 && currentPartIndex < textParts.length - 1) {
    currentPartIndex += 1;
    randomTextPart.textContent = textParts[currentPartIndex].label;
  }
  updateStarlightDisplay();

  const availableTexts = remainingTexts[currentPartIndex];
  if (availableTexts.length === 0) {
    displayTextGradually("所有文本都已抽取完畢。");
    return;
  }

  let selectedText;
  if (textParts[currentPartIndex].repeatable) {
    const selectableTexts = textParts[currentPartIndex].texts.filter(
      (text) => !starRiddleConsumed || !text.includes(starRiddleMarker)
    );
    if (selectableTexts.length === 0) {
      displayTextGradually("所有文本都已抽取完畢。");
      return;
    }
    selectedText = pickRandomText(selectableTexts);
  } else if (textParts[currentPartIndex].sequential) {
    selectedText = availableTexts.shift();
  } else {
    selectedText = pickRandomText(availableTexts);
    remainingTexts[currentPartIndex] = availableTexts.filter((text) => text !== selectedText);
  }

  const resolvedText = addThresholdStoryIfUnlocked(resolveTextEffects(selectedText));
  displayTextGradually(resolvedText);
  starRiddleFeedback.hidden = true;
  starRiddleFeedback.textContent = "";

  applyItemEffects(selectedText);

  if (selectedText.includes(starRiddleMarker)) {
    starRiddleAttempts = 0;
    starRiddlePromptPending = true;
    starRiddleForm.hidden = false;
    starRiddleAnswer.value = "";
    randomTextButton.disabled = true;
    starRiddleAnswer.focus();
  }

  const partLabel = textParts[currentPartIndex].label;
  if (!recordedPartLabels.has(partLabel)) {
    drawnTexts.push(partLabel);
    recordedPartLabels.add(partLabel);
  }

  if (!drawnTexts.includes(resolvedText)) {
    drawnTexts.push(resolvedText);
  }
  randomTextHistory.value = drawnTexts.map(formatTextForHistory).join("\n");

  randomTextHistoryPlaceholder.hidden = true;
  randomTextHistoryContainer.hidden = false;

  if (textParts[currentPartIndex].requiresOrdering && remainingTexts[currentPartIndex].length === 0) {
    renderTextOrderItems();
    textOrderFeedback.textContent = "";
    textOrderContainer.hidden = false;
    randomTextButton.disabled = true;
  }

  if (textParts[currentPartIndex].terminal && remainingTexts[currentPartIndex].length === 0) {
    randomTextButton.disabled = true;
  }
});

starRiddleForm.addEventListener("submit", handleStarRiddleSubmit);

checkTextOrderButton.addEventListener("click", () => {
  const submittedOrder = Array.from(textOrderList.children, (item) => Number(item.dataset.textIndex));
  const expectedOrder = textParts[orderingPartIndex].texts.map((text, index) => index);
  const isCorrectOrder = submittedOrder.length === expectedOrder.length
    && expectedOrder.every((index, position) => submittedOrder[position] === index);

  if (!isCorrectOrder) {
    textOrderFeedback.textContent = "【篇章排序錯誤】";
    return;
  }

  textOrderContainer.hidden = true;
  currentPartIndex = orderingPartIndex + 1;
  randomTextPart.textContent = textParts[currentPartIndex].label;
  updateStarlightDisplay();
  randomTextButton.disabled = false;
});