import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Compass,
  Coins,
  Maximize2,
  MessageCircle,
  Music2,
  Pause,
  Play,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import "./BramJournal.css";

const bramPortrait = "/manus-storage/bram-tongxian-portrait_ac50e20c.png";
const hankPortrait = "/manus-storage/hank-tongxian-portrait_a2af4f00.png";
const themeMusic = "/manus-storage/bram-theme_00ac0eb2.mp3";

type Movement = {
  id: string;
  number: string;
  title: string;
  cue: string;
  coverImage: string;
  coverAlt: string;
  paragraphs: string[];
  refrain?: string;
};

type Lightbox = { src: string; alt: string; caption: string };

const movements: Movement[] = [
  {
    id: "overture",
    number: "01",
    title: "凡達林與白龍的消息",
    cue: "前奏・期待中帶點酒意",
    coverImage: "/manus-storage/chapter-01-vandarin_05f1d145.png",
    coverAlt: "暮色中的凡達林，布拉姆與漢克在公告欄前讀取白龍消息",
    paragraphs: [
      "今晚，石丘客棧的床比路斯坎到這裡的每一塊石頭都軟。漢克在另一頭已經打起鼾來，像一具工作過頭的風箱。這種聲音若放進風笛曲子裡，應該能做很好的低音部。我把風笛靠在床邊，決定把今天記下來。畢竟，一段傳說若不立刻寫進歌裡，明天就可能只剩下酒館裡一句被人記錯的笑話。",
      "凡達林比我想像得更像一首還沒寫完的歌。鎮上有新木屋，也有搖搖欲墜的舊石牆；有農人、石匠、商人、礦工，還有每個看起來都把武器放在觸手可及處的人。這地方沒有城牆，卻有一種不肯退後的韌勁。那種韌勁很像矮人，所以我喜歡它。",
      "我和漢克在鎮長大廳外的公告欄看見消息。一頭白龍正在附近活動，而西南方有兩名矮人探勘者還埋頭挖著古老遺跡。漢克看著公告，問我是不是該去幫忙。我想，若有人正在山裡挖掘矮人的舊家園，至少該有人提醒他們天上有條白龍。於是我們決定接下委託。",
      "我還以為鎮長會出來和我們握手，祝我們好運，再請一輪酒。結果哈賓・韋斯特先生連門都不開。他隔著門問我們是不是龍，還要求我們把地圖從門縫塞進去，才肯替我們標記目的地。若我真是龍，恐怕也會被這種待客之道氣得噴火。不過他總算指出礦工小徑的方向，也答應任務完成後給我們報酬。",
    ],
    refrain: "副歌第一句：勇敢的人不一定沒有害怕，只是比害怕多走了一步。",
  },
  {
    id: "road",
    number: "02",
    title: "兩雙短腿往西南方走",
    cue: "第一節・快板，踩著碎石前進",
    coverImage: "/manus-storage/chapter-02-southwest-road_59e663f2.png",
    coverAlt: "布拉姆與漢克沿著碎石山路往西南方行走，遠處有山羊",
    paragraphs: [
      "我們徒步離開凡達林。漢克問附近有沒有能讓矮人騎的大山羊，最好還得長著很大的角。我很支持這個想法。風笛、麥酒、巨角山羊，這三樣東西放在一起，任何旅途都會立刻變好。可惜當地只有普通山羊，沒有足以承載我們兩兄弟豪情的那一種。",
      "路上有居民認出我們不是本地人。他聽說我從路斯坎來，笑著說我那雙小短腿真是走了好遠。我告訴他，打鐵的叮咚聲本來就是好樂曲，路走得越遠，能收進歌裡的節奏就越多。那人便告訴我們，挖掘場的兩名盾矮人已經在山裡找礦脈很久，最近才清出一處被掩埋的古老聚落。他們叫達茲林和諾布斯。",
      "這個消息讓我更想快些趕到。那可能是矮人大家園的一段殘頁。即使那裡不是我歌謠裡所說的「鐵砧沉睡之門」，也可能有人知道更多。故事不會總是直接唱出答案，有時只會先給你一個方向。",
    ],
  },
  {
    id: "excavation",
    number: "03",
    title: "燒毀的聚落與探勘者",
    cue: "第二節・中板，峽谷裡的回音",
    coverImage: "/manus-storage/chapter-03-burned-settlement_4804e546.png",
    coverAlt: "峽谷深處的燒毀矮人聚落與探勘者營火",
    paragraphs: [
      "挖掘場坐落在峽谷深處。黑色石牆上掛著殘破的門，門後的聚落已經安靜太久。燒成焦炭的屋架、被雪崩掩過又重新清出的石基、堆滿瓦礫的石井，都讓人看得出這裡曾經有人生活，也曾經被某種可怕的事突然打斷。",
      "達茲林和諾布斯正圍著火吃乾糧。我們一開口就把白龍的消息告訴他們。達茲林當場嚇了一跳，諾布斯卻悄悄懷疑我們是不是想把他們趕走，好獨占遺跡裡的收穫。這可真冤枉。若我真想獨占寶物，我就不會帶著風笛和漢克來了。風笛會佔位置，漢克則會把任何寶物的重量算得清清楚楚。",
      "最後，他們相信了我們，也請我們幫忙處理神殿裡的危險。達茲林交給我一顆傳訊石，說需要幫助時可以呼叫他們。這東西上頭刻著一張側臉與張開的嘴，像一顆把遠方的聲音藏在石頭裡的耳朵。我很喜歡這個想法。也許有一天，我能把風笛聲送進去，讓它在另一座山裡響起。",
    ],
  },
  {
    id: "temple",
    number: "04",
    title: "阿巴索的神殿",
    cue: "間奏・低音部不祥地響起",
    coverImage: "/manus-storage/chapter-04-abathor-temple_26786947.png",
    coverAlt: "鑿入峽谷石壁的阿巴索古老神殿入口與兩尊矮人石像",
    paragraphs: [
      "聚落後方的神殿鑿在峽谷石壁裡。門邊立著兩尊矮人石像，臉上掛著不該出現在同胞臉上的笑容。我一看就覺得不對。漢克也警戒起來，努力想起在酒館、手稿和舊歌謠中聽過的名字。",
      "漢克認出這是阿巴索的神殿，一位與貪婪相連的矮人邪神。傳說裡，祭司會在日食時獻上血與寶石；後來神明嫌祭品不夠，便用地震與雪崩毀了整個聚落。那些沒立刻死去的祭司，據說被變成白色的果凍怪，永遠留在神殿裡，成為飢餓與貪婪的形狀。",
      "我把這些告訴達茲林與諾布斯。達茲林覺得可怕，諾布斯卻先想到神殿裡可能還留著寶石。這就是故事可怕的地方。同一段傳說，有人聽見的是警告，有人聽見的卻是金幣落地的聲音。",
    ],
  },
  {
    id: "jelly",
    number: "05",
    title: "祭壇上方的果凍怪",
    cue: "第三節・不協和，所有人放低聲音",
    coverImage: "/manus-storage/chapter-05-white-jelly_ed1f81a1.png",
    coverAlt: "白色果凍怪倒掛在黑暗神殿祭壇上方，兩名矮人悄悄後退",
    paragraphs: [
      "神殿裡沒有光。對矮人來說，這不算什麼問題，但黑暗裡的安靜總會讓風笛手的手指有點發癢。我忍住了，因為漢克已經用那種「你要是現在吹，我就把風笛塞進你背包最底下」的眼神看著我。",
      "漢克摸著石牆，展開震顫感知。腳下的石頭告訴他，附近有密門，有一根石柱似乎是空心的。接著我們抬起頭，看見了一團白色果凍怪貼在祭壇天花板上。它垂下觸手，像一首不肯結束的壞和弦。",
      "漢克馬上認出這種東西常在礦坑與幽暗地域出沒，並提醒我別用劈砍武器。他看了看自己的巨斧和手斧，表情立刻變得很有教育意義。我們很快明白，只有我們兩個，而且手上多是難以發揮作用的武器，現在硬打並不叫勇敢，只叫替果凍怪準備晚餐。",
      "於是我們慢慢後退。那怪物向前蠕動了一點，又回到祭壇上方，像是守著自己的獵場。我也在另一側發現一扇暗門，卡扣藏在矮人雕刻的紋路中。那裡肯定還有更多祕密，只是今天還不是解開它的時候。",
    ],
    refrain: "副歌第二句：勇氣不是把斧頭揮向每一道黑影，\n而是知道何時帶著同伴回到火光裡。",
  },
  {
    id: "return",
    number: "06",
    title: "撤退不是失去旋律",
    cue: "第四節・回到火光裡",
    coverImage: "/manus-storage/chapter-06-retreat_38a87302.png",
    coverAlt: "銅弦兄弟帶著兩名矮人探勘者走回凡達林的火光",
    paragraphs: [
      "我們回到達茲林與諾布斯身邊，如實告訴他們神殿裡有什麼。達茲林很失望，諾布斯更不甘心。他們爭吵起來，怪誰要來挖神殿，怪誰耽誤了找礦脈，也怪那團果凍壞了事情。",
      "我告訴他們，這只是一次挫折，不是故事結尾。白龍在附近，神殿裡又有怪物，先回凡達林不是放棄，而是讓下一次有更多人能回來繼續唱。最後，他們同意收拾東西，跟我們回鎮上。",
      "我仍想回到那裡。那座神殿雖然不是矮人大家園該有的模樣，但它也屬於矮人歷史的一部分。歌只唱光榮是不夠的，也得唱那些讓人羞愧、讓人迷失，卻能提醒後人的段落。",
    ],
  },
  {
    id: "coda",
    number: "07",
    title: "五十枚金幣與石丘客棧",
    cue: "尾奏・金幣、香腸與白噪音",
    coverImage: "/manus-storage/chapter-07-inn-and-coins_9e5c8191.png",
    coverAlt: "石丘客棧的餐桌，布拉姆吃著香腸吹風笛，漢克帶著金幣回來",
    paragraphs: [
      "回到凡達林後，漢克先把一枚金幣交到我手裡，說那是我們兩個人的房費。這是很實際的兄弟情誼：不必多說，先把門打開，先讓今晚有地方睡。我拿那枚金幣開好了房間，接著花一枚銀幣買自己的晚餐——腊腸、肉餅與麥酒。至於漢克的那一份？他還沒在晚餐前給我錢，所以我沒有替他點。我一邊吃，一邊吹著風笛，讓旋律先替我把這頓飯記下來。",
      "漢克去找哈賓・韋斯特領賞。鎮長確認達茲林與諾布斯真的在石丘客棧，才願意付報酬；而付錢的方式也很符合他：五十枚金幣，一枚一枚從門縫滾出來。漢克大概得彎腰五十次才能全部撿完。等他領賞回到客棧時，我已經吃到一半了。他發現自己沒有晚餐，而我告訴他原因很簡單：他沒有先給我錢，所以我沒有替他點餐。漢克聽完，問我為什麼不幫他墊。",
      "夜深後，我們回到同一個房間休息。漢克說早就習慣把彼此當白噪音。我想這是他能說出的最親切的話。長休過後，我們都覺得自己比前一天更有力氣，也更知道接下來該往哪裡走。",
      "明天，凡達林的公告欄還有兩張委託。阿巴索神殿的暗門也還在山裡等著。至於那句歌詞，我仍沒有找到答案。",
    ],
  },
  {
    id: "finale",
    number: "08",
    title: "仍候遠行者叩響",
    cue: "尾聲・留下一個未解的音",
    coverImage: "/manus-storage/chapter-08-sleeping-anvil-gate_3e6cbb82.png",
    coverAlt: "雪山陰影下的古老鐵砧之門，布拉姆帶著風笛站在門前",
    paragraphs: [
      "「鐵砧沉睡之門，仍候遠行者叩響。」",
      "我會繼續走下去。我要把這座被燒毀的聚落、那個怕龍怕得不敢開門的鎮長、神殿天花板上的白色果凍怪，還有漢克的鼾聲，一起寫進歌裡。",
      "因為只要有人還願意唱，失落的家園就不算真的被遺忘。",
    ],
  },
  {
    id: "vincent",
    number: "09",
    title: "風笛、牛車與一群不請自來的獸人",
    cue: "續頁・文森特跑得比計畫快",
    coverImage: "/manus-storage/bram-cart-cow-02_fefd26d6.png",
    coverAlt: "布拉姆與漢克駕著母牛文森特拉著補給牛車，沿特里博爾小徑狂奔",
    paragraphs: [
      "這趟路原本只是送一袋燻肉，後來變成獅身人面獸搶走整袋燻肉、我在睡袋上繡圖案、喝醉撞門、駕著母牛文森特在特里博爾小徑狂飆，最後還要對付一群被我的風笛吸引出來的獸人。除了燻肉沒了、門壞了、我摔了一跤、牛車差點開錯路，還有六個獸人以外，一切都在掌握之中。",
      "清晨，我和漢克在石丘客棧醒來，先去找艾爾莎吃硬得像石頭的大麥麵包、燻肉、燻香腸和濃稠飲品。她請我們把一大袋約五十磅的燻山羊肉送到安布拉奇山風車屋，交給藥水調配師阿達布拉。我聞得出來那是好肉，卻完全沒想到它很快會成為一場外交事件的核心。",
      "山頂的風車屋外，一隻獅身人面獸正在撞門。漢克先把牠當成變異獅子，我則認出牠是會飛、會說話、尾巴很危險，而且對食物有明確意見的怪物。牠撲向漢克想搶燻肉，結果被兄長用重武器劈中嘴。牠負傷後仍向我射出尾刺，我先叫漢克冷靜，問牠到底想吃什麼。",
      "獅身人面獸說白龍搶走了牠在劍刃山脈的獵場，牠只是餓得受不了。漢克說可以分牠幾塊，只要牠離開、別再回來。牠用尾刺挑起整袋燻肉，飛向劍刃山脈和絕冬森林，還回頭解釋：整袋也可以算幾塊。我學到談判最需要小心的地方，就是對方可能真的聽懂你的每一個字。",
      "阿達布拉邀請我們進風車屋。她是草藥師，也是裳提亞、大地母親的信徒；她送給我們每人一瓶治療藥水，並決定留在能保護自己的風車屋。門板與門框被撞壞後，漢克用睡袋和木條做了一扇臨時門簾，我則在睡袋上繡了風車和獅身人面獸。真正的門等她修，故事則由我替它留下。",
      "回到凡達林後，我們從鎮長哈賓・韋斯特的門縫裡數出二十五枚金幣，又確認矮人探勘者的遺跡委託仍未處理。艾爾莎聽見燻肉被整袋帶走，確認阿達布拉平安後，搬出一桶珍藏黑麥酒請我們喝。我喝到下午，跳上桌唱矮人山歌，摔下來撞到地面，受到兩點傷害。我認為是桌子先動的手。漢克最後把我和其他醉倒的矮人拖回房間，並用身體把門撞壞。",
      "長休後，我和漢克升到三級。漢克買了一柄巨錘，我則把一顆黑曜石掛回泰摩拉神社屋頂。至於凡達林的城鎮配置、獅盾商會、巴森實品店、農場、果園與被獸人破壞的舊莊園，有一部分是 DM 的場外說明；那些不是我在角色內走遍城鎮後得出的情報，所以我把它們和親眼見到的事分開記。",
      "新的公告指向奶油骷髏牧場、伐木營地與山腳金礦。巴森實品店交給我們一輛雙人牛車和一頭負責拉車的母牛，牠叫文森特。再說一次：文森特是母牛，不是公牛，也不是兩頭牛一起拉車。車上裝著乾肉、起司、麵包、麥芽酒和油，我們把背包也放上去，往特里博爾小徑出發。",
      "我一開始駕車就把方向拐歪，漢克接手後也讓我們在岔路附近浪費了幾英里。這不能算迷路，只能算對附近地形進行比較積極的研究。途中我們看見白龍從斜前方飛過；第一晚在牛車旁升火，漢克磨利武器，我因補給箱封著只好喝水，並努力假裝那是酒。第二天文森特越跑越快，最後拉著滿車補給在小徑上狂奔，速度比計畫更像一首歌。",
      "我們在康尼貝里借宿，接著前往奶油骷髏牧場。文森特在那裡找到了牠的公牛同伴佩圖尼亞，兩頭牛一起往牧場走。牧場有玉米田、蘋果園、菜園、豬群、農舍與穀倉，卻被火災和搜刮弄得一團糟；農舍與穀倉之間躺著獸人和人類的屍體，農場主阿方索則不見蹤影。",
      "我在農場吹起風笛，這本身沒有問題；問題是農舍裡剛好有一群獸人在吃肉喝酒。他們聽見聲音後衝出來，還把我們和牛車當成另一支商隊。漢克用巨斧攻擊膝蓋並使出動作如潮，我用流光閃靈把敵人照亮、燒到只剩骨架，也用法術干擾敵人而沒有波及漢克和補給。漢克把自己的「光天斬」從一名獸人的胯部一路劈到頭，最後我們留下昏迷與被綁住的獸人，逼問出農場主在地下室。",
      "阿方索被綁在地下室的椅子上，頭套粗布袋，嘴裡塞著臭襪子，旁邊還有一排奶油做成、表面塗蠟的骷髏頭。我替他施放療傷術，漢克割斷繩子並把巨錘交給他。阿方索一走出地窖就用巨錘把剩下的獸人砸開；他說自己以前一個人打倒過兩名獸人，只是退休後身體僵硬，才會被麻袋偷襲。我沒有反駁，那一刻他確實比大多數老人都有精神。",
      "阿方索看見佩圖尼亞後抱住牛頭，激動得流淚。嚴格來說，是文森特自己找到佩圖尼亞，不是我們把牠從敵人手裡救出來；但如果沒有我們把文森特帶來，故事也不會走到這裡。阿方索送給漢克一件秘銀鎖子甲，並決定留下重建牧場。土地還在，人還在，牧場就能重新開始。天色很晚了，他邀請我們留下長休，也讓文森特去玉米田好好吃草。",
      "現在還有三項尚未完成的委託：岩石地精洞穴、伐木營地補給與山腳金礦護送。黃油骷髏牧場的救援已經完成，但是否回凡達林向哈賓正式報告並領取報酬，還要再確認。我得到了一個故事、一件刺繡、一瓶治療藥水，還有一頭很有主見的母牛朋友。漢克得到了一柄新巨錘與秘銀鎖子甲，而我得到了一個新副歌：文森特拉著車，佩圖尼亞在前頭；漢克揮著錘，我吹風笛把獸人叫出來；牧場還在，兄弟還在，只要火光沒熄，故事就還能繼續唱下去。",
    ],
    refrain: "新副歌：文森特拉著車，佩圖尼亞在前頭；漢克揮著錘，我吹風笛把獸人叫出來。",
  },
];

const fieldNotes = [
  { icon: ShieldAlert, label: "完成委託", value: "救出阿方索・卡拉佐恩，找回公牛佩圖尼亞；正式結算仍待確認。" },
  { icon: Coins, label: "新得物品", value: "漢克取得巨錘與秘銀鎖子甲；布拉姆持有一瓶治療藥水。" },
  { icon: MessageCircle, label: "牛車夥伴", value: "母牛文森特帶著兄弟狂奔，並找回自己的公牛朋友佩圖尼亞。" },
  { icon: Compass, label: "未完委託", value: "岩石地精洞穴、伐木營地補給、山腳金礦護送；牛車與文森特也要記得歸還。" },
];

export default function BramJournal() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeId, setActiveId] = useState(movements[0].id);
  const [progress, setProgress] = useState(0);
  const [partyOpen, setPartyOpen] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);
  const [playing, setPlaying] = useState(false);
  const [playerStatus, setPlayerStatus] = useState("點擊圓形播放鍵，讓風笛替日記開場");

  useEffect(() => {
    document.title = "《矮人兄弟，想去哪就去哪》｜布拉姆・銅弦";
    const updateProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(100, Math.max(0, (window.scrollY / height) * 100)) : 0);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const followHash = () => {
      const id = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!id) return;
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.01, 0.3, 0.6] },
    );
    movements.forEach(movement => {
      const element = document.getElementById(movement.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!partyOpen && !lightbox) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPartyOpen(false);
        setLightbox(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [partyOpen, lightbox]);

  const goTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
  };

  const togglePlayer = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
        setPlayerStatus("風笛正在前面探路・循環播放中");
      } catch {
        setPlayerStatus("瀏覽器阻擋了播放，請再點一次");
      }
    } else {
      audio.pause();
      setPlaying(false);
      setPlayerStatus("已暫停・點擊播放鍵繼續風笛");
    }
  };

  const openPortrait = (portrait: Lightbox) => {
    setPartyOpen(false);
    setLightbox(portrait);
  };

  return (
    <main className="bram-site" id="top">
      <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到日記首頁"><Music2 size={16} /><span>布拉姆・銅弦</span></a>
        <p className="header-title">《矮人兄弟，想去哪就去哪》</p>
        <div className="header-actions">
          <button className="brothers-button" type="button" onClick={() => setPartyOpen(true)}><Users size={14} /> 銅弦兄弟</button>
        </div>
      </header>

      <section className="hero" aria-labelledby="journal-title">
        <div className="portrait-frame">
          <button className="portrait-button" type="button" onClick={() => openPortrait({ src: bramPortrait, alt: "火紅捲髮、紅鬍子，抱著風笛的矮人吟遊詩人布拉姆・銅弦", caption: "布拉姆・銅弦，風笛永不離手" })} aria-label="放大布拉姆・銅弦肖像">
            <img src={bramPortrait} alt="火紅捲髮、紅鬍子，抱著風笛的矮人吟遊詩人布拉姆・銅弦" />
            <span className="zoom-hint"><Maximize2 size={12} /> 點擊放大</span>
          </button>
        </div>
        <div className="hero-copy">
          <p className="kicker"><span /> 風笛、紅鬍子與失落的矮人歌謠 <span /></p>
          <h1 id="journal-title">矮人兄弟，<br />想去哪<br /><em>就去哪</em></h1>
          <div className="score-rule" aria-hidden="true"><i /><Music2 size={19} /><i /></div>
          <p className="deck">布拉姆・銅弦在凡達林與特里博爾小徑冒險後寫下的樂譜式日記。這不是戰報，而是一首仍在前進的歌。</p>
          <p className="meta">凡達林・特里博爾小徑 <b>・</b> 銅弦兄弟 <b>・</b> 牧場長休前的續頁</p>
          <div className={`theme-player ${playing ? "is-playing" : ""}`}>
            <audio ref={audioRef} preload="metadata" loop src={themeMusic} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlayerStatus("主題曲暫時無法載入")} />
            <button className="play-button" type="button" onClick={togglePlayer} aria-label={playing ? "暫停布拉姆風笛主題曲" : "播放布拉姆風笛主題曲"} aria-pressed={playing}>
              {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            </button>
            <div className="player-main">
              <div className="player-heading"><span className="player-eyebrow">本頁主題曲</span><strong>銅弦兄弟上路</strong><span className="player-note">♩ 風笛・鼓・號角・魯特琴</span></div>
              <p className="player-status">{playerStatus}</p>
            </div>
          </div>
        </div>
      </section>

      <nav className="mobile-nav" aria-label="日記段落導覽">
        <label htmlFor="movement-select">段落</label>
        <div>
          <select id="movement-select" value={activeId} onChange={event => goTo(event.target.value)} aria-label="選擇日記段落">
            {movements.map(movement => <option key={movement.id} value={movement.id}>{movement.number}・{movement.title}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </nav>

      <div className="page-layout">
        <aside className="toc" aria-label="日記曲目">
          <p className="toc-title"><Music2 size={15} /> 曲目</p>
          <ol>
            {movements.map(movement => <li key={movement.id} className={activeId === movement.id ? "is-active" : ""}><a href={`#${movement.id}`} onClick={event => { event.preventDefault(); goTo(movement.id); }}><b>{movement.number}</b><span>{movement.title}</span></a></li>)}
          </ol>
          <p className="toc-tail">下一句尚未寫定</p>
        </aside>

        <article className="score-paper" aria-label="《矮人兄弟，想去哪就去哪》日記正文">
          <header className="paper-header"><span>布拉姆・銅弦</span><span>♩ = 以勇氣前行</span><span>凡達林・續頁</span></header>
          {movements.map(movement => (
            <section className={`movement ${movement.id === "finale" ? "final-line" : ""}`} id={movement.id} key={movement.id} aria-labelledby={`${movement.id}-title`}>
              {movement.id !== "finale" && <header className="movement-header"><span className="movement-number">{movement.number}</span><div><p>{movement.cue}</p><h2 id={`${movement.id}-title`}>{movement.title}</h2></div></header>}
              {movement.id === "finale" && <h2 className="sr-only" id={`${movement.id}-title`}>{movement.title}</h2>}
              <figure className="movement-cover">
                <img src={movement.coverImage} alt={movement.coverAlt} />
                <figcaption>{movement.number}・{movement.title}的樂章封面</figcaption>
              </figure>
              {movement.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {movement.refrain && <blockquote><Music2 size={18} /><span>{movement.refrain}</span></blockquote>}
            </section>
          ))}

          <section className="journal-notes" aria-labelledby="notes-title">
            <header><span>尾頁註記</span><h2 id="notes-title">今日收進背包的事</h2></header>
            <dl className="note-grid">
              {fieldNotes.map(note => {
                const Icon = note.icon;
                return <div key={note.label}><Icon size={16} /><div><dt>{note.label}</dt><dd>{note.value}</dd></div></div>;
              })}
            </dl>
            <p className="level-note"><span>長休後</span><strong>布拉姆・銅弦與漢克・銅弦升至 2 級</strong></p>
          </section>
          <footer className="continuation"><p>下一頁等下一段傳說來填滿</p><span>《矮人兄弟，想去哪就去哪》持續寫作中</span></footer>
        </article>
      </div>

      <footer className="site-footer"><span>布拉姆・銅弦</span><i /><span>《矮人兄弟，想去哪就去哪》</span><i /><span>持續寫作中</span></footer>

      {partyOpen && <div className="overlay brothers-overlay" role="dialog" aria-modal="true" aria-labelledby="brothers-title" onMouseDown={() => setPartyOpen(false)}>
        <section className="brothers-panel" onMouseDown={event => event.stopPropagation()}>
          <header><div><p>第一頁的兩個聲部</p><h2 id="brothers-title">銅弦兄弟</h2></div><button type="button" onClick={() => setPartyOpen(false)} aria-label="關閉銅弦兄弟面板"><X size={20} /></button></header>
          <article className="brother-card"><button type="button" onClick={() => openPortrait({ src: bramPortrait, alt: "布拉姆・銅弦", caption: "布拉姆・銅弦，風笛永不離手" })} aria-label="放大布拉姆肖像"><img src={bramPortrait} alt="布拉姆・銅弦" /></button><div><p>吟遊詩人・弟弟</p><h3>布拉姆・銅弦</h3><span>風笛從不離手。想把失落的矮人大家園寫成一首不會被忘記的歌。</span></div></article>
          <article className="brother-card"><button type="button" onClick={() => openPortrait({ src: hankPortrait, alt: "漢克・銅弦，布拉姆的兄長", caption: "漢克・銅弦，布拉姆的兄長" })} aria-label="放大漢克肖像"><img src={hankPortrait} alt="身穿重甲、持戰斧的矮人戰士漢克・銅弦" /></button><div><p>戰士・兄長</p><h3>漢克・銅弦</h3><span>擅長在危險面前判斷何時該舉斧，何時該帶著弟弟撤回火光裡。</span></div></article>
          <p className="brother-coda">一個記得旋律，一個記得回家的路。</p>
        </section>
      </div>}

      {lightbox && <div className="overlay lightbox" role="dialog" aria-modal="true" aria-label="放大檢視肖像" onMouseDown={() => setLightbox(null)}>
        <section className="lightbox-panel" onMouseDown={event => event.stopPropagation()}><button type="button" onClick={() => setLightbox(null)} aria-label="關閉放大肖像"><X size={20} /></button><img src={lightbox.src} alt={lightbox.alt} /><p>{lightbox.caption}</p></section>
      </div>}
    </main>
  );
}
