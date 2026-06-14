import { DISPLAY_DOMAIN, type Mode, type Quote, type ResultData, formatNumber } from "./weekends-data";

interface PosterPayload {
  mode: Mode;
  result: ResultData;
  quote: Quote;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
) {
  const chars = Array.from(text);
  const lines: string[] = [];
  let line = "";

  for (const char of chars) {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = char;
      if (lines.length === maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  lines.slice(0, maxLines).forEach((content, index) => {
    ctx.fillText(content, x, y + index * lineHeight);
  });
}

export function createPosterBlob({ mode, result, quote }: PosterPayload): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.reject(new Error("Canvas is not supported"));

  const young = mode === "young";
  const bg = ["#fff9ea", "#f7ead8"];
  const accent = "#c7a18a";
  const dark = "#2b2118";
  const mid = "#8b7358";
  const number = "#9a8061";
  const soft = "rgba(199,161,138,0.2)";

  const gradient = ctx.createLinearGradient(0, 0, 1080, 1440);
  gradient.addColorStop(0, bg[0]);
  gradient.addColorStop(1, bg[1]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1080, 1440);

  ctx.fillStyle = soft;
  ctx.beginPath();
  ctx.arc(900, 160, 230, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(140, 1180, 300, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  roundRect(ctx, 96, 120, 888, 1120, 56);
  ctx.fill();
  ctx.strokeStyle = "rgba(126,93,56,0.16)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = accent;
  ctx.font = "500 34px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText("WEEKENDS STARFLUXES", 152, 220);

  ctx.fillStyle = mid;
  ctx.font = "400 42px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText("你还剩", 152, 380);

  ctx.fillStyle = number;
  ctx.font = "700 190px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText(formatNumber(result.futureWeekends), 152, 585);

  ctx.fillStyle = mid;
  ctx.font = "400 50px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText("个周末", 160, 665);

  ctx.fillStyle = "rgba(154,128,97,0.22)";
  roundRect(ctx, 152, 730, 776, 4, 2);
  ctx.fill();

  ctx.fillStyle = dark;
  ctx.font = young
    ? "500 46px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif"
    : "500 46px 'Songti SC', 'STSong', serif";
  drawWrappedText(ctx, quote.text, 152, 830, 776, 72, 4);

  ctx.fillStyle = mid;
  ctx.font = "400 32px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText(quote.author, 152, 1125);

  ctx.fillStyle = "rgba(43,33,24,0.58)";
  ctx.font = "400 28px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText(`已活 ${formatNumber(result.totalDays)} 天 人生进度 ${result.percent}%`, 152, 1210);
  ctx.fillText(DISPLAY_DOMAIN.toUpperCase(), 152, 1280);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to create poster"));
    }, "image/png", 0.95);
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
