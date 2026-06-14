export type Mode = "lit" | "young";

export interface Quote {
  range: [number, number];
  text: string;
  author: string;
  isSushi?: boolean;
}

export interface ResultData {
  totalDays: number;
  pastWeekends: number;
  futureWeekends: number;
  percent: number;
  age: number;
}

const DAY_MS = 86_400_000;
const YEAR_MS = 31_557_600_000;
const LIFE_DAYS = 80 * 365.25;

export const PROJECT_DOMAIN = "weekends.starfluxes.com";
export const DISPLAY_DOMAIN = "weekends starfluxes";
export const PROJECT_URL = `https://${PROJECT_DOMAIN}`;
export const MIN_YEAR = 1929;

export const QUOTES_LIT: Quote[] = [
  // ── 文学经典系（青年 0-20%）──
  { range: [0, 20], text: "你尚未开始疲倦 这是最好的时候 也是最难珍惜的时候", author: "原创" },
  { range: [0, 20], text: "少年不识愁滋味 爱上层楼", author: "辛弃疾 丑奴儿" },
  { range: [0, 20], text: "我还年轻 我渴望上路", author: "凯鲁亚克 在路上" },
  { range: [0, 20], text: "一点浩然气 千里快哉风", author: "苏轼 水调歌头", isSushi: true },
  { range: [0, 20], text: "黑云翻墨未遮山 白雨跳珠乱入船", author: "苏轼 望湖楼醉书", isSushi: true },

  // ── 文学经典系（青年-中年 20-35%）──
  { range: [20, 35], text: "此心安处是吾乡", author: "苏轼 定风波", isSushi: true },
  { range: [20, 35], text: "人生到处知何似 应似飞鸿踏雪泥", author: "苏轼 和子由渑池怀旧", isSushi: true },
  { range: [20, 35], text: "那一天我二十一岁 在我一生的黄金时代", author: "王小波 黄金时代" },
  { range: [20, 35], text: "且将新火试新茶 诗酒趁年华", author: "苏轼 望江南", isSushi: true },
  { range: [20, 35], text: "竹杖芒鞋轻胜马 谁怕 一蓑烟雨任平生", author: "苏轼 定风波", isSushi: true },
  { range: [20, 35], text: "行到水穷处 坐看云起时", author: "王维 终南别业" },
  { range: [20, 35], text: "人生得意须尽欢 莫使金樽空对月", author: "李白 将进酒" },

  // ── 文学经典系（中年 35-50%）──
  { range: [35, 50], text: "一蓑烟雨任平生", author: "苏轼 定风波", isSushi: true },
  { range: [35, 50], text: "谁道人生无再少 门前流水尚能西", author: "苏轼 浣溪沙", isSushi: true },
  { range: [35, 50], text: "你把周末过成什么样 日子就慢慢长成什么样", author: "原创" },
  { range: [35, 50], text: "回首向来萧瑟处 归去 也无风雨也无晴", author: "苏轼 定风波", isSushi: true },
  { range: [35, 50], text: "日啖荔枝三百颗 不辞长作岭南人", author: "苏轼 惠州一绝", isSushi: true },
  { range: [35, 50], text: "采菊东篱下 悠然见南山", author: "陶渊明 饮酒" },
  { range: [35, 50], text: "细推物理须行乐 何用浮荣绊此身", author: "杜甫 曲江二首" },
  { range: [35, 50], text: "城中桃李愁风雨 春在溪头荠菜花", author: "辛弃疾 鹧鸪天" },

  // ── 文学经典系（中年后 50-65%）──
  { range: [50, 65], text: "也无风雨也无晴", author: "苏轼 定风波", isSushi: true },
  { range: [50, 65], text: "时间不回答问题 它只把答案慢慢放到你手里", author: "原创" },
  { range: [50, 65], text: "问汝平生功业 黄州惠州儋州", author: "苏轼 自题金山画像", isSushi: true },
  { range: [50, 65], text: "人间有味是清欢", author: "苏轼 浣溪沙", isSushi: true },
  { range: [50, 65], text: "醉后不知天在水 满船清梦压星河", author: "唐温如 题龙阳县青草湖" },

  // ── 文学经典系（晚年 65-80%）──
  { range: [65, 80], text: "老夫聊发少年狂", author: "苏轼 江城子 密州出猎", isSushi: true },
  { range: [65, 80], text: "及时当勉励 岁月不待人", author: "陶渊明 杂诗" },
  { range: [65, 80], text: "睡起有情和画卷 燕归无语傍人斜", author: "刘辰翁 浣溪沙" },

  // ── 文学经典系（80%+）──
  { range: [80, 120], text: "你已经活过了很多人 每一个周末都算数", author: "原创" },

  // ── 人间清醒系（温和版，适配 lit 调性）──
  { range: [20, 40], text: "不用等有空 现在的周末就是有空", author: "人间清醒" },
  { range: [20, 40], text: "工作是别人的 周末是自己的 别搞混了", author: "人间清醒" },
  { range: [35, 55], text: "别再把周末过成工作日的延长线了", author: "人间清醒" },
  { range: [35, 55], text: "人生没有进度条 周末的松弛没有KPI", author: "人间清醒" },
  { range: [40, 60], text: "你赚的钱够多了 剩下的周末赚点快乐吧", author: "人间清醒" },
  { range: [40, 60], text: "你已用掉{pw}个周末 剩下的别再浪费了", author: "人间清醒" },
  { range: [50, 70], text: "别再用周末补工作的窟窿了 不值得", author: "人间清醒" },
  { range: [50, 70], text: "你还有{w}个周末 够把没看的海都看完了", author: "人间清醒" },
  { range: [50, 70], text: "已活{d}天 周末是你唯一的人生自留地", author: "人间清醒" },

  // ── 温柔治愈系 ──
  { range: [0, 25], text: "别着急 周末的美好才刚刚开始", author: "温柔治愈" },
  { range: [0, 25], text: "你还有很多个周末 用来晒太阳 吃好吃的", author: "温柔治愈" },
  { range: [20, 40], text: "剩下的周末 都要用来过喜欢的生活", author: "温柔治愈" },
  { range: [20, 40], text: "今天的风很好 适合把周末过成一首诗", author: "温柔治愈" },
  { range: [20, 40], text: "{w}个周末 足够你慢慢爱上这个世界了", author: "温柔治愈" },
  { range: [35, 55], text: "已用的周末藏着努力 剩下的要藏着快乐", author: "温柔治愈" },
  { range: [35, 55], text: "不用和别人比进度 你的周末只需要取悦自己", author: "温柔治愈" },
  { range: [40, 65], text: "人生进度条不是用来追赶的 周末才是", author: "温柔治愈" },
  { range: [40, 65], text: "人生进度{%} 周末的快乐才是主线任务", author: "温柔治愈" },
  { range: [50, 70], text: "剩下的周末 不用跑太快 慢慢走就好", author: "温柔治愈" },
  { range: [55, 80], text: "周末是成年人的糖 剩下的请慢慢吃", author: "温柔治愈" },
];

export const QUOTES_YOUNG: Quote[] = [
  // ── 搞怪摆烂系（青年 0-20%）──
  { range: [0, 20], text: "你才刚开机 进度条还在缓冲中 别急", author: "不知道哪个老六说的" },
  { range: [0, 20], text: "人生刚开始存档 别急着给自己打差评", author: "原创整活" },
  { range: [0, 20], text: "这辈子才刚开局 还有大把周末等你赛博发疯", author: "原创整活" },
  { range: [0, 20], text: "警告 周末余额充足 别全用来加班", author: "搞怪摆烂" },
  { range: [0, 20], text: "周末KPI 躺平 不卷 不回消息", author: "搞怪摆烂" },

  // ── 搞怪摆烂系（20-30%）──
  { range: [20, 30], text: "二十多岁 理应上头 也理应重启", author: "某个周末的你" },
  { range: [20, 30], text: "你在发什么愁 这辈子还有一千多个周末没玩呢", author: "来自平行宇宙的自己" },
  { range: [20, 30], text: "别把周末全喂给手机 偶尔也喂给自己", author: "原创" },
  { range: [20, 30], text: "周末余额比存款余额多 先快乐再说", author: "搞怪摆烂" },
  { range: [20, 30], text: "人生主线 搞钱 周末主线 摆烂", author: "搞怪摆烂" },
  { range: [20, 30], text: "周末不是用来补觉的 是用来摆烂的 懂？", author: "搞怪摆烂" },
  { range: [20, 30], text: "周末余额{w} 主打一个睡到自然醒", author: "搞怪摆烂" },

  // ── 搞怪摆烂系（30-40%）──
  { range: [30, 40], text: "三十岁后的周末 睡到自然醒就已经赢了", author: "社会人感悟" },
  { range: [30, 40], text: "你不是没时间 你只是把周末切成了太多碎片", author: "某个清醒的瞬间" },
  { range: [30, 40], text: "周末余额 主打一个睡到自然醒", author: "搞怪摆烂" },
  { range: [30, 40], text: "已用{pw}个周末打工 剩下的用来当咸鱼", author: "搞怪摆烂" },
  { range: [30, 40], text: "人生进度{%} 周末摆烂进度条现在加载", author: "搞怪摆烂" },

  // ── 搞怪摆烂系（40-55%）──
  { range: [40, 55], text: "中年人的周末 本来想躺平 结果没做到", author: "无处不在的你" },
  { range: [40, 55], text: "人到中年 开始珍惜每一个不用解释的下午", author: "普通打工人" },
  { range: [40, 55], text: "够我吃遍所有好吃的", author: "搞怪摆烂" },
  { range: [40, 55], text: "剩余周末数 快乐值 MAX", author: "搞怪摆烂" },
  { range: [40, 55], text: "{w}个周末 够我吃遍所有好吃的", author: "搞怪摆烂" },

  // ── 搞怪摆烂系（55-80%）──
  { range: [55, 80], text: "这辈子消耗最大的资源不是钱 是周末", author: "回头一看" },

  // ── 搞怪摆烂系（80%+）──
  { range: [80, 120], text: "你已经把大多数周末都过完了 但你还在 挺好的", author: "原创" },

  // ── 人间清醒系（直白版，适配 young 调性）──
  { range: [20, 40], text: "别再把周末 过成工作日的延长线了", author: "人间清醒" },
  { range: [20, 40], text: "工作是别人的 周末是自己的 别搞混了", author: "人间清醒" },
  { range: [30, 50], text: "不用等有空 现在的周末就是有空", author: "人间清醒" },
  { range: [30, 50], text: "人生没有进度条 周末的松弛没有KPI", author: "人间清醒" },
  { range: [40, 60], text: "你赚的钱够多了 剩下的周末赚点快乐吧", author: "人间清醒" },
  { range: [40, 60], text: "别再用周末补工作的窟窿了 不值得", author: "人间清醒" },

  // ── 短句分享系（适配复制文案发朋友圈）──
  { range: [0, 30], text: "周末快乐加载中", author: "短句" },
  { range: [0, 30], text: "诗酒趁年华", author: "短句" },
  { range: [20, 50], text: "周末请别浪费", author: "短句" },
  { range: [20, 50], text: "周末是自留地", author: "短句" },
  { range: [20, 50], text: "周末余额{w}", author: "短句" },
  { range: [30, 60], text: "周末请慢下来", author: "短句" },
  { range: [30, 60], text: "周末是成年人的糖", author: "短句" },
  { range: [40, 70], text: "人生进度 周末彩蛋", author: "短句" },
  { range: [40, 70], text: "人生进度{%} 周末彩蛋", author: "短句" },
  { range: [50, 80], text: "剩下的周末 好好过", author: "短句" },
  { range: [50, 80], text: "周末余额充足", author: "短句" },
];

export function pickQuote(mode: Mode, percent: number): Quote {
  const source = mode === "young" ? QUOTES_YOUNG : QUOTES_LIT;
  const pool = source.filter((quote) => percent >= quote.range[0] && percent < quote.range[1]);
  const fallback = source.slice(-1);
  const candidates = pool.length ? pool : fallback;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString("zh-CN");
}

/**
 * Render quote text with dynamic values.
 * Placeholders: {w} = futureWeekends, {pw} = pastWeekends, {d} = totalDays, {%} = percent
 */
export function renderQuoteText(text: string, result: ResultData): string {
  return text
    .replace(/\{w\}/g, formatNumber(result.futureWeekends))
    .replace(/\{pw\}/g, formatNumber(result.pastWeekends))
    .replace(/\{d\}/g, formatNumber(result.totalDays))
    .replace(/\{%\}/g, `${result.percent}%`);
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function createBirthDate(year: number, month: number, day: number): Date | null {
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

export function calculateResult(year: number, month: number, day: number): ResultData | null {
  const birth = createBirthDate(year, month, day);
  if (!birth) return null;

  const now = new Date();
  if (birth > now) return null;

  const totalDays = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / DAY_MS));
  const remainingDays = Math.max(0, Math.floor(LIFE_DAYS - totalDays));
  const pastWeekends = Math.floor(totalDays / 7);
  const futureWeekends = Math.floor(remainingDays / 7);
  const percent = Math.min(100, Math.round((totalDays / LIFE_DAYS) * 1000) / 10);
  const age = (now.getTime() - birth.getTime()) / YEAR_MS;

  return { totalDays, pastWeekends, futureWeekends, percent, age };
}

export function isWeekendToday(): boolean {
  const day = new Date().getDay();
  return day === 0 || day === 6;
}

export function getDefaultMode(age: number): Mode {
  return age < 30 ? "young" : "lit";
}

export function buildShareText(result: ResultData, quote: Quote): string {
  return `我还剩 ${formatNumber(result.futureWeekends)} 个周末\n\n${renderQuoteText(quote.text, result)}\n${quote.author}\n\n测测你的 ${PROJECT_DOMAIN}`;
}
