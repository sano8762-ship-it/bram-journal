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

const basePath = import.meta.env.BASE_URL;
const bramPortrait = `${basePath}assets/bram-tongxian-portrait_ac50e20c.webp`;
const hankPortrait = `${basePath}assets/hank-tongxian-portrait_a2af4f00.webp`;
const themeMusic = `${basePath}assets/bram-theme_00ac0eb2.mp3`;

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
    coverImage: `${basePath}assets/chapter-01-vandarin_05f1d145.webp`,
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
    coverImage: `${basePath}assets/chapter-02-southwest-road_59e663f2.webp`,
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
    coverImage: `${basePath}assets/chapter-03-burned-settlement_4804e546.webp`,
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
    coverImage: `${basePath}assets/chapter-04-abathor-temple_26786947.webp`,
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
    coverImage: `${basePath}assets/chapter-05-white-jelly_ed1f81a1.webp`,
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
    coverImage: `${basePath}assets/chapter-06-retreat_38a87302.webp`,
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
    coverImage: `${basePath}assets/chapter-07-inn-and-coins_9e5c8191.webp`,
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
    coverImage: `${basePath}assets/chapter-08-sleeping-anvil-gate_3e6cbb82.webp`,
    coverAlt: "雪山陰影下的古老鐵砧之門，布拉姆帶著風笛站在門前",
    paragraphs: [
      "「鐵砧沉睡之門，仍候遠行者叩響。」",
      "我會繼續走下去。我要把這座被燒毀的聚落、那個怕龍怕得不敢開門的鎮長、神殿天花板上的白色果凍怪，還有漢克的鼾聲，一起寫進歌裡。",
      "因為只要有人還願意唱，失落的家園就不算真的被遺忘。",
    ],
  },
  {
    id: "breakfast",
    number: "09",
    title: "早餐、硬麵包與燻肉",
    cue: "第二次團務・清晨的第一個聲部",
    coverImage: `${basePath}assets/chapter-09-breakfast-smoked-meat_1ebd228b.webp`,
    coverAlt: "石丘客棧的早餐桌，布拉姆與漢克面前放著硬麵包、燻肉與一大袋肉",
    paragraphs: [
      "清晨，我和漢克在石丘客棧醒來。前一晚從礦坑帶回來的疲憊還掛在肩膀上，但早餐的香味比疲憊更有說服力。我們去找艾爾莎，她端出硬得像石頭的大麥麵包、燻肉、燻香腸，還有一種適合泡著吃的濃稠飲品。",
      "艾爾莎注意到我鬍子上的泡沫。我告訴她那是她自己釀的酒，絕對沒有問題。她沒有完全相信，卻仍替我們把早餐端滿，這表示她其實很懂矮人。吃完後，她請我們把一大袋燻肉送到安布拉奇山的風車屋，交給藥水調配師阿達布拉。",
      "那袋肉沉得像一個睡著的石匠，漢克扛起來時卻只像多了一件外套。我聞得出來那是品質很好的燻山羊肉。那時我完全想不到，這袋肉會在山頂換來一場外交事件。",
    ],
  },
  {
    id: "sphinx",
    number: "10",
    title: "安布拉奇山上的獅身人面獸",
    cue: "第二次團務・山風與尾刺",
    coverImage: `${basePath}assets/chapter-10-sphinx-windmill_8af97dc0.webp`,
    coverAlt: "風車屋前的獅身人面獸伸手搶燻肉，漢克準備揮斧，布拉姆抬手談判",
    paragraphs: [
      "我們沿著凡達林後方的小山丘往上走。接近山頂時，風車屋傳來一陣又一陣撞擊聲。一名女子從二樓探出身來求救；屋外，一隻長著翅膀、尾巴帶刺的巨大怪物正把自己撞在石磚上。",
      "漢克一開始把牠當成變異獅子，我認出牠是獅身人面獸。牠撲向漢克，似乎想搶走那袋燻肉。兄長用斧頭砍向牠的嘴，接著又補了一下，讓這頭怪物終於知道我們不是容易搬走的晚餐。",
      "獅身人面獸負傷後仍向我射出警告性的尾刺。漢克準備繼續動手，我先叫他冷靜，問牠到底想吃什麼。牠說白龍搶走了牠在劍刃山脈的獵場，連獵物也一起奪走；牠不是為了金幣，只是餓得受不了。",
      "漢克說，只要牠離開、不要再回來，可以分牠幾塊燻肉。獅身人面獸用尾刺挑起整袋肉，飛向劍刃山脈和絕冬森林，還回頭喊：整袋也可以算幾塊。我想，談判中最需要小心的地方，就是對方可能真的聽懂你的每一個字。",
    ],
  },
  {
    id: "adabula",
    number: "11",
    title: "阿達布拉與臨時的門",
    cue: "第二次團務・風車屋的手藝",
    coverImage: `${basePath}assets/chapter-11-adabula-temporary-door-corrected_ca255662.webp`,
    coverAlt: "阿達布拉在受損的風車屋內接待銅弦兄弟，漢克修門，布拉姆刺繡睡袋",
    paragraphs: [
      "獅身人面獸離開後，阿達布拉邀請我們進風車屋。她是住在安布拉奇山的草藥師，也是裳提亞、大地母親的信徒。她送給我和漢克各一瓶治療藥水，說以後若還需要，就再回來找她。",
      "她不願回凡達林，因為她相信風車屋還能保護自己。她打算寫信給哈賓・韋斯特，請他不要再派人勸她回鎮上。我覺得這很合理；如果一個人已經把山頂整理成自己的家，就不該被一扇壞門決定要不要離開。",
      "風車屋的門板碎了，門框也歪了。漢克從背包拿出睡袋和木條，做出一扇簡陋的遮風門簾。他做得很認真，彷彿那是一座要塞的城門。我則拿出裁縫工具，在睡袋上繡了風車和獅身人面獸。阿達布拉會修好真正的門，而我負責讓睡袋留下故事。",
    ],
  },
  {
    id: "tavern",
    number: "12",
    title: "黑麥酒與一扇壞掉的房門",
    cue: "第二次團務・醉意漸強",
    coverImage: `${basePath}assets/chapter-12-black-rye-tavern_fce84a82.webp`,
    coverAlt: "石丘客棧裡布拉姆站在桌上吹風笛，漢克拖著醉倒的矮人走向壞掉的房門",
    paragraphs: [
      "回到凡達林後，我們先從哈賓・韋斯特的門縫裡領到一疊金幣，也確認矮人探勘者的遺跡仍然等著有人處理。接著回到石丘客棧，艾爾莎確認阿達布拉平安，便從廚房搬出一桶珍藏黑麥酒，說今天心情很好，請我們喝。",
      "那桶酒的力道很強。我喝下去後，腦子變輕，身體卻覺得自己可以搬動整張桌子。我跳上桌唱矮人山歌，唱完從桌上摔下來。我認為是桌子先動的手。",
      "喝到下午，大家幾乎都醉倒了。漢克還能走路，先把我放回房間，接著才把另外兩位矮人送回各自的房間。替他們開門時，他先撞了一次，門框晃了；又撞了一次，門框歪了；最後把那兩間房的門撞壞。等他把人安頓好，自己倒在旅館門外。至於我，醉到連自己的房間都找不到，托布倫只好把我推到地板上，靠地板替我指路。",
    ],
  },
  {
    id: "obsidian",
    number: "13",
    title: "黑曜石、公告與新的方向",
    cue: "第二次團務・長休後的晨光",
    coverImage: `${basePath}assets/chapter-13-obsidian-shrine_b1ab64e0.webp`,
    coverAlt: "布拉姆在凡達林的泰摩拉神社屋頂掛回黑曜石，漢克在一旁整理裝備",
    paragraphs: [
      "長休之後，我和漢克都覺得身體比前一天更有力氣。漢克去了獅盾商會，帶回一柄新的巨錘；我去了泰摩拉神社附近，找到一顆合適的黑曜石，把它掛回神社屋頂。石頭沒有自己唱歌告訴我來歷，所以我只記下我確實做過的事。",
      "新的公告指向奶油骷髏牧場、伐木營地和山腳金礦。最遠的牧場似乎有人正在等救援，我們決定先去那裡。哈賓・韋斯特隔著門催我們快點出發，還說補給已經交代巴森實品店準備好。",
      "巴森實品店給了我們一輛雙人牛車，還有一頭母牛，牠叫文森特。車上裝著乾肉、起司、麵包、麥芽酒和油，我們把背包也放上去，準備往特里博爾小徑出發。",
    ],
  },
  {
    id: "trail",
    number: "14",
    title: "特里博爾小徑與文森特的速度",
    cue: "第二次團務・牛車快板",
    coverImage: `${basePath}assets/bram-cart-cow-02_fefd26d6.webp`,
    coverAlt: "布拉姆與漢克駕著母牛文森特拉著補給牛車，在山路上狂奔",
    paragraphs: [
      "我一開始負責駕車，離開凡達林沒多久就把方向拐歪了。漢克接手後也沒有立刻把事情完全救回來，我們在岔路附近繞了一段路。這不能算迷路，只能算是對附近地形進行比較積極的研究。",
      "漢克在旁邊用聲音指引我，讓牛車回到正確方向。後來我們看見一頭白龍從斜前方飛過，降落到我們之前去過的小山丘。牠沒有注意到我們，盤旋一陣後飛進山脈。",
      "第一晚，我們在牛車旁升起營火。漢克磨利武器、檢查裝備；我想喝車上的麥芽酒，但補給箱已經封好，只好喝水，並努力假裝那是酒。第二天文森特越跑越快，拉著滿車補給在特里博爾小徑上一路狂奔。這件事值得寫進歌裡，歌名可以叫《文森特跑得比計畫快》。",
    ],
  },
  {
    id: "petunia",
    number: "15",
    title: "佩圖尼亞與被燒毀的牧場",
    cue: "第二次團務・牛鈴在遠方響起",
    coverImage: `${basePath}assets/chapter-15-petunia-ranch_3987899d.webp`,
    coverAlt: "文森特在被燒毀的牧場找到佩圖尼亞，銅弦兄弟站在牛車旁",
    paragraphs: [
      "我們在康尼貝里找到一棟還沒有完全倒塌的房子借宿。第二天出發後，文森特帶著我們往奶油骷髏牧場走。牠有自己的事情要做：找到牠的公牛同伴佩圖尼亞。",
      "途中，我們遇到一頭掛著牛鈴、身上有農場烙印的公牛。牠就是佩圖尼亞。文森特一看到牠，速度就放慢了。兩頭牛一起往牧場前進，看起來像是多年沒見的朋友重新走在同一條路上。",
      "奶油骷髏牧場有玉米田、蘋果園、菜園、豬群、農舍、穀倉和一間被燒壞的鐵匠鋪。但豬群在田裡到處跑，穀倉和鐵匠鋪都有火災痕跡，農舍與穀倉之間還躺著獸人與人類的屍體。財物被搜刮過，而農場主阿方索不見了。",
    ],
  },
  {
    id: "rescue",
    number: "16",
    title: "風笛招來獸人，牧場迎回主人",
    cue: "第二次團務・只要火光沒熄",
    coverImage: `${basePath}assets/chapter-16-orc-rescue-mithril_51bb73cd.webp`,
    coverAlt: "銅弦兄弟在牧場與獸人交戰，阿方索從地下室獲救，兩頭牛站在後方",
    paragraphs: [
      "我在農場吹起風笛。這本身沒有問題；風笛是樂器，是我身為吟遊詩人的一部分，也是我宣布「布拉姆・銅弦已經抵達」的方式。問題是，農舍裡剛好有一群獸人在吃肉喝酒。",
      "他們聽見風笛後衝了出來，把我們和牛車當成另一支商隊。漢克先擋在前面，用斧頭逼退那些衝得太近的獸人；我用流光法術和歌聲牽制敵人，讓光芒照住他們，也避免法術波及漢克與補給。漢克喊著自己那招「光天斬」，一斧把敵人的氣勢連同武器一起劈開。",
      "戰鬥結束後，我們留下昏迷與被綁住的獸人，逼問出農場主在地下室。阿方索被綁在椅子上，頭套粗布袋，嘴裡塞著臭襪子；牆邊還擺著一排用奶油做成、表面塗蠟的骷髏頭。我替他治療，漢克割斷繩子，還把新巨錘交到他手裡。",
      "阿方索走出地窖後，立刻用巨錘處理了還在掙扎的獸人。他說自己以前一個人打倒過兩名獸人，只是退休後身體比較僵硬，才會被從背後用麻袋偷襲。我沒有反駁，那一刻他確實比我見過的大多數老人都有精神。",
      "阿方索看見佩圖尼亞後抱住牛頭，激動得流下眼淚。嚴格說來，是文森特自己找到佩圖尼亞；但如果沒有我們把文森特帶到這裡，故事也不會走到這一步。阿方索送給漢克一件秘銀鎖子甲，並決定留下重建牧場。土地還在，人還在，牧場就能重新開始。",
      "當時，還有三項委託等著我們：岩石地精洞穴、伐木營地補給和山腳金礦護送。牧場的救援已經完成，但正式回凡達林報告與結算還要再確認。這趟旅程留下了燻肉的香味、睡袋上的刺繡、一瓶治療藥水、一件秘銀鎖子甲，還有一頭很有主見的母牛朋友。",
    ],
    refrain: "新副歌：文森特拉著車，佩圖尼亞在前頭；漢克揮著錘，我吹風笛把獸人叫出來。牧場還在，兄弟還在，只要火光沒熄，故事就還能繼續唱下去。",
  },
  {
    id: "butter-farewell",
    number: "17",
    title: "阿方索的奶油骷髏送別",
    cue: "第三次團務・牧場晨間鼓點",
    coverImage: `${basePath}assets/chapter-17-butter-skull-farewell_812170f7.webp`,
    coverAlt: "阿方索在牧場門口拋出奶油骷髏，布拉姆、漢克與文森特站在牛車旁",
    paragraphs: [
      "我們在奶油骷髏牧場睡了一晚。漢克睡得很好；他白天面對過獸人，大概已經累到就算有巨龍在旁邊打鼾也不會醒。至於我，我認為牧場的夜晚需要一點音樂，所以在外面唱歌，也吹了風笛。牛在附近活動，風笛在夜裡迴盪，整體來說很有牧場氣氛。",
      "阿方索似乎不這麼想。天一亮，他就從屋子裡衝出來，叫我們兩個矮人離開他的牧場，接著拿奶油骷髏丟我們。我的臉上留下奶油骷髏形狀的痕跡，漢克臉上也有，還有幾個被撞得凹下去。",
      "我想，這大概就是阿方索的送行方式。普通人不會這樣送行，但他畢竟是退休警長，做事有自己的風格。我們重新整理牛車，準備把物資送往伐木營地；我也決定，至少在下一個牧場之前，盡量不要在別人睡覺時吹風笛。",
    ],
  },
  {
    id: "long-road",
    number: "18",
    title: "把地圖轉過來的長路",
    cue: "第三次團務・文森特領著慢板",
    coverImage: `${basePath}assets/chapter-18-long-road-vincent_6539792b.webp`,
    coverAlt: "文森特拉著滿載補給的牛車，布拉姆拿著地圖，漢克指向繞過森林的長路",
    paragraphs: [
      "我們叫醒文森特，準備重新上路。漢克重新看了一次地圖，發現方向看反了。這不是迷路；這是我們沿原路返回，改往長路的方向前進，決定繞過整個森林。聽起來比較像計畫，就算一開始確實是走錯了方向。",
      "文森特拉著車沿特里博爾小徑前進，前段旅程相當順利。車上還有補給、背包與兩個意見很多的矮人；我拿著地圖，漢克負責指出哪一條路比較不像我們剛剛走錯的那條。",
      "接近晚上時，我們找地方紮營，輪流休息與守夜。森林邊緣的風比牧場冷，但營火仍然燒得很好。那時我們還不知道，接下來幾天文森特會給我們帶來的不只是一段路。",
    ],
  },
  {
    id: "vincent-milk",
    number: "19",
    title: "文森特借給我們的牛奶",
    cue: "第三次團務・牛鈴與營火",
    coverImage: `${basePath}assets/chapter-19-vincent-milk-camp_5e298152.webp`,
    coverAlt: "漢克在營火旁溫柔地替文森特擠奶，布拉姆抱著風笛坐在牛車旁",
    paragraphs: [
      "漢克發現水袋已經喝完了。這是很實際的問題：牛車上的水有限，食物也不是無限的，而我們身邊剛好有一頭母牛。於是漢克決定向文森特借一點牛奶。",
      "第一次嘗試不太成功。文森特的乳房脹得厲害，擠奶時感到疼痛；牠先用身體側撞，接著用短角撞過來，把漢克撞倒，也沒有給我們牛奶。漢克沒有惱火，先讓牠吃比較嫩的青草，慢慢安撫牠。",
      "文森特差點又要發脾氣時，漢克放輕了手，把會讓牠疼痛的動作改成揉搓。這一次成功了。文森特提供了足夠的牛奶，讓我們在補給不足的路上能多撐一段時間。夜裡，我抱著風笛睡著，漢克守著營火和牛車；至少在那一刻，一切看起來都很平靜。",
    ],
  },
  {
    id: "owlbear",
    number: "20",
    title: "梟熊與漢克斷頭台",
    cue: "第三次團務・夜襲的不協和音",
    coverImage: `${basePath}assets/chapter-20-owlbear-guillotine_9e103371.webp`,
    coverAlt: "月光下的營地，漢克揮舞巨斧面對梟熊，布拉姆與文森特在牛車旁",
    paragraphs: [
      "深夜時，漢克獨自在營火與牛車附近守夜。我睡在牛車上，風笛抱在懷裡，沒有注意到森林裡有東西靠近。那是一隻梟熊；牠從漢克背後撲出來，把他打翻在地，還想用鳥喙攻擊。",
      "我從睡夢中醒來，看見哥哥被一隻長羽毛的熊壓在地上。我拍了拍他的肩膀，說：『哥哥，先站起來。你可是漢克・銅弦，別讓一隻長羽毛的熊把你按在地上。』吟遊詩人不一定要在每個時候唱歌；有時候，只要提醒一個矮人他是誰，就足夠讓他再次站起來。",
      "漢克重新握緊巨斧，擋下鳥喙、避過撲擊，也用斧刃逼得梟熊在泥地裡失去方向。牠想逃回森林時，漢克自己跳了起來，高喊『漢克斷頭台！』那一擊讓梟熊倒下，再也沒有站起來。",
      "漢克把梟熊頭顱掛到牛車上，說要當作戰利品。我們也試著留下羽毛與毛皮，但牠的身體已經沒有多少能用的材料。營火重新收好後，我們才終於得到一點休息。",
    ],
  },
  {
    id: "bats",
    number: "21",
    title: "頭盔上的蝙蝠與走遠的晚餐",
    cue: "第三次團務・夜行的細碎節拍",
    coverImage: `${basePath}assets/chapter-21-vampire-bats-corrected_b00f51bf.webp`,
    coverAlt: "森林營火旁的漢克揮著手斧對付吸血蝙蝠，一隻蝙蝠停在頭盔上，布拉姆與文森特站在牛車旁",
    paragraphs: [
      "隔天，我們繼續沿森林邊緣前進。文森特看起來有些恍惚，像還沒有從前一晚的驚嚇中恢復。漢克覺得梟熊頭顱可能影響了牠；他原本想把頭顱帶回去做紀念，最後還是在紮營時把它丟到遠一點的地方。",
      "到了夜裡，吸血蝙蝠來了。牠們先被梟熊頭顱吸引，發現沒有多少血可喝後便轉向漢克。幾隻蝙蝠撲到他的肩膀和頭盔附近，試著找地方下嘴；漢克拿出手斧，把黏在身上的蝙蝠一隻一隻砍下來。",
      "最後一隻蝙蝠站在他頭盔的裝飾上，像一隻很不合適的寵物，還不斷用嘴啃著頭盔。漢克叫牠不要動，然後用手斧從中間劈過去。蝙蝠沒有成為晚餐，因為牠們幾乎沒有肉；這點很可惜，因為我們的食物正在變少。",
      "往伐木營地的路上，我們看見一頭野豬在遠處盯著我們，最後跳進森林。漢克認為牠本來可以當晚餐；我則想到碎肉和餃子，雖然我沒有真的吃過餃子，但我知道裡面一定是肉餡。這是一種很合理的食物推理。",
    ],
  },
  {
    id: "lightning-boar",
    number: "22",
    title: "閃電野豬與石頭墓碑",
    cue: "第三次團務・森林裡的紅光",
    coverImage: `${basePath}assets/chapter-22-lightning-boar-memorial-corrected_b7fe11a6.webp`,
    coverAlt: "布拉姆與漢克在燒焦的森林空地裡為半獸人堆起石墓，墓上掛著野豬獠牙飾品",
    paragraphs: [
      "進入沿絕冬河延伸的森林後，我們在空地遇到一頭野豬。牠站在樹下看著我們，沒有立刻逃跑。食物不夠，漢克認為牠可能是晚餐；但他先仔細看了看牠身上有沒有不尋常的紋路，因為若那是一名變成野豬的人，我們可不想把會說話的人當成晚餐。",
      "我們沒有看出答案，只能小心接近。野豬用獠牙推開漢克，我施放妖火，讓牠全身亮起紅色光芒。接著牠的獠牙開始聚集閃電；那不是普通的野豬。雷光穿過空地，點燃樹木與枯枝，森林一度像被人敲響了一面燃燒的銅鑼。",
      "漢克沒有退。他避開雷光、追上想逃跑的野豬，最後用斧面把牠拍倒。野豬的身體開始改變，四肢拉長，露出一名帶著獸人外貌與人類特徵的生物；他穿著獸皮，戴著野豬獠牙做成的飾品。看見那副外貌，再想起他能變成野豬，我只知道他是一名半獸人。",
      "漢克想救他，但他的傷勢已經無法挽回。那名半獸人的名字、來歷，以及為什麼會在森林裡化作野豬，我們都沒有答案。森林的土底下全是樹根，挖不出夠深的墓；於是漢克找來石頭，堆起一座簡單的石墓，把野豬獠牙飾品掛在墓碑上。這不像真正的墓，但至少比把他留在路邊好。",
    ],
  },
  {
    id: "ankheg",
    number: "23",
    title: "空帳篷與地下的巨螯",
    cue: "第三次團務・河畔的重低音",
    coverImage: `${basePath}assets/chapter-23-ankheg-lumber-camp_ad30a55e.webp`,
    coverAlt: "伐木營地裡的安克赫格從地下鑽出，漢克舉起巨錘，布拉姆在辦公室外抱著風笛",
    paragraphs: [
      "我們沿著絕冬河走了一段時間，終於看見伐木營地。那裡有帳篷、靠近碼頭的小木屋、原木堆放區和幾間拆掉的舊木屋；但營地只剩煙囪與地基，沒有工人，也沒有伐木聲。空酒桶和空蕩蕩的車留在原處，像是整座營地被人把靈魂拿走了。",
      "我留在屋外，漢克走到營地辦公室敲門。沒有人回應；他打開門，只看見鋸子、安全帶、爬樹用的釘鉤和其他伐木工具。接著他忽然停下，摸著地面，告訴我腳下有劇烈震動，像有什麼東西正要從地下破土而出。",
      "地面裂開，一隻安克赫格從地下鑽出。牠有巨大的雙螯與可怕的口器，破土時連辦公室一側的地面和木屋結構都一起塌掉。漢克早有準備；牠的巨螯夾來時，他用巨錘重重砸開，聲音像鐵匠鋪裡的打鐵。",
      "漢克把怪物砸回洞口，擋住牠的獠牙，又用錘柄刺向牠的口器。粉綠色的液體從牠身上流出，腳和挖掘足在空中亂動，像一隻翻不過身的巨大蟲子。最後我在屋外聽見漢克高喊『漢克斷頭台！』巨錘落下後，安克赫格再也沒有起來；腐蝕液把木地板燒得焦黑，伐木營地安靜了一點。",
    ],
  },
  {
    id: "thebo",
    number: "24",
    title: "蒂博說實話，牛車踏上返程",
    cue: "第三次團務・補給與返程的尾聲",
    coverImage: `${basePath}assets/chapter-24-thebo-supplies-return_4cb1341c.webp`,
    coverAlt: "漢克把蒂博・韋斯特扶上裝滿補給的牛車，布拉姆與文森特在河畔伐木營地準備返程",
    paragraphs: [
      "安克赫格倒下後，漢克踹開營地辦公室的門。門板和一部分桌子一起飛出去，躲在門後的人連著桌子滑到房間另一側。這種開門方式很有效，但我不建議拿來對付普通的門，因為普通門通常沒有安克赫格可以抵銷費用。",
      "辦公室裡躲著一名肥胖的人類男子。他原本用桌子堵住門，門開後縮到角落，先喊著要送貨，接著請求我們把他帶走。他說伐木工人一直受到安克赫格襲擊；很多人被拖進土裡，有些人沿著河流逃跑，但不知道去了哪裡。",
      "我聽他的聲音，覺得和哈賓・韋斯特有點像。問了幾句後，我們確認他是蒂博・韋斯特，哈賓同父異母的兄弟，也是這座伐木營地的管理者。蒂博起初想把剩下的貨物帶回凡達林，說營地已經沒有人需要這些食物；這就不行了。",
      "我把風笛放到一旁，走上前告訴他：不要欺騙矮人。蒂博立刻改口，答應只要把他安全帶回去，剩下的貨物全都交給我們。漢克把他扛上牛車；蒂博一路咕噥，卻沒有再反對。",
      "現在，文森特拉著蒂博與補給，沿河往凡達林方向前進。伐木營地的其他工人下落、地下是否還有別的安克赫格，以及那名半獸人的故事仍沒有答案。但我們救出了營地管理者，也把能帶走的物資帶上了車。只要牛鈴還在響，我們就會繼續朝火光走。",
    ],
    refrain: "新副歌：奶油骷髏飛過來，阿方索叫我們滾；文森特的牛奶救了矮人，梟熊的腦袋掛上車輪。閃電野豬變成半獸人，石頭墓碑留在森林；漢克一錘打穿地下蟲，我幾句話換來滿車補給。若凡達林的酒還沒有喝完，我們就還有力氣繼續向前。",
  },
]; 

const fieldNotes = [
  { icon: ShieldAlert, label: "新進展", value: "抵達伐木營地、救出管理者蒂博・韋斯特，帶著他與剩餘補給踏上返程。" },
  { icon: Coins, label: "路上的收穫", value: "文森特的牛奶撐過缺水路段；兄弟帶走伐木營地可用的補給。" },
  { icon: MessageCircle, label: "留在森林的事", value: "漢克替一名來歷未明的半獸人堆起石墓，野豬獠牙掛在碑上。" },
  { icon: Compass, label: "未解線索", value: "伐木工人下落、地下是否仍有安克赫格，以及岩石地精洞穴與山腳金礦的委託。" },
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
          <p className="deck">布拉姆・銅弦從凡達林走入特里博爾小徑與絕冬森林後寫下的樂譜式日記。這不是戰報，而是一首仍在前進的歌。</p>
          <p className="meta">凡達林・特里博爾小徑・絕冬森林 <b>・</b> 銅弦兄弟 <b>・</b> 伐木營地返程途中</p>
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
          <header className="paper-header"><span>布拉姆・銅弦</span><span>♩ = 以勇氣前行</span><span>凡達林與絕冬森林・續頁</span></header>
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
            <p className="level-note"><span>長休後</span><strong>銅弦兄弟收好行囊，準備迎接下一段遠行</strong></p>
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
