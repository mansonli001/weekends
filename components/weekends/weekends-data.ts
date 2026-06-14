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
  { range: [0, 20], text: "你尚未开始疲倦 这是最好的时候 也是最难珍惜的时候", author: "原创" },
  { range: [0, 20], text: "少年不识愁滋味 爱上层楼", author: "辛弃疾 丑奴儿" },
  { range: [0, 20], text: "我还年轻 我渴望上路", author: "凯鲁亚克 在路上" },
  { range: [20, 35], text: "此心安处是吾乡", author: "苏轼 定风波", isSushi: true },
  { range: [20, 35], text: "人生到处知何似 应似飞鸿踏雪泥", author: "苏轼 和子由渑池怀旧", isSushi: true },
  { range: [20, 35], text: "那一天我二十一岁 在我一生的黄金时代", author: "王小波 黄金时代" },
  { range: [35, 50], text: "一蓑烟雨任平生", author: "苏轼 定风波", isSushi: true },
  { range: [35, 50], text: "谁道人生无再少 门前流水尚能西", author: "苏轼 浣溪沙", isSushi: true },
  { range: [35, 50], text: "你把周末过成什么样 日子就慢慢长成什么样", author: "原创" },
  { range: [50, 65], text: "也无风雨也无晴", author: "苏轼 定风波", isSushi: true },
  { range: [50, 65], text: "时间不回答问题 它只把答案慢慢放到你手里", author: "原创" },
  { range: [65, 80], text: "老夫聊发少年狂", author: "苏轼 江城子 密州出猎", isSushi: true },
  { range: [65, 80], text: "及时当勉励 岁月不待人", author: "陶渊明 杂诗" },
  { range: [80, 120], text: "你已经活过了很多人 每一个周末都算数", author: "原创" },
];

export const QUOTES_YOUNG: Quote[] = [
  { range: [0, 20], text: "你才刚开机 进度条还在缓冲中 别急", author: "不知道哪个老六说的" },
  { range: [0, 20], text: "人生刚开始存档 别急着给自己打差评", author: "原创整活" },
  { range: [0, 20], text: "这辈子才刚开局 还有大把周末等你赛博发疯", author: "原创整活" },
  { range: [20, 30], text: "二十多岁 理应上头 也理应重启", author: "某个周末的你" },
  { range: [20, 30], text: "你在发什么愁 这辈子还有一千多个周末没玩呢", author: "来自平行宇宙的自己" },
  { range: [20, 30], text: "别把周末全喂给手机 偶尔也喂给自己", author: "原创" },
  { range: [30, 40], text: "三十岁后的周末 睡到自然醒就已经赢了", author: "社会人感悟" },
  { range: [30, 40], text: "你不是没时间 你只是把周末切成了太多碎片", author: "某个清醒的瞬间" },
  { range: [40, 55], text: "中年人的周末 本来想躺平 结果没做到", author: "无处不在的你" },
  { range: [40, 55], text: "人到中年 开始珍惜每一个不用解释的下午", author: "普通打工人" },
  { range: [55, 80], text: "这辈子消耗最大的资源不是钱 是周末", author: "回头一看" },
  { range: [80, 120], text: "你已经把大多数周末都过完了 但你还在 挺好的", author: "原创" },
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
  return `我还剩 ${formatNumber(result.futureWeekends)} 个周末\n\n${quote.text}\n${quote.author}\n\n测测你的 ${PROJECT_DOMAIN}`;
}
