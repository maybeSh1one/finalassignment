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
const starRiddleStarAnswerStory = [
  "【群星在閃耀】",
  "【群星在閃耀】",
  "【群星在閃耀】",
  "【星光在尋找，星光的謎題】",
  "【追尋星光的足跡，通往未知的遠方】"
].join("<br>");
const starRiddleSalAnswerStory = [
  "「一閃一閃亮晶晶」",
  "「漫天都是小星星」",
  "「掛在天上放光明」",
  "「好像……嗯？你好呀，新生的星光。」",
  "「你好，明日之星、好奇的小星光。」",
  "<strong>「「你找到薩爾啦！」」</strong>",
  "薩爾有著相同的面孔、相同的聲音，一左一右牽起你的手。",
  "<strong>「「你是誰？為什麼在這裡？」」</strong>",
  "<strong>「「薩爾認識你嗎？」」</strong>"
].join("<br>");
const builtTowerPrelude = [
  "進入白色的高塔，這兒不同於外面的雜亂，陽光從窗外灑落，為鮮紅的地毯鋪上一層光。",
  "你能依稀聽到某人的歌聲，輕柔、溫暖，從高處傳來。<br>是薩沙爾？還是之前在森林中聽到的歌聲？抑或是......",
  "<strong>⟡ 六芒星的謎題</strong><br>找到六位出題者，並解開謎題、登上塔頂<br>許下你的願望",
  "<small>玩家將作為故事的主角展開冒險</small>",
  "在探索途中，或許會有些關於「謎題」的線索？<br>「仔細尋找吧，迷途的星光。」"
].join("<br><br>");
const fallenTowerPrelude = [
  "星光沿著軌道前行，來到這片土地。<br>火焰般的山林裡有座黑色高塔，剛才怎麼就沒發現呢？它是這麼顯眼，如此的......格格不入。許是曾有巨龍盤踞於此，將這燒得焦黑。",
  "星光沿著步道前行，來到這座森林。<br>世界是如此寬廣，如同你的旅途，自遠方而來、於久遠終結。可昨日之星墜落於此，可昨日之星長眠於此……閃耀的星光不應埋藏於此。",
  "星光沿著廊道前行，進入這座高塔。<br>天幕像無數寶石灑在仙子織成的綢緞之上，那是華美、璀璨……無一詞彙能形容的美。烏鴉靜坐在窗沿，直直看向訪客。",
  "<strong>⟡ 六芒星的謎題</strong><br>找到六位出題者，並解開謎題、登上塔頂<br>許下你的願望",
  "<small>玩家將作為故事的主角展開冒險</small>",
  "在探索途中，或許會有些關於「謎題」的線索？<br>「仔細尋找吧，迷途的星光。」"
].join("<br><br>");
const fallenTowerFirstFloorEndStory = [
  "豔紅的地毯像是鑲了鑽，窗外陽光正好，而褐髮少女身著白裙，靜靜站在樓梯口，像是早已等候於此。",
  "少女像是這片玫瑰花海中的一朵白花，有一種違和感……但依舊美麗。",
  "「你好，小星光。」",
  "「這場『冒險』還沒結束噢，不過我為你帶來了一些故事。」",
  "故事的開頭是雪山之巔。",
  "一頭雪狼獲得了銀月的祝福，有了化為人形的力量，能隱藏在人類之中，從此不用與狼群爭奪資源。",
  "直到某天，人類發現他的真身，將他稱作狼人。",
  "雪狼只能逃回山巔。",
  "可狼群嫌棄人類的氣味，還好狼王願意接納雪狼……他才留了下來。",
  "「好啦，上樓吧！」<br>他站在原地，揮手向你告別"
].join("<br><br>");
const builtTowerFirstFloorEndStory = [
  "大理石柱上是巴洛克式的裝飾，以金邊點綴，鑲著豔紅的寶石。",
  "白鳥唱著你聽不懂的語言，但旋律輕快、歌聲明亮。一位褐髮少女身著白裙，站在樓梯口與白鳥對唱。",
  "他們像是早已等候於此。",
  "「你好，小星光。」",
  "「這場『冒險』還沒結束噢，不過我為你帶來了一些故事。」",
  "故事的開頭是雪山之巔。",
  "一頭雪狼獲得了銀月的祝福，有了化為人形的力量，能隱藏在人類之中，從此不用與狼群爭奪資源。",
  "直到某天，人類發現他的真身，將他稱作狼人。",
  "雪狼只能逃回山巔。",
  "可狼群嫌棄人類的氣味，還好狼王願意接納雪狼……他才留了下來。",
  "「好啦，上樓吧！」<br><small>他站在原地，揮手向你告別</small>"
].join("<br><br>");
const secondFloorEndStory = [
  "窗戶半開著，風聲呼嘯。",
  "第二層終點沒有人影……倒是烏鴉，他從窗外飛進來，停在你面前，似乎想為你指路。",
  "烏鴉腳上綁著一張紙條",
  "<strong>繼續前行吧，小小的星光<br>請相信預言家的指引，繼續前行<br>請相信預言家的提醒，遵循規則</strong>"
].join("<br><br>");
const thirdFloorRiddlePrompt = [
  "<small>巫師在樓梯前站著，早已在此等待。</small>",
  "「又見面了，小星光。你要上去嗎……那麼，先回答我的問題吧！」",
  "<strong>在長河上游，曾有一位巨人。<br><br>\
  他被神降下責罰，只能永遠待在世界盡頭。<br><br>\
  迷途的旅人，你可知他的名謂？</strong>"
].join("<br><br>");
const builtTowerThirdFloorRiddleContinuation = [
  "「Atlas的故事......或許這樣的結局，也是一種解脫吧。」",
  "<small>巫師的情緒似乎有些低落。</small>",
  "「這座高塔也撐起了一片天空，而守塔人就像Atlas一樣。」"
].join("<br><br>");
const fallenTowerThirdFloorRiddleContinuation = [
  "「Atlas的故事......或許這樣的結局，也是一種解脫吧。」",
  "<small>巫師的情緒似乎有些低落。</small>",
  "「『星光墜落之塔』嗎，他撐起了這片天，像Atlas一樣。」",
  "「至於墜落的星光......小星光，走到這兒了，你猜出來了嗎？」",
  "<strong>【請繼續前行】<br><br>\
  【請不要停止】<br><br>\
  【請不要退縮】<br><br>\
  【墜落的星光在塔頂等候】</strong>"
].join("<br><br>");
const fourthFloorRiddlePrompt = [
  "小獵人抱著野餐籃，嘴裡正嚼著三明治。",
  "「早安，小星光！」<br>「你走到這麼高的地方啦......餓了吧，要不要吃三明治？」<br>不等你拒絕，他將一份三明治塞到你手中。",
  "「吃飽了就來解謎吧！請聽題！」",
  "<strong>他隨著日月輪轉，日復一日的往返兩地。<br><br>\
  當他到來時，總會藏起什麼；當他離開時，抹去許多痕跡。</strong>"
].join("<br><br>");
const fourthFloorRiddleContinuation = [
  "「嗯~正解！不愧是你呢！」",
  "「大家好像都和你說了什麼......我也來分享一些往事吧。」",
  "說回故事的起點，兩位主角的相遇。",
  "那年冬天大雪紛飛，可在不久之前，明日之星也是春風得意......",
  "也只是年初、年末，說長不長、說短不短，他總說是馬失前蹄，可登上山頂從不能靠一時氣運。",
  "自此，明日之星不再閃耀。",
  "只希望朝陽升起能融化他心中的冰雪。",
  "「好啦，上樓吧！」"
].join("<br><br>");
const whiteBirchLakeRiddlePrompt = [
  "一團海帶......噢，那是人？只是亂糟糟的黑色捲髮像海帶一樣。他坐在折疊椅上，手裡拿著釣竿。腳邊的水桶空蕩蕩的，好像什麼都沒釣到。",
  "「你叫誰海帶啊！」",
  "釣客的捲髮下還戴著純白面具，你看不清他的面容，但可以從粗曠的聲音跟高大的體型判斷對方是男性。",
  "「算了算了，爺不計較......你是訪客吧？」",
  "「老大、老師說『要給客人們一些挑戰才行！』，總而言之，請聽題——」",
  "<strong>乘載思念與囑託，連繫蒼海與空，與你、我一同歌唱，將一切帶往遠方的，是什麼？</strong>"
].join("<br><br>");
const whiteBirchLakeRiddleContinuation = "「我不知道，老大說你會說話就讓你過去找他......走吧。」";
const lapusNarratIntro = [
  "「初次見面，新生的光。」",
  "薄荷色的長髮披散，那嗓音像冰冷的雨水，輕輕落在水面，清晰、透明的，從遠方傳來。",
  "他輕倚著欄杆，從工作室二樓看向你。",
  "「LApus Narrat的設計師，薩沙爾，在此歡迎您。」"
].join("<br><br>");
const lapusNarratCompanyStory = [
  "薩沙爾將一張名片遞給你。",
  "<strong>Larices らりす株式会社</strong><br>\
  LApus Narrat × LRcies Fabulae<br>\
  將宏偉的樂章編織成夢<br>\
  為璀璨的明星構築希望",
  "【解鎖對話 關於Larices】",
  "【解鎖對話 關於LRcies Fabulae】"
].join("<br><br>");
const lapusNarratDialogues = [
  {
    id: "lapusNarrat",
    label: "【關於LApus Narrat】",
    text: [
      "「當初創立工作室，不過是一時起興。」",
      "「後來，朋友帶我一同成立公司……才有了LApus Narrat 。」"
    ].join("<br><br>")
  },
  {
    id: "larices",
    label: "【關於Larices】",
    text: [
      "「Larices的成立，是Leo……我的那位朋友，他說他想成為明星，但沒有公司願意收三十歲的大叔。」",
      "「那時的我剛想成為設計師，他便帶著我一起成立公司，這才有了Larices。」",
      "「他呀，一直都是這樣呢。」"
    ].join("<br><br>")
  },
  {
    id: "lrciesFabulae",
    label: "【關於LRcies Fabulae】",
    text: [
      "「算是經濟公司吧？目前最出名的團體是同名的LRcies。」",
      "「目前成員不多呢，但旗下的孩子們都是耀眼的星星哦。」",
      "「當然，Leo是零期生，唯一一位。」"
    ].join("<br><br>")
  }
];
const fifthFloorEndStoryPrelude = [
  "<small>神秘釣客倚在窗沿，手裡拿著一本白色封皮的精裝書。</small>",
  "「星光找到終點了嗎？應該還差一些吧。」",
  "「故事……我沒什麼有趣的故事。但還是能分享一些……童話一樣的東西。」",
  "金色的麥田、銀白的雪山、赤紅的森林，這是所有故事的舞台。",
  "狼王自雪山跌落，好心的獵人收留了狼。",
  "報恩的狼給予獵人兩個祝福，並將狼人帶下雪山，來到這座森林隱居。",
  "多年之後，這裡熱鬧了起來，才有狼人、獵人、守衛、巫師、兩個平民……當然還有預言家。",
  "他們在森林裡建造這座高塔，等待迷途旅人的到來。",
  "這裡能實現所有願望，可實現願望是需要代價的。"
].join("<br><br>");
const fifthFloorEndStory = [
  fifthFloorEndStoryPrelude,
  "「大概是這樣吧……好了，繼續前進吧。」"
].join("<br><br>");
const fallenTowerFifthFloorEndStory = [
  fifthFloorEndStoryPrelude,
  "「在朝陽升起之餘，我希望新生的星光能給他一些堅持的理由。」",
  "「好啦，上去吧。」"
].join("<br><br>");
const towerTopStory = [
  "來到塔頂，這裡是個六角形的房間，被分成六塊，而你的位置剛好在房間中央。",
  "「歡迎，迷途的星光。」",
  "巫師脫下兜帽，露出薄荷綠色的長髮。",
  "「嗯，我就是巫師噢！這算驚喜嗎？」",
  "【故事到此結束 因為我還沒找到網頁海龜湯製作方法】"
].join("<br><br>");
const fallenTowerEvents = [
  {
    id: "candle",
    text: "<strong>【道具】</strong><br>\
      烏鴉停在燭台旁，火光搖曳。<br>\
      或許你該帶上燭台前進。<br>\
      獲得道具【燭台】<br>\
      <small>【燭台】將在進行 66 次有效抽取後熄滅。</small>"
  },
  {
    id: "library",
    text: "<strong>【事件】-【圖書室】</strong><br>\
      熟悉的歌聲，那人不知唱著什麼，但這次更清楚了些，他或許就在附近……跟隨歌聲，你找到了一間圖書室，一位褐髮少女站在中央的桌上，歌唱、旋轉，而白鳥在他身旁。<br>\
      「歡迎，迷途的旅人。嗯……叫我璃吧。」<br>\
      少女從桌上跳下，走到你身旁。<br>\
      「哎呀，你也是偶像吧？今天來到這裡……我想，是來找老師……你應該是叫他設計師才對，總之是來做服裝的對吧？」<br>\
      少女抬起手，白鳥在他臂膀棲下。<br>\
      「既然來到這了，讓我給你一個考驗吧——」<br>\
      在火焰般的樺木森林中，有著一座高塔。高塔裡住著一位巫師，他有無窮的法力，能實現所有的願望。而這間圖書室裡，收藏了所有書籍，渴求知識的學者從為此來訪……少女也是為此而來。<br>\
      「我的慾望？我想成為世界第一的演員噢，現在這樣……距離理想還差一步吧。」<br>\
      差一點、差一點……<br>\
      「迷途的旅人，你能助我一臂之力嗎？」<br>\
      ⟡ 請與少女進行演技比賽<br>\
      擲3d6，總和大於等於12時可獲得【少女的信物】。<br>\
      <small>每次抽取時皆進行一次判定。</small>"
  },
  {
    id: "skyGarden",
    text: "<strong>【事件】-【空中花園】</strong><br>\
      推開一扇門，你來到了一個空中花園，這裡種著豔紅的玫瑰，一位身著黑袍的……園丁？他正在修剪枯枝。<br>\
      「什麼風把客人吹到這了？好吧，既然過來了，給我搭把手。」<br>\
      熟悉的聲音，你想起湖畔那位神秘釣客。<br>\
      「聽說花喜歡音樂、喜歡歌聲，常與他們互動……唱歌給他們聽，花會開得更好。」<br>\
      他剪下一支玫瑰，做成花束。<br>\
      「我的歌聲……玫瑰或許早就聽膩了，你能為他們唱一曲嗎？」<br>\
      ⟡ 將歌聲獻與玫瑰<br>\
      擲3d6，總和大於等於12時可獲得【玫瑰花束】。<br>\
      <small>每次抽取時皆進行一次判定。</small>"
  },
  {
    id: "moonlitGarden",
    text: "<strong>【事件】-【月光之庭】</strong><br>\
      這個房間比塔內其他地方都要黑。房間中央有個小祭壇，似乎能放上什麼東西……<br>\
      <small>每次抽取時皆可嘗試一次，直到成功。</small>"
  },
  {
    id: "crow",
    text: "<strong>【事件】-【烏鴉】</strong><br>\
      烏鴉攔住你的去路，似乎想阻止你前進。<br>\
      請做出選擇：在原地休息一段時間後繼續前進，或是回到上一個地點並繼續探索。"
  },
  {
    id: "door",
    text: "<strong>【事件】-【門扉】</strong><br>\
      只有這扇門上有三個⟡標記……或許該去看看？"
  },
  {
    id: "goldenLion",
    text: "<strong>【事件】-【金獅】</strong><br>\
      廊道一旁放著金獅雕像，栩栩如生。他的眼睛好像看著你……不對，他確實看著你。<br>\
      「迷途的星光、好奇的訪客，你為何而來？」<br>\
      請簡單回答後繼續前進。"
  },
  {
    id: "whiteBird",
    text: "<strong>【事件】-【白鳥】</strong><br>\
      【白鳥在歌唱，星光的旋律】<br>\
      【白鳥在尋找，星光的訪客】<br>\
      白鳥向你提問：你是誰？我是誰？<br>\
      請簡單回答後繼續前進。"
  }
];

const towerDoorEncounters = [
  {
    id: "wind",
    text: "一陣詭異的風吹過，溫暖、綿長……像是誰的呼吸。門內一片漆黑，什麼都看不到。<br>\
      <small>持有【燭台】者，燭火被這陣詭異的風吹熄了。</small>"
  },
  {
    id: "goldenLion",
    text: "推開門，一頭金獅的腦袋從旁探出。他大概有五公尺長，佔據了半個房間……<br>\
      <small>可嘗試與金獅對話，或擲骰1d100<=30以嘗試逃跑，失敗時【銀月之證】-1</small>"
  },
  {
    id: "emptyRoom",
    text: "門內空蕩蕩的，什麼都沒有。"
  }
];

const fallenTowerRulesText =
  "<strong>【規則】-【第一條】</strong> 請相信烏鴉與守衛的指引，他們不會欺騙你<br>\
  <strong>【規則】-【第二條】</strong> 金獅追尋光芒，金獅渴望光芒，請別讓燭火熄滅<br>\
  <strong>【規則】-【第三條】</strong> 星光在歌唱、星光在尋找，歌聲的來源是旅途的終點，請小心前行<br>\
  <strong>【規則】-【第四條】</strong> 當金獅向你提問，請如實回答<br>\
  <strong>【規則】-【第五條】</strong> 當白鳥向你提問，請小心陷阱<br>\
  <strong>【規則】-【第六條】</strong> 當遠方的聲音呼喚，不要回應、不要回頭<br>\
  <strong>【規則】-【第七條】</strong> 森林的主人是雪山的主人；高塔的主人是麥田的主人<br>\
  <strong>【規則】-【第八條】</strong> 請留意預言家的警示，直到整點的鐘聲響起<br>\
  <strong>【規則】-【第九條】</strong> 當你看見黑色羽毛，此處是安全的<br>\
  <strong>【規則】-【第十條】</strong> 當你看見白色羽毛，請小心此處的危險<br>\
  <strong>【規則】-【十一條】</strong> 向銀月祈禱、向銀月許願<br>\
  <strong>【規則】-【十二條】</strong> 高塔內只有一隻狼人、一位獵人、一個守衛、一個孤單的巫師與兩個平民，當然還有預言家，以及迷途的訪客<br>\
  <strong>【規則】-【十三條】</strong> 銀月無法實現你的夢想<br>\
  <strong>【規則】-【十四條】</strong> 你已見過所有故事的主角<br>\
  <strong>【規則】-【十五條】</strong> 狼人早已化作人形，請找出狼人<br>\
  <strong>【規則】-【十六條】</strong> 鈴聲響起是狼人到來的訊號，請躲在守衛身後<br>\
  <strong>【規則】-【十七條】</strong> 謹記此前發生的一切、回憶此前遭遇的一切，真相藏於往事中<br>\
  <strong>【規則】-【十八條】</strong> 真名帶有力量，有人共享著這份力量<br>\
  <strong>【規則】-【十九條】</strong> 信物與誓約請勿交與他人<br>\
  <strong>【規則】-【二十條】</strong> 塔內只有二十條規則，其中一部分是假的";
const fallenTowerRuleTexts = fallenTowerRulesText.split(/<br>\s*/);
const towerExtractionTexts = [
  ...fallenTowerRuleTexts,
  ...fallenTowerEvents.map((event) => event.text)
];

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

  {label: "【森林使者的六問】",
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
    label: "【白樺湖畔】",
    sequential: true,
    windRiddle: true,
    texts: [whiteBirchLakeRiddlePrompt]
  },
  {
    label: "【LApus Narrat】",
    sequential: true,
    lapusNarrat: true,
    texts: [lapusNarratIntro]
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
      前往星光所在之處解開謎題<br>\
      <small>玩家將作為故事的主角展開冒險</small>"

    ]
  },
  {
    label: "【星光所在之處】",
    repeatable: true,
    texts: [
      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【一閃一閃亮晶晶】<br>【天上掛著六芒星】<br>\
      <small>獲得星光× <dice6> </small>",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在歌唱】<br>\
      【群星在尋找】<br>\
      【星光的足跡】<br>\
      還請星光在此歌唱。<br>\
      <small>擲3d6，結果大於等於12時獲得【星光】×6</small>\
      (輸出<dice6>+<dice6>+<dice6>=總和)",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在尋找】<br>\
      【星光的足跡】<br>\
      還請星光在此一舞。<br>\
      <small>擲3d6，結果大於等於12時獲得【星光】×6</small>\
      (輸出<dice6>+<dice6>+<dice6>=總和)",

      "<strong>⟢追尋星光的足跡</strong><br>\
      【群星看著你】<br>\
      【群星望向我】<br>\
      【群星轉向他】<br>\
      【群星在尋找】<br>\
      【星光的足跡】<br>\
      <small>擲3d6，結果大於等於12時獲得【星光】×6</small>\
      (輸出<dice6>+<dice6>+<dice6>=總和)",

      "<strong>⟢追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【金獅長嘯一聲，群星閃耀】<br>\
      【金獅長嘯一聲，流星劃過】<br>\
      <small>【星光】-<dice6>-<dice6>-<dice6></small>",

      "<strong>⟡ 追尋星光的足跡</strong><br>\
      【銀月高懸於天】<br>\
      【星光】數量歸0<br>\
      獲得道具【銀月之證】×1",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【銀狼長號一聲，群星閃耀】<br>\
      【銀狼長號一聲，星光璀璨】<br>\
      <small>【星光】+<dice6>+<dice6>+<dice6></small>",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【白鳥在高歌，群星閃耀】<br>\
      【白鳥在哀號，為群星送行】<br>\
      <small><dice100>，結果大於等於30時【星光】-3d6</small>",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【黑鴉在哀號，群星閃耀】<br>\
      【黑鴉在祈禱，為群星送行】<br>\
      <small><dice100>，結果大於30時【星光】+3d6</small>",

      "<strong>⟢ 追尋星光的足跡</strong><br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【群星在閃耀】<br>\
      【守衛提起劍，劈開星空】<br>\
      【守衛提著劍，為星辰引路】<br>\
      <small><dice100>，結果大於50時【星光】+3d6</small>",

      "<strong>⟢ 追尋星光的足跡</strong>\
      「一閃一閃亮晶晶」<br>\
      「漫天都是小星星」<br>\
      「「猜猜看，我們是誰？」」<br>\
      <small>輸入文字回答，至多嘗試三次，此後不再出現</small>"

    ]
  },
  {
    label: "【星光築成的高塔】",
    prelude: builtTowerPrelude,
    repeatable: true,
    towerPool: true,
    floorNumber: 1,
    floorEndLabel: "【星光築成的高塔-第一層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔】",
    prelude: fallenTowerPrelude,
    repeatable: true,
    towerPool: true,
    floorNumber: 1,
    floorEndLabel: "【星光墜落之塔-第一層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光築成的高塔-第一層終點】",
    prelude: builtTowerFirstFloorEndStory,
    floorNumber: 1,
    texts: []
  },
  {
    label: "【星光墜落之塔-第一層終點】",
    prelude: fallenTowerFirstFloorEndStory,
    floorNumber: 1,
    texts: []
  },
  {
    label: "【第二層】",
    repeatable: true,
    towerPool: true,
    floorNumber: 2,
    floorEndLabel: "【星光墜落之塔-第二層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔-第二層終點】",
    prelude: secondFloorEndStory,
    floorNumber: 2,
    texts: []
  },
  {
    label: "【第三層】",
    repeatable: true,
    towerPool: true,
    floorNumber: 3,
    floorEndLabel: "【星光墜落之塔-第三層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔-第三層終點】",
    prelude: thirdFloorRiddlePrompt,
    atlasRiddle: true,
    floorNumber: 3,
    texts: []
  },
  {
    label: "【第四層】",
    repeatable: true,
    towerPool: true,
    floorNumber: 4,
    floorEndLabel: "【星光墜落之塔-第四層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔-第四層終點】",
    prelude: fourthFloorRiddlePrompt,
    tideRiddle: true,
    floorNumber: 4,
    texts: []
  },
  {
    label: "【第五層】",
    repeatable: true,
    towerPool: true,
    floorNumber: 5,
    floorEndLabel: "【星光墜落之塔-第五層終點】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔-第五層終點】",
    prelude: fifthFloorEndStory,
    floorNumber: 5,
    texts: []
  },
  {
    label: "【第六層】",
    repeatable: true,
    towerPool: true,
    floorNumber: 6,
    floorEndLabel: "【星光墜落之塔-塔頂】",
    texts: towerExtractionTexts
  },
  {
    label: "【星光墜落之塔-塔頂】",
    prelude: towerTopStory,
    floorNumber: 6,
    locationLabel: "塔頂",
    ending: true,
    texts: []
  }
];
const starlightThresholdStory = [
  "星光沿著軌道前行，來到這片土地。",
  "<br>火焰般的山林裡有座白色高塔。塔身華麗，繁複而精美的大理石雕刻被藤蔓爬上，許是好些年未有人打理，但你仍能看出建造者的用心。",
  "<br>星光沿著步道前行，來到這座森林。",
  "世界是如此寬廣，如同你的旅途，自遠方而來、於久遠終結。是什麼風把你吹到這了？是什麼吸引你來到此處？是夢、是希望，是命運。",
  "<br>星光沿著廊道前行，進入這座高塔。",
  "天幕像無數寶石灑在仙子織成的綢緞之上，那是無一詞彙能形容的美。高塔又是哪位匠人的傑作？你想起迷霧中那位黑袍巫師。"
].join("<br><br>");
const remainingTexts = textParts.map((part) => [...part.texts]);
const orderingPartIndex = textParts.findIndex((part) => part.requiresOrdering);
const starlightPartIndex = textParts.findIndex((part) => part.label.includes("【星光所在之處】"));
const builtTowerPartIndex = textParts.findIndex((part) => part.label === "【星光築成的高塔】");
const fallenTowerPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔】");
const builtFirstFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光築成的高塔-第一層終點】");
const fallenFirstFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-第一層終點】");
const secondFloorPartIndex = textParts.findIndex((part) => part.label === "【第二層】");
const secondFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-第二層終點】");
const thirdFloorPartIndex = textParts.findIndex((part) => part.label === "【第三層】");
const thirdFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-第三層終點】");
const fourthFloorPartIndex = textParts.findIndex((part) => part.label === "【第四層】");
const fourthFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-第四層終點】");
const fifthFloorPartIndex = textParts.findIndex((part) => part.label === "【第五層】");
const fifthFloorEndPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-第五層終點】");
const sixthFloorPartIndex = textParts.findIndex((part) => part.label === "【第六層】");
const towerTopPartIndex = textParts.findIndex((part) => part.label === "【星光墜落之塔-塔頂】");
const towerEndPartIndices = new Map([
  [builtTowerPartIndex, builtFirstFloorEndPartIndex],
  [fallenTowerPartIndex, fallenFirstFloorEndPartIndex],
  [secondFloorPartIndex, secondFloorEndPartIndex],
  [thirdFloorPartIndex, thirdFloorEndPartIndex],
  [fourthFloorPartIndex, fourthFloorEndPartIndex],
  [fifthFloorPartIndex, fifthFloorEndPartIndex],
  [sixthFloorPartIndex, towerTopPartIndex]
]);
const floorEndPartIndices = new Set(towerEndPartIndices.values());
const nextFloorPartIndices = new Map([
  [builtFirstFloorEndPartIndex, secondFloorPartIndex],
  [fallenFirstFloorEndPartIndex, secondFloorPartIndex],
  [secondFloorEndPartIndex, thirdFloorPartIndex],
  [thirdFloorEndPartIndex, fourthFloorPartIndex],
  [fourthFloorEndPartIndex, fifthFloorPartIndex],
  [fifthFloorEndPartIndex, sixthFloorPartIndex]
]);

const randomTextButton = document.querySelector("#random-text-button");
const restartGameButton = document.querySelector("#restart-game-button");
const randomTextPart = document.querySelector("#random-text-part");
const randomTextOutput = document.querySelector("#random-text-output");
const starlightCount = document.querySelector("#starlight-count");
const towerRaCounter = document.querySelector("#tower-ra-counter");
const currentLocation = document.querySelector("#current-location");
const nextPhaseButton = document.querySelector("#next-phase-button");
const nextFloorButton = document.querySelector("#next-floor-button");
const moonlitItemActions = document.querySelector("#moonlit-item-actions");
const moonlitItemFeedback = document.querySelector("#moonlit-item-feedback");
const towerEventActions = document.querySelector("#tower-event-actions");
const towerEventFeedback = document.querySelector("#tower-event-feedback");
const starRiddleForm = document.querySelector("#star-riddle-form");
const starRiddleAnswer = document.querySelector("#star-riddle-answer");
const starRiddleFeedback = document.querySelector("#star-riddle-feedback");
const atlasRiddleForm = document.querySelector("#atlas-riddle-form");
const atlasRiddleAnswer = document.querySelector("#atlas-riddle-answer");
const atlasRiddleFeedback = document.querySelector("#atlas-riddle-feedback");
const tideRiddleForm = document.querySelector("#tide-riddle-form");
const tideRiddleAnswer = document.querySelector("#tide-riddle-answer");
const tideRiddleFeedback = document.querySelector("#tide-riddle-feedback");
const whiteBirchLakeRiddleForm = document.querySelector("#white-birch-lake-riddle-form");
const whiteBirchLakeRiddleAnswer = document.querySelector("#white-birch-lake-riddle-answer");
const lapusNarratControls = document.querySelector("#lapus-narrat-controls");
const lapusNarratDialogueButton = document.querySelector("#lapus-narrat-dialogue-button");
const lapusNarratContinueButton = document.querySelector("#lapus-narrat-continue-button");
const lapusNarratDialogueOptions = document.querySelector("#lapus-narrat-dialogue-options");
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
let moonlitGardenActive = false;
let moonlitGardenAttempted = false;
let towerEventPending = false;
let atlasRiddlePending = false;
let atlasRiddleSolved = false;
let tideRiddlePending = false;
let tideRiddleSolved = false;
let whiteBirchLakeRiddlePending = false;
let whiteBirchLakeRiddleSolved = false;
let lapusNarratCompanyStoryShown = false;
const unlockedLapusNarratDialogues = new Set(["lapusNarrat"]);
let pendingStoryPartIndex = null;
let preludePlaybackPending = false;
let towerRaCount = 0;
let towerTotalRaCount = 0;
let candleExpiryDrawCounts = [];
let candleHasBeenFound = false;
let silverMoonShortcutUsed = false;

function updateStarlightDisplay() {
  starlightCount.textContent = `目前星光：${starlight}`;
  starlightCount.hidden = currentPartIndex !== starlightPartIndex;
}

function updateTowerRaCounter() {
  const isTowerPool = Boolean(textParts[currentPartIndex].towerPool);
  const hasFloorEnd = towerEndPartIndices.has(currentPartIndex);
  towerRaCounter.hidden = !isTowerPool;
  nextPhaseButton.hidden = !isTowerPool || !hasFloorEnd || (towerRaCount < 6 && !silverMoonShortcutUsed);
  if (towerRaCounter.hidden) {
    return;
  }

  const stageStatus = towerRaCount >= 6 && hasFloorEnd
    ? "；已達六次門檻，可前往本層終點"
    : towerRaCount >= 6
      ? "；已達六次門檻"
    : silverMoonShortcutUsed
      ? "；銀月之證已解鎖本層終點"
      : `；尚需 ${6 - towerRaCount} 次抽取`;
  let candleStatus = "";
  if (candleHasBeenFound) {
    if (candleExpiryDrawCounts.length > 0) {
      const nextExpiry = Math.min(...candleExpiryDrawCounts) - towerTotalRaCount;
      candleStatus = `；燭台將在 ${nextExpiry} 次有效抽取後熄滅`;
    } else {
      candleStatus = "；燭台已熄滅";
    }
  }

  towerRaCounter.textContent = `有效抽取次數：${towerRaCount}（無上限）${stageStatus}${candleStatus}`;
}

function recordTowerDraw(event = null) {
  towerRaCount += 1;
  towerTotalRaCount += 1;
  candleExpiryDrawCounts = candleExpiryDrawCounts.filter((expiry) => expiry > towerTotalRaCount);

  if (event?.id === "candle") {
    candleHasBeenFound = true;
    const candleQuantity = getBackpackItemQuantity("燭台");
    if (candleQuantity > 1) {
      changeBackpackItem("燭台", 1 - candleQuantity);
    }
    candleExpiryDrawCounts = [towerTotalRaCount + 66];
  }

  updateCandleInventoryLabel();
  updateTowerRaCounter();
}

function rollD6() {
  return Math.floor(Math.random() * 6) + 1;
}

function rollThreeD6() {
  const rolls = [rollD6(), rollD6(), rollD6()];
  return {
    rolls,
    total: rolls.reduce((sum, roll) => sum + roll, 0)
  };
}

function rollD100() {
  return Math.floor(Math.random() * 100) + 1;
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

  const itemDiceRule = resolvedText.match(
    /擲\s*3d6[，,]\s*總和大於等於\s*(\d+)\s*時可獲得【([^】]+)】/i
  );
  if (itemDiceRule) {
    const { rolls, total } = rollThreeD6();
    const [, thresholdText, itemName] = itemDiceRule;
    const threshold = Number(thresholdText);
    const itemOutcome = total >= threshold
      ? `成功，獲得【${itemName}】`
      : "未達成條件";

    if (total >= threshold) {
      changeBackpackItem(itemName, 1);
    }

    resolvedText = resolvedText.replace(
      itemDiceRule[0],
      `擲3d6，${rolls.join("+")}=${total}；${itemOutcome}`
    );
  }

  const threeDiceRule = resolvedText.match(
    /擲\s*3d6[\s\S]*?結果(大於等於|大於)\s*(\d+)\s*時獲得【星光】[×x]\s*(\d+)/i
  );
  if (threeDiceRule) {
    const { rolls, total } = rollThreeD6();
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

  const conditionalStarDicePattern = /<dice100>\s*[，,]?\s*結果(大於等於|大於)\s*(\d+)\s*時【星光】\s*([+-])\s*3d6/gi;
  resolvedText = resolvedText.replace(
    conditionalStarDicePattern,
    (match, comparison, thresholdText, operation) => {
      const diceResult = rollD100();
      const threshold = Number(thresholdText);
      const meetsCondition = comparison === "大於等於"
        ? diceResult >= threshold
        : diceResult > threshold;

      if (!meetsCondition) {
        return `擲出 d100=${diceResult}，未達${comparison}${threshold}，【星光】數量不變`;
      }

      const { rolls, total } = rollThreeD6();
      const change = operation === "-" ? -total : total;
      starlight = Math.max(0, starlight + change);
      return `擲出 d100=${diceResult}，達成條件，【星光】${operation}${total}（${rolls.join("+")}=${total}）`;
    }
  );

  const individualStarDicePattern = /【星光】\s*([+-])\s*<dice6>(?:\s*\1\s*<dice6>)*/gi;
  resolvedText = resolvedText.replace(individualStarDicePattern, (match, operation) => {
    const rolls = Array.from(match.matchAll(/<dice6>/gi), () => rollD6());
    const total = rolls.reduce((sum, roll) => sum + roll, 0);
    const change = operation === "-" ? -total : total;
    starlight = Math.max(0, starlight + change);
    return `【星光】${operation}${total}（${rolls.join("+")}=${total}）`;
  });

  const unconditionalStarDicePattern = /【星光】\s*([+-])\s*3d6/gi;
  resolvedText = resolvedText.replace(unconditionalStarDicePattern, (match, operation) => {
    const { rolls, total } = rollThreeD6();
    const change = operation === "-" ? -total : total;
    starlight = Math.max(0, starlight + change);
    return `【星光】${operation}${total}（${rolls.join("+")}=${total}）`;
  });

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
    return `${action} 【星光】× ${amount}`;
  }).replace(/<dice6>/gi, () => String(rollD6()))
    .replace(/<dice100>/gi, () => String(rollD100()));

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
  if (starRiddleAnswer.value.trim() === "星光") {
    starRiddleConsumed = true;
    starRiddlePromptPending = false;
    starRiddleForm.hidden = true;
    starRiddleFeedback.innerHTML = starRiddleStarAnswerStory;
    starRiddleFeedback.hidden = false;
    pendingStoryPartIndex = builtTowerPartIndex;
    recordDrawnText(starRiddleStarAnswerStory);
    randomTextButton.disabled = false;
    return;
  }

  if (starRiddleAnswer.value.trim() === "薩爾") {
    starRiddleSolved = true;
    starRiddleConsumed = true;
    starRiddlePromptPending = false;
    starRiddleForm.hidden = true;
    starRiddleFeedback.innerHTML = starRiddleSalAnswerStory;
    starRiddleFeedback.hidden = false;
    pendingStoryPartIndex = fallenTowerPartIndex;
    recordDrawnText(starRiddleSalAnswerStory);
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

function handleAtlasRiddleSubmit(event) {
  event.preventDefault();
  if (!atlasRiddlePending) {
    return;
  }

  const answer = atlasRiddleAnswer.value.trim();
  if (answer !== "亞特拉斯" && answer.toLowerCase() !== "atlas") {
    atlasRiddleFeedback.innerHTML = "「不是喔。」<br>「順帶一提，這次可沒有提示了。」";
    atlasRiddleFeedback.hidden = false;
    atlasRiddleAnswer.value = "";
    atlasRiddleAnswer.focus();
    return;
  }

  atlasRiddlePending = false;
  atlasRiddleSolved = true;
  atlasRiddleForm.hidden = true;
  atlasRiddleFeedback.hidden = true;
  randomTextButton.disabled = true;
  const riddleContinuation = starRiddleSolved
    ? fallenTowerThirdFloorRiddleContinuation
    : builtTowerThirdFloorRiddleContinuation;
  recordDrawnText(riddleContinuation);
  preludePlaybackPending = true;
  displayTextGradually(riddleContinuation);
}

function handleTideRiddleSubmit(event) {
  event.preventDefault();
  if (!tideRiddlePending) {
    return;
  }

  const answer = tideRiddleAnswer.value.trim();
  if (answer !== "潮汐" && answer !== "海浪") {
    tideRiddleFeedback.textContent = "「嗯~不太對呢，要不再想想？」";
    tideRiddleFeedback.hidden = false;
    tideRiddleAnswer.value = "";
    tideRiddleAnswer.focus();
    return;
  }

  tideRiddlePending = false;
  tideRiddleSolved = true;
  tideRiddleForm.hidden = true;
  tideRiddleFeedback.hidden = true;
  randomTextButton.disabled = true;
  recordDrawnText(fourthFloorRiddleContinuation);
  preludePlaybackPending = true;
  displayTextGradually(fourthFloorRiddleContinuation);
}

function handleWhiteBirchLakeRiddleSubmit(event) {
  event.preventDefault();
  if (!whiteBirchLakeRiddlePending) {
    return;
  }

  whiteBirchLakeRiddlePending = false;
  whiteBirchLakeRiddleSolved = true;
  whiteBirchLakeRiddleForm.hidden = true;
  randomTextButton.disabled = true;
  recordDrawnText(whiteBirchLakeRiddleContinuation);
  preludePlaybackPending = true;
  displayTextGradually(whiteBirchLakeRiddleContinuation);
}

function renderLapusNarratDialogueOptions() {
  lapusNarratDialogueOptions.replaceChildren();
  for (const dialogue of lapusNarratDialogues) {
    if (!unlockedLapusNarratDialogues.has(dialogue.id)) {
      continue;
    }

    const option = document.createElement("button");
    option.className = "random-text-button";
    option.type = "button";
    option.textContent = dialogue.label;
    option.addEventListener("click", () => {
      if (typingTimer !== null || !unlockedLapusNarratDialogues.has(dialogue.id)) {
        return;
      }

      lapusNarratControls.hidden = true;
      lapusNarratDialogueOptions.hidden = true;
      randomTextButton.disabled = true;
      recordDrawnText(dialogue.text);
      preludePlaybackPending = true;
      displayTextGradually(dialogue.text);
    });
    lapusNarratDialogueOptions.append(option);
  }
}

function showLapusNarratStoryControls() {
  randomTextButton.hidden = true;
  lapusNarratDialogueOptions.hidden = true;
  lapusNarratControls.hidden = false;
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
    finishPreludePlayback();
    return;
  }

  typingTimer = setInterval(() => {
    appendNextTypingCharacter();
    if (typingCharacterIndex === typingCharacters.length) {
      clearInterval(typingTimer);
      typingTimer = null;
      finishPreludePlayback();
    }
  }, 80);
}

function finishPreludePlayback() {
  if (!preludePlaybackPending) {
    return;
  }

  preludePlaybackPending = false;
  if (textParts[currentPartIndex].lapusNarrat) {
    showLapusNarratStoryControls();
    return;
  }

  if (currentPartIndex === thirdFloorEndPartIndex && !atlasRiddleSolved) {
    randomTextButton.disabled = true;
    atlasRiddlePending = true;
    atlasRiddleForm.hidden = false;
    atlasRiddleAnswer.value = "";
    atlasRiddleFeedback.hidden = true;
    atlasRiddleFeedback.textContent = "";
    atlasRiddleAnswer.focus();
    return;
  }

  if (currentPartIndex === fourthFloorEndPartIndex && !tideRiddleSolved) {
    randomTextButton.disabled = true;
    tideRiddlePending = true;
    tideRiddleForm.hidden = false;
    tideRiddleAnswer.value = "";
    tideRiddleFeedback.hidden = true;
    tideRiddleFeedback.textContent = "";
    tideRiddleAnswer.focus();
    return;
  }

  if (textParts[currentPartIndex].windRiddle && whiteBirchLakeRiddlePending) {
    randomTextButton.disabled = true;
    whiteBirchLakeRiddleForm.hidden = false;
    whiteBirchLakeRiddleAnswer.value = "";
    whiteBirchLakeRiddleAnswer.focus();
    return;
  }

  if (textParts[currentPartIndex].windRiddle && whiteBirchLakeRiddleSolved) {
    randomTextButton.disabled = false;
    return;
  }

  if (textParts[currentPartIndex].ending) {
    randomTextButton.disabled = true;
    nextFloorButton.hidden = true;
    restartGameButton.hidden = false;
    return;
  }

  if (floorEndPartIndices.has(currentPartIndex)) {
    randomTextButton.disabled = true;
    nextFloorButton.hidden = false;
    return;
  }

  randomTextButton.disabled = remainingTexts[currentPartIndex].length === 0;
}

function finishTyping() {
  clearInterval(typingTimer);
  typingTimer = null;
  while (typingCharacterIndex < typingCharacters.length) {
    appendNextTypingCharacter();
  }
  typingCharacters = [];
  typingCharacterIndex = 0;
  finishPreludePlayback();
}

function formatTextForHistory(text) {
  return formatTextBreaks(text).replace(/<\/?(?:strong|small)\b[^>]*>/gi, "");
}

function recordDrawnText(text) {
  drawnTexts.push(text);
  randomTextHistory.value = drawnTexts.map(formatTextForHistory).join("\n");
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

function getBackpackItemQuantity(itemName) {
  const item = Array.from(backpackItemsList.children)
    .find((entry) => entry.dataset.itemName === itemName);
  return item ? Number(item.dataset.quantity) : 0;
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

function updateCandleInventoryLabel() {
  const candle = Array.from(backpackItemsList.children)
    .find((item) => item.dataset.itemName === "燭台");
  if (!candle) {
    return;
  }

  candle.textContent = candleExpiryDrawCounts.length > 0
    ? `燭台（燃燒中：${candleExpiryDrawCounts.length}）`
    : "燭台（已熄滅）";
}

function showMoonlitItemActions(isMoonlitGarden) {
  moonlitGardenActive = isMoonlitGarden;
  moonlitGardenAttempted = false;
  moonlitItemActions.replaceChildren();
  moonlitItemFeedback.hidden = true;
  moonlitItemFeedback.textContent = "";
  moonlitItemActions.hidden = !isMoonlitGarden;
  if (!isMoonlitGarden) {
    return;
  }

  const items = Array.from(backpackItemsList.children);
  if (items.length === 0) {
    moonlitItemActions.textContent = "背包內沒有可使用的道具。";
    return;
  }

  for (const item of items) {
    const itemName = item.dataset.itemName;
    const useButton = document.createElement("button");
    useButton.className = "random-text-button";
    useButton.type = "button";
    useButton.textContent = `使用道具【${itemName}】`;
    useButton.addEventListener("click", () => useMoonlitItem(itemName));
    moonlitItemActions.append(useButton);
  }
}

function showMoonlitItemFailure(message) {
  moonlitItemActions.hidden = true;
  moonlitItemFeedback.hidden = true;
  randomTextButton.disabled = true;
  preludePlaybackPending = true;
  recordDrawnText(message);
  displayTextGradually(message);
}

function clearTowerEventControls() {
  towerEventActions.replaceChildren();
  towerEventActions.hidden = true;
  towerEventFeedback.textContent = "";
  towerEventFeedback.hidden = true;
  towerEventPending = false;
}

function completeTowerEventAction(historyText, feedbackText) {
  recordDrawnText(historyText);
  towerEventActions.hidden = true;
  towerEventFeedback.textContent = feedbackText;
  towerEventFeedback.hidden = false;
  towerEventPending = false;
  randomTextButton.disabled = false;
  updateTowerRaCounter();
}

function completeTowerEventWithMarkup(historyText, feedbackHtml) {
  recordDrawnText(historyText);
  towerEventActions.hidden = true;
  towerEventFeedback.innerHTML = feedbackHtml;
  towerEventFeedback.hidden = false;
  towerEventPending = false;
  randomTextButton.disabled = false;
  updateTowerRaCounter();
}

function showTowerDoorEncounter() {
  const encounter = pickRandomText(towerDoorEncounters);
  towerEventActions.replaceChildren();

  if (encounter.id === "wind") {
    if (getBackpackItemQuantity("燭台") > 0) {
      candleExpiryDrawCounts = [];
      updateCandleInventoryLabel();
    }
    completeTowerEventWithMarkup(encounter.text, encounter.text);
    return;
  }

  if (encounter.id === "emptyRoom") {
    completeTowerEventWithMarkup(encounter.text, encounter.text);
    return;
  }

  towerEventFeedback.innerHTML = encounter.text;
  towerEventFeedback.hidden = false;

  const talkButton = document.createElement("button");
  talkButton.className = "random-text-button";
  talkButton.type = "button";
  talkButton.textContent = "對話";
  talkButton.addEventListener("click", () => {
    towerEventActions.replaceChildren();
    towerEventFeedback.textContent = "輸入想對金獅說的話：";

    const form = document.createElement("form");
    form.className = "star-riddle-form";
    const label = document.createElement("label");
    label.htmlFor = "tower-door-lion-dialogue";
    label.textContent = "對金獅說：";

    const answerInput = document.createElement("input");
    answerInput.id = "tower-door-lion-dialogue";
    answerInput.type = "text";
    answerInput.autocomplete = "off";
    answerInput.required = true;

    const submitButton = document.createElement("button");
    submitButton.className = "random-text-button";
    submitButton.type = "submit";
    submitButton.textContent = "送出";

    form.append(label, answerInput, submitButton);
    form.addEventListener("submit", (submitEvent) => {
      submitEvent.preventDefault();
      const dialogue = answerInput.value.trim();
      if (!dialogue) {
        towerEventFeedback.textContent = "請輸入要說的話。";
        answerInput.focus();
        return;
      }

      completeTowerEventAction(
        `【與金獅對話】${dialogue}`,
        "你嘗試與金獅交談。按下「繼續」繼續行動。"
      );
    });

    towerEventActions.append(form);
    answerInput.focus();
  });

  const escapeButton = document.createElement("button");
  escapeButton.className = "random-text-button";
  escapeButton.type = "button";
  escapeButton.textContent = "逃跑";
  escapeButton.addEventListener("click", () => {
    const diceResult = rollD100();
    if (diceResult <= 30) {
      completeTowerEventWithMarkup(
        `【逃跑】d100=${diceResult}，成功`,
        `擲出 d100=${diceResult}，你成功逃離房間。`
      );
      return;
    }

    if (getBackpackItemQuantity("銀月之證") > 0) {
      changeBackpackItem("銀月之證", -1);
      completeTowerEventWithMarkup(
        `【逃跑】d100=${diceResult}，失敗，失去【銀月之證】×1`,
        `擲出 d100=${diceResult}，逃跑失敗，失去【銀月之證】×1。`
      );
      return;
    }

    completeTowerEventWithMarkup(
      `【逃跑】d100=${diceResult}，失敗，沒有【銀月之證】可失去`,
      `擲出 d100=${diceResult}，逃跑失敗，但你沒有【銀月之證】可失去。`
    );
  });

  towerEventActions.append(talkButton, escapeButton);
}

function showTowerEventActions(event) {
  if (!event || !["goldenLion", "whiteBird", "crow", "door"].includes(event.id)) {
    return;
  }

  clearTowerEventControls();
  towerEventPending = true;
  randomTextButton.disabled = true;
  nextPhaseButton.hidden = true;
  towerEventActions.hidden = false;

  if (event.id === "door") {
    const enterButton = document.createElement("button");
    enterButton.className = "random-text-button";
    enterButton.type = "button";
    enterButton.textContent = "進入";
    enterButton.addEventListener("click", showTowerDoorEncounter);

    const leaveButton = document.createElement("button");
    leaveButton.className = "random-text-button";
    leaveButton.type = "button";
    leaveButton.textContent = "離開";
    leaveButton.addEventListener("click", () => {
      completeTowerEventAction(
        "【離開門扉】",
        "你選擇離開。按下「繼續」繼續探索。"
      );
    });

    towerEventActions.append(enterButton, leaveButton);
    return;
  }

  if (event.id === "goldenLion" || event.id === "whiteBird") {
    const form = document.createElement("form");
    form.className = "star-riddle-form";
    const inputId = `tower-event-${event.id}-answer`;
    const label = document.createElement("label");
    label.htmlFor = inputId;
    label.textContent = event.id === "goldenLion" ? "回答金獅：" : "回答白鳥：";

    const answerInput = document.createElement("input");
    answerInput.id = inputId;
    answerInput.type = "text";
    answerInput.autocomplete = "off";
    answerInput.required = true;

    const submitButton = document.createElement("button");
    submitButton.className = "random-text-button";
    submitButton.type = "submit";
    submitButton.textContent = "送出回答";

    form.append(label, answerInput, submitButton);
    form.addEventListener("submit", (submitEvent) => {
      submitEvent.preventDefault();
      const answer = answerInput.value.trim();
      if (!answer) {
        towerEventFeedback.textContent = "請輸入回答後再繼續。";
        towerEventFeedback.hidden = false;
        answerInput.focus();
        return;
      }

      completeTowerEventAction(
        `【玩家回答】${answer}`,
        "回答已記錄。按下「繼續」即可繼續行動。"
      );
    });

    towerEventActions.append(form);
    answerInput.focus();
    return;
  }

  const restButton = document.createElement("button");
  restButton.className = "random-text-button";
  restButton.type = "button";
  restButton.textContent = "休息";
  restButton.addEventListener("click", () => {
    towerEventActions.replaceChildren();
    towerEventFeedback.textContent = "【稍微休息一下吧！】";
    towerEventFeedback.hidden = false;
    recordDrawnText("【稍微休息一下吧！】");

    const form = document.createElement("form");
    form.className = "star-riddle-form";
    const inputId = "tower-rest-minutes";
    const label = document.createElement("label");
    label.htmlFor = inputId;
    label.textContent = "休息時間（分鐘）：";

    const minutesInput = document.createElement("input");
    minutesInput.id = inputId;
    minutesInput.type = "number";
    minutesInput.min = "1";
    minutesInput.step = "1";
    minutesInput.required = true;

    const submitButton = document.createElement("button");
    submitButton.className = "random-text-button";
    submitButton.type = "submit";
    submitButton.textContent = "確認休息";

    form.append(label, minutesInput, submitButton);
    form.addEventListener("submit", (submitEvent) => {
      submitEvent.preventDefault();
      const minutes = Number(minutesInput.value);
      if (!Number.isSafeInteger(minutes) || minutes < 1) {
        towerEventFeedback.textContent = "【稍微休息一下吧！】請輸入大於 0 的整數分鐘。";
        towerEventFeedback.hidden = false;
        minutesInput.focus();
        return;
      }

      completeTowerEventAction(
        `【休息】${minutes} 分鐘`,
        `休息了 ${minutes} 分鐘。按下「繼續」即可繼續行動。`
      );
    });

    towerEventActions.append(form);
    minutesInput.focus();
  });

  const continueButton = document.createElement("button");
  continueButton.className = "random-text-button";
  continueButton.type = "button";
  continueButton.textContent = "繼續行動";
  continueButton.addEventListener("click", () => {
    completeTowerEventAction(
      "【選擇繼續行動】",
      "你選擇繼續行動。按下「繼續」繼續探索。"
    );
  });

  towerEventActions.append(restButton, continueButton);
}

function useMoonlitItem(itemName) {
  if (!moonlitGardenActive || moonlitGardenAttempted) {
    return;
  }

  moonlitGardenAttempted = true;
  moonlitGardenActive = false;
  moonlitItemActions.hidden = true;

  const item = Array.from(backpackItemsList.children)
    .find((entry) => entry.dataset.itemName === itemName);
  if (!item) {
    showMoonlitItemFailure(`背包中沒有道具【${itemName}】。`);
    return;
  }

  if (itemName !== "銀月之證") {
    showMoonlitItemFailure("祭壇閃過一道微光，很快又暗了下去。");
    return;
  }

  if (!towerEndPartIndices.has(currentPartIndex)) {
    showMoonlitItemFailure("此層尚未設置終點，無法使用銀月之證。");
    return;
  }

  changeBackpackItem(itemName, -1);
  moonlitItemFeedback.hidden = true;
  silverMoonShortcutUsed = true;
  updateTowerRaCounter();
  const resultText = "祭壇發出小小的光芒，當光芒消失時，你放上的那塊銀月之證也消失無蹤。<br><br><strong>【可直接前往本層終點】</strong>";
  displayTextGradually(resultText);
  recordDrawnText(resultText);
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

function getTowerRulesRecap() {
  const drawnRuleLabels = new Set(
    drawnTexts.flatMap((text) => Array.from(
      text.matchAll(/【規則】-【([^】]+)】/g),
      (match) => match[1]
    ))
  );

  return fallenTowerRuleTexts.map((ruleText) => {
    const ruleLabel = ruleText.match(/【規則】-【([^】]+)】/)?.[1];
    if (!ruleLabel) {
      throw new Error("Tower rule entry is missing its label.");
    }

    if (drawnRuleLabels.has(ruleLabel)) {
      return ruleText;
    }

    const number = ruleLabel.replace(/^第/, "").replace(/條$/, "");
    return `【規則】-【第${number}條】-？`;
  }).join("<br>");
}

function restartGame() {
  clearInterval(typingTimer);
  typingTimer = null;
  typingCharacters = [];
  typingCharacterIndex = 0;
  draggedItem = null;
  draggedItemList = null;

  remainingTexts.forEach((part, index) => {
    remainingTexts[index] = [...textParts[index].texts];
  });
  drawnTexts.length = 0;
  recordedPartLabels.clear();
  currentPartIndex = 0;
  starlight = 0;
  starlightThresholdStoryShown = false;
  starRiddleAttempts = 0;
  starRiddleSolved = false;
  starRiddleConsumed = false;
  starRiddlePromptPending = false;
  moonlitGardenActive = false;
  moonlitGardenAttempted = false;
  towerEventPending = false;
  atlasRiddlePending = false;
  atlasRiddleSolved = false;
  tideRiddlePending = false;
  tideRiddleSolved = false;
  whiteBirchLakeRiddlePending = false;
  whiteBirchLakeRiddleSolved = false;
  lapusNarratCompanyStoryShown = false;
  unlockedLapusNarratDialogues.clear();
  unlockedLapusNarratDialogues.add("lapusNarrat");
  pendingStoryPartIndex = null;
  preludePlaybackPending = false;
  towerRaCount = 0;
  towerTotalRaCount = 0;
  candleExpiryDrawCounts = [];
  candleHasBeenFound = false;
  silverMoonShortcutUsed = false;

  randomTextPart.textContent = textParts[0].label;
  randomTextOutput.textContent = "按下按鈕，抽取一句故事文本。";
  randomTextButton.hidden = false;
  randomTextButton.disabled = false;
  restartGameButton.hidden = true;
  currentLocation.textContent = "";
  currentLocation.hidden = true;
  nextPhaseButton.hidden = true;
  nextFloorButton.hidden = true;
  starlightCount.hidden = true;
  towerRaCounter.hidden = true;
  randomTextHistory.value = "";
  randomTextHistoryContainer.hidden = true;
  randomTextHistoryPlaceholder.hidden = false;
  backpackItemsList.replaceChildren();
  backpackItemsList.hidden = true;
  backpackInstructions.hidden = true;
  backpackEmpty.hidden = false;
  showMoonlitItemActions(false);
  clearTowerEventControls();
  starRiddleForm.hidden = true;
  starRiddleAnswer.value = "";
  starRiddleFeedback.textContent = "";
  starRiddleFeedback.hidden = true;
  atlasRiddleForm.hidden = true;
  atlasRiddleAnswer.value = "";
  atlasRiddleFeedback.textContent = "";
  atlasRiddleFeedback.hidden = true;
  tideRiddleForm.hidden = true;
  tideRiddleAnswer.value = "";
  tideRiddleFeedback.textContent = "";
  tideRiddleFeedback.hidden = true;
  whiteBirchLakeRiddleForm.hidden = true;
  whiteBirchLakeRiddleAnswer.value = "";
  lapusNarratControls.hidden = true;
  lapusNarratDialogueOptions.replaceChildren();
  lapusNarratDialogueOptions.hidden = true;
  textOrderContainer.hidden = true;
  textOrderList.replaceChildren();
  textOrderFeedback.textContent = "";
  updateStarlightDisplay();
  updateTowerRaCounter();
}

restartGameButton.addEventListener("click", restartGame);

nextPhaseButton.addEventListener("click", () => {
  const endPartIndex = towerEndPartIndices.get(currentPartIndex);
  if (!textParts[currentPartIndex].towerPool
    || (towerRaCount < 6 && !silverMoonShortcutUsed)
    || typingTimer !== null
    || endPartIndex === undefined) {
    return;
  }

  clearTowerEventControls();
  currentPartIndex = endPartIndex;
  if (currentPartIndex === thirdFloorEndPartIndex) {
    atlasRiddleSolved = false;
    atlasRiddlePending = false;
  }
  if (currentPartIndex === fourthFloorEndPartIndex) {
    tideRiddleSolved = false;
    tideRiddlePending = false;
  }
  atlasRiddleForm.hidden = true;
  atlasRiddleFeedback.hidden = true;
  tideRiddleForm.hidden = true;
  tideRiddleFeedback.hidden = true;
  const endStory = currentPartIndex === fifthFloorEndPartIndex && starRiddleSolved
    ? fallenTowerFifthFloorEndStory
    : textParts[currentPartIndex].prelude;
  const finalStory = currentPartIndex === towerTopPartIndex
    ? `${endStory}<br><br>${getTowerRulesRecap()}`
    : endStory;
  randomTextPart.textContent = textParts[currentPartIndex].label;
  currentLocation.textContent = textParts[currentPartIndex].locationLabel
    ? `目前位置：${textParts[currentPartIndex].locationLabel}`
    : `目前位置：第${textParts[currentPartIndex].floorNumber}層終點`;
  currentLocation.hidden = false;
  nextPhaseButton.hidden = true;
  nextFloorButton.hidden = true;
  randomTextButton.disabled = true;
  updateStarlightDisplay();
  updateTowerRaCounter();
  showMoonlitItemActions(false);

  const partLabel = textParts[currentPartIndex].label;
  if (!recordedPartLabels.has(partLabel)) {
    drawnTexts.push(partLabel);
    recordedPartLabels.add(partLabel);
  }
  recordDrawnText(finalStory);
  randomTextHistoryPlaceholder.hidden = true;
  randomTextHistoryContainer.hidden = false;
  preludePlaybackPending = true;
  displayTextGradually(finalStory);
});

nextFloorButton.addEventListener("click", () => {
  if (!floorEndPartIndices.has(currentPartIndex) || typingTimer !== null) {
    return;
  }

  clearTowerEventControls();
  const nextFloorIndex = nextFloorPartIndices.get(currentPartIndex);
  if (nextFloorIndex === undefined) {
    return;
  }

  currentPartIndex = nextFloorIndex;
  towerRaCount = 0;
  silverMoonShortcutUsed = false;
  randomTextPart.textContent = textParts[currentPartIndex].label;
  randomTextOutput.textContent = "";
  currentLocation.textContent = `目前位置：第${textParts[currentPartIndex].floorNumber}層`;
  currentLocation.hidden = false;
  nextFloorButton.hidden = true;
  randomTextButton.disabled = !textParts[currentPartIndex].towerPool;
  updateStarlightDisplay();
  updateTowerRaCounter();
  showMoonlitItemActions(false);

  const nextFloorLabel = textParts[currentPartIndex].label;
  if (!recordedPartLabels.has(nextFloorLabel)) {
    recordDrawnText(nextFloorLabel);
    recordedPartLabels.add(nextFloorLabel);
  }
});

randomTextButton.addEventListener("click", () => {
  if (starRiddlePromptPending
    || towerEventPending
    || atlasRiddlePending
    || tideRiddlePending
    || whiteBirchLakeRiddlePending) {
    return;
  }

  if (!textOrderContainer.hidden) {
    return;
  }

  if (typingTimer !== null) {
    finishTyping();
    return;
  }

  clearTowerEventControls();

  if (pendingStoryPartIndex !== null) {
    currentPartIndex = pendingStoryPartIndex;
    pendingStoryPartIndex = null;
    randomTextPart.textContent = textParts[currentPartIndex].label;
    const part = textParts[currentPartIndex];
    if (part.towerPool) {
      towerRaCount = 0;
      candleExpiryDrawCounts = [];
      candleHasBeenFound = false;
      silverMoonShortcutUsed = false;
      updateCandleInventoryLabel();
      currentLocation.textContent = `目前位置：第${part.floorNumber}層`;
      currentLocation.hidden = false;
    }
    updateStarlightDisplay();
    updateTowerRaCounter();
    showMoonlitItemActions(false);

    if (part.prelude) {
      const partLabel = part.label;
      if (!recordedPartLabels.has(partLabel)) {
        drawnTexts.push(partLabel);
        recordedPartLabels.add(partLabel);
      }
      if (!drawnTexts.includes(part.prelude)) {
        drawnTexts.push(part.prelude);
      }

      randomTextHistory.value = drawnTexts.map(formatTextForHistory).join("\n");
      randomTextHistoryPlaceholder.hidden = true;
      randomTextHistoryContainer.hidden = false;
      starRiddleFeedback.hidden = true;
      starRiddleFeedback.textContent = "";
      preludePlaybackPending = true;
      randomTextButton.disabled = false;
      displayTextGradually(part.prelude);
      return;
    }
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
  let selectedEvent = null;
  if (textParts[currentPartIndex].towerPool) {
    selectedText = pickRandomText(textParts[currentPartIndex].texts);
    selectedEvent = fallenTowerEvents.find((event) => event.text === selectedText) || null;
  } else if (textParts[currentPartIndex].repeatable) {
    const hasSixSilverMoonTokens = currentPartIndex === starlightPartIndex
      && getBackpackItemQuantity("銀月之證") >= 6;
    const selectableTexts = textParts[currentPartIndex].texts.filter(
      (text) => (!starRiddleConsumed || !text.includes(starRiddleMarker))
        && (!hasSixSilverMoonTokens || !text.includes("獲得道具【銀月之證】"))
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
  if (textParts[currentPartIndex].windRiddle) {
    whiteBirchLakeRiddlePending = true;
    whiteBirchLakeRiddleSolved = false;
    preludePlaybackPending = true;
  }
  if (textParts[currentPartIndex].lapusNarrat) {
    preludePlaybackPending = true;
  }
  displayTextGradually(resolvedText);
  starRiddleFeedback.hidden = true;
  starRiddleFeedback.textContent = "";

  applyItemEffects(selectedText);
  if (textParts[currentPartIndex].towerPool) {
    recordTowerDraw(selectedEvent);
  }
  showTowerEventActions(selectedEvent);
  showMoonlitItemActions(selectedEvent?.id === "moonlitGarden");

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

  if (textParts[currentPartIndex].towerPool || !drawnTexts.includes(resolvedText)) {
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
atlasRiddleForm.addEventListener("submit", handleAtlasRiddleSubmit);
tideRiddleForm.addEventListener("submit", handleTideRiddleSubmit);
whiteBirchLakeRiddleForm.addEventListener("submit", handleWhiteBirchLakeRiddleSubmit);

lapusNarratDialogueButton.addEventListener("click", () => {
  if (!textParts[currentPartIndex].lapusNarrat || typingTimer !== null) {
    return;
  }

  renderLapusNarratDialogueOptions();
  lapusNarratDialogueOptions.hidden = !lapusNarratDialogueOptions.hidden;
});

lapusNarratContinueButton.addEventListener("click", () => {
  if (!textParts[currentPartIndex].lapusNarrat || typingTimer !== null) {
    return;
  }

  lapusNarratDialogueOptions.hidden = true;
  if (!lapusNarratCompanyStoryShown) {
    lapusNarratCompanyStoryShown = true;
    unlockedLapusNarratDialogues.add("larices");
    unlockedLapusNarratDialogues.add("lrciesFabulae");
    lapusNarratControls.hidden = true;
    randomTextButton.disabled = true;
    recordDrawnText(lapusNarratCompanyStory);
    preludePlaybackPending = true;
    displayTextGradually(lapusNarratCompanyStory);
    return;
  }

  lapusNarratControls.hidden = true;
  currentPartIndex += 1;
  randomTextPart.textContent = textParts[currentPartIndex].label;
  randomTextOutput.textContent = "按下按鈕，抽取一句故事文本。";
  randomTextButton.hidden = false;
  randomTextButton.disabled = false;
  updateStarlightDisplay();
  updateTowerRaCounter();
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
  updateStarlightDisplay();
  randomTextButton.disabled = false;
});