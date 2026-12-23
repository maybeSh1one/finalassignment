function pickRandomText(texts) {
  if (!Array.isArray(texts)) {
    throw new TypeError("texts must be an array.");
  }
  if (texts.length === 0) {
    throw new RangeError("texts must not be empty.");
  }

  return texts[Math.floor(Math.random() * texts.length)];
}

const textParts = [
  {
    label: "【白樺之森】",
    sequential: true,
    texts: [
      "你在山腰的一個公車站下了車，跟隨路標的指引，進入這座森林。",
      "這裡曾經是打卡勝地，聽說湖畔的風景特別美，但實在偏遠，現在又是淡季，四周不見人影。",
      "木棧道旁的白樺木矗立，風聲沙沙，你總覺得有雙眼睛盯著你......是白樺木吧。",
      "在光無法企及的森林裡有什麼呢？\
      出發吧，新生的星光！向著迷霧、向著深淵，向著未知的篇章。"
    ]
  },
  {
    label: "【森林使者的六問】",
    sequential: true,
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
      「兔子！我我我快點出題！早上四隻腳中午兩隻腳晚上三隻腳請問這個東西有幾個眼睛！嗚哇我要去追兔子了！對了對了我是獵人，要記得我噢!」<br>\
      【小獵人的第？問】",

      "白樺木睜開眼，發出咕嚕嚕的響聲。<br>\
      「迷途的星光，讓我給你一些提示吧。」白樺木睜開眼，給你一個指引。<br>\
      「第一問在日夜的間隙、當日月交替時，可惜兩位使者未能親自出題。」<br>\
      「老樹給你的指引是第三問。」<br>\
      【白樺木的第三問】",

      "森林裡突然起了霧，身後傳來一個低沉的聲音。<br>\
      「迷失方向的訪客，或許你需要一些幫助......」你回頭看見那人身形高大，不過黑袍遮住了臉。<br>\
      「我是這座森林裡的巫師、迷霧中的執燈人，別擔心，我可不吃小孩，呵呵......」\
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
    texts: [
      "「叮咚！回答正確！」<br>\
      小小的獵人再次出現，這次小兔子乖乖待在他腳邊。<br>\
      「光找到了方向，那就是——」<br>\
      烏鴉從你眼前掠過，再次睜開眼，你已抵達道路的盡頭，手中不知何時出現了一個黑色蝴蝶結。<br>\
    「待會見，小偶像。」<br>\
    獲得道具-【黑色蝴蝶結】"
    ]
  }
];
const remainingTexts = textParts.map((part) => [...part.texts]);
const orderingPartIndex = textParts.findIndex((part) => part.requiresOrdering);

const randomTextButton = document.querySelector("#random-text-button");
const randomTextPart = document.querySelector("#random-text-part");
const randomTextOutput = document.querySelector("#random-text-output");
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

function formatTextBreaks(text) {
  return text.replace(/\s*<br\s*\/?>\s*/gi, "\n");
}

function getTextSegments(text) {
  const formattedText = formatTextBreaks(text);
  const strongPattern = /<strong\b[^>]*>([\s\S]*?)<\/strong>/gi;
  const segments = [];
  let lastIndex = 0;
  let match = strongPattern.exec(formattedText);

  while (match) {
    if (match.index > lastIndex) {
      segments.push({ text: formattedText.slice(lastIndex, match.index), bold: false });
    }
    segments.push({ text: match[1], bold: true });
    lastIndex = strongPattern.lastIndex;
    match = strongPattern.exec(formattedText);
  }

  if (lastIndex < formattedText.length) {
    segments.push({ text: formattedText.slice(lastIndex), bold: false });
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
    if (segment.bold) {
      const strong = document.createElement("strong");
      strong.append(textNode);
      randomTextOutput.append(strong);
    } else {
      randomTextOutput.append(textNode);
    }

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
  return formatTextBreaks(text).replace(/<\/?strong\b[^>]*>/gi, "");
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

function addBackpackItem(itemName) {
  if (Array.from(backpackItemsList.children).some((item) => item.textContent === itemName)) {
    return;
  }

  const item = document.createElement("li");
  item.className = "backpack-item";
  item.textContent = itemName;
  enableDragReordering(item, backpackItemsList);

  backpackItemsList.append(item);
  backpackEmpty.hidden = true;
  backpackInstructions.hidden = false;
  backpackItemsList.hidden = false;
}

randomTextButton.addEventListener("click", () => {
  if (!textOrderContainer.hidden) {
    return;
  }

  if (typingTimer !== null) {
    finishTyping();
    return;
  }

  while (remainingTexts[currentPartIndex].length === 0 && currentPartIndex < textParts.length - 1) {
    currentPartIndex += 1;
    randomTextPart.textContent = textParts[currentPartIndex].label;
  }

  const availableTexts = remainingTexts[currentPartIndex];
  if (availableTexts.length === 0) {
    displayTextGradually("所有文本都已抽取完畢。");
    return;
  }

  let selectedText;
  if (textParts[currentPartIndex].sequential) {
    selectedText = availableTexts.shift();
  } else {
    selectedText = pickRandomText(availableTexts);
    remainingTexts[currentPartIndex] = availableTexts.filter((text) => text !== selectedText);
  }

  displayTextGradually(selectedText);

  for (const match of selectedText.matchAll(/獲得道具\s*[-－]\s*【([^】]+)】/g)) {
    addBackpackItem(match[1]);
  }

  const partLabel = textParts[currentPartIndex].label;
  if (!recordedPartLabels.has(partLabel)) {
    drawnTexts.push(partLabel);
    recordedPartLabels.add(partLabel);
  }

  if (!drawnTexts.includes(selectedText)) {
    drawnTexts.push(selectedText);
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
});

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
  randomTextButton.disabled = false;
});