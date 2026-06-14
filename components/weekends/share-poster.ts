import { DISPLAY_DOMAIN, type Mode, type Quote, type ResultData, formatNumber, renderQuoteText } from "./weekends-data";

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

function drawCyberPoster(ctx: CanvasRenderingContext2D, result: ResultData, quote: Quote) {
  // Background
  const bgGradient = ctx.createLinearGradient(0, 0, 1080, 1440);
  bgGradient.addColorStop(0, "#0e0e14");
  bgGradient.addColorStop(1, "#131319");
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, 1080, 1440);

  // Radial glow accents
  const glow1 = ctx.createRadialGradient(540, 0, 0, 540, 0, 540);
  glow1.addColorStop(0, "rgba(0, 240, 255, 0.08)");
  glow1.addColorStop(1, "transparent");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, 1080, 720);

  const glow2 = ctx.createRadialGradient(1080, 1440, 0, 1080, 1440, 540);
  glow2.addColorStop(0, "rgba(189, 0, 255, 0.06)");
  glow2.addColorStop(1, "transparent");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 720, 1080, 720);

  // Grid pattern
  ctx.strokeStyle = "rgba(0, 240, 255, 0.04)";
  ctx.lineWidth = 1;
  for (let x = 0; x < 1080; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1440);
    ctx.stroke();
  }
  for (let y = 0; y < 1440; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1080, y);
    ctx.stroke();
  }

  // Card background
  ctx.fillStyle = "rgba(19, 19, 25, 0.9)";
  roundRect(ctx, 72, 100, 936, 1160, 12);
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Corner decorations
  const cornerLen = 24;
  const corners = [
    { x: 72, y: 100, dx: 1, dy: 1 },
    { x: 1008, y: 100, dx: -1, dy: 1 },
    { x: 72, y: 1260, dx: 1, dy: -1 },
    { x: 1008, y: 1260, dx: -1, dy: -1 },
  ];
  ctx.strokeStyle = "#00f0ff";
  ctx.lineWidth = 2;
  for (const c of corners) {
    ctx.beginPath();
    ctx.moveTo(c.x, c.y + c.dy * cornerLen);
    ctx.lineTo(c.x, c.y);
    ctx.lineTo(c.x + c.dx * cornerLen, c.y);
    ctx.stroke();
  }

  // Header
  ctx.fillStyle = "#00f0ff";
  ctx.font = "700 28px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillText("WEEKENDS STARFLUXES", 128, 190);

  // Badge
  ctx.fillStyle = "rgba(0, 240, 255, 0.08)";
  roundRect(ctx, 128, 220, 200, 32, 4);
  ctx.fill();
  ctx.strokeStyle = "rgba(0, 240, 255, 0.3)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#00f0ff";
  ctx.font = "700 18px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillText("ABSTRACT YOUTH", 140, 244);

  // "你还剩"
  ctx.fillStyle = "rgba(0, 240, 255, 0.6)";
  ctx.font = "400 36px 'Hanken Grotesk', -apple-system, sans-serif";
  ctx.fillText("TEMPORAL REMAINING:", 128, 360);

  // Big number
  ctx.fillStyle = "#00f0ff";
  ctx.font = "700 180px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillText(formatNumber(result.futureWeekends), 128, 560);

  // "个周末"
  ctx.fillStyle = "#a6a6b5";
  ctx.font = "400 44px 'Hanken Grotesk', -apple-system, sans-serif";
  ctx.fillText("WEEKENDS", 128, 630);

  // Divider - neon gradient
  const divGradient = ctx.createLinearGradient(128, 0, 952, 0);
  divGradient.addColorStop(0, "rgba(0, 240, 255, 0.5)");
  divGradient.addColorStop(0.5, "transparent");
  divGradient.addColorStop(1, "rgba(189, 0, 255, 0.5)");
  ctx.fillStyle = divGradient;
  ctx.fillRect(128, 700, 824, 2);

  // Quote
  ctx.fillStyle = "#e0e0e6";
  ctx.font = "500 42px 'Bricolage Grotesque', -apple-system, sans-serif";
  drawWrappedText(ctx, renderQuoteText(quote.text, result), 128, 800, 824, 68, 4);

  // Author
  ctx.fillStyle = "rgba(0, 240, 255, 0.5)";
  ctx.font = "400 28px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillText(quote.author, 128, 1100);

  // Footer stats
  ctx.fillStyle = "rgba(0, 240, 255, 0.3)";
  ctx.font = "400 24px 'Space Grotesk', -apple-system, sans-serif";
  ctx.fillText(`ALIVE ${formatNumber(result.totalDays)} DAYS // PROC ${result.percent}%`, 128, 1200);
  ctx.fillText(DISPLAY_DOMAIN.toUpperCase(), 128, 1260);

  // Neon glow effect on big number (simulated)
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = "rgba(0, 240, 255, 0.06)";
  ctx.filter = "blur(20px)";
  ctx.fillRect(100, 400, 600, 200);
  ctx.restore();
}

function drawLitPoster(ctx: CanvasRenderingContext2D, result: ResultData, quote: Quote) {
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
  ctx.font = "500 46px 'Songti SC', 'STSong', serif";
  drawWrappedText(ctx, renderQuoteText(quote.text, result), 152, 830, 776, 72, 4);

  ctx.fillStyle = mid;
  ctx.font = "400 32px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText(quote.author, 152, 1125);

  ctx.fillStyle = "rgba(43,33,24,0.58)";
  ctx.font = "400 28px -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif";
  ctx.fillText(`已活 ${formatNumber(result.totalDays)} 天 人生进度 ${result.percent}%`, 152, 1210);
  ctx.fillText(DISPLAY_DOMAIN.toUpperCase(), 152, 1280);
}

export function createPosterBlob({ mode, result, quote }: PosterPayload): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const ctx = canvas.getContext("2d");
  if (!ctx) return Promise.reject(new Error("Canvas is not supported"));

  if (mode === "young") {
    drawCyberPoster(ctx, result, quote);
  } else {
    drawLitPoster(ctx, result, quote);
  }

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
