"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "@/app/page.module.css";
import { createPosterBlob, downloadBlob } from "./share-poster";
import {
  MIN_YEAR,
  DISPLAY_DOMAIN,
  PROJECT_URL,
  buildShareText,
  calculateResult,
  formatNumber,
  getDaysInMonth,
  getDefaultMode,
  isWeekendToday,
  pickQuote,
  renderQuoteText,
  type Mode,
  type Quote,
  type ResultData,
} from "./weekends-data";

type Screen = "input" | "loading" | "result";

const LOADING_STEPS = [
  "数你已经活过的日子",
  "捞回那些消失的周末",
  "把剩下的周末装进盒子",
];

export default function WeekendsClient() {
  const [screen, setScreen] = useState<Screen>("input");
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(1);
  const [mode, setMode] = useState<Mode>("lit");
  const [result, setResult] = useState<ResultData | null>(null);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loadingNum, setLoadingNum] = useState(0);
  const [loadingDesc, setLoadingDesc] = useState(LOADING_STEPS[0]);
  const [progressWidth, setProgressWidth] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [posterBusy, setPosterBusy] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const currentYear = new Date().getFullYear();
  const years = useMemo(
    () => Array.from({ length: currentYear - MIN_YEAR + 1 }, (_, index) => currentYear - index),
    [currentYear]
  );
  const months = useMemo(() => Array.from({ length: 12 }, (_, index) => index + 1), []);
  const maxDay = useMemo(() => getDaysInMonth(year, month), [year, month]);
  const days = useMemo(() => Array.from({ length: maxDay }, (_, index) => index + 1), [maxDay]);

  const isYoung = mode === "young";
  const accentColor = isYoung ? "#00f0ff" : "#c7a18a";
  const ringTrackColor = isYoung ? "rgba(0, 240, 255, 0.14)" : "rgba(127, 105, 54, 0.14)";
  const badgeLabel = isYoung ? "抽象年轻系" : "文学经典系";

  const clearAsyncWork = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const schedule = useCallback((callback: () => void, ms: number) => {
    const timer = setTimeout(callback, ms);
    timersRef.current.push(timer);
    return timer;
  }, []);

  const drawRing = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = 96;
    if (canvas.width !== size * dpr) {
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(48, 48, 40, 0, Math.PI * 2);
    ctx.strokeStyle = ringTrackColor;
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(48, 48, 40, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.stroke();
  }, [accentColor, ringTrackColor]);

  useEffect(() => {
    if (day > maxDay) setDay(maxDay);
  }, [day, maxDay]);

  useEffect(() => {
    if (screen !== "loading" || !result) return;

    clearAsyncWork();
    setLoadingNum(0);
    setLoadingDesc(LOADING_STEPS[0]);
    drawRing(0);

    let cancelled = false;
    const targets = [result.totalDays, result.pastWeekends, result.futureWeekends];

    const runStep = (stepIndex: number) => {
      if (cancelled) return;
      if (stepIndex >= targets.length) {
        setScreen("result");
        schedule(() => setProgressWidth(result.percent), 120);
        return;
      }

      setLoadingDesc(LOADING_STEPS[stepIndex]);
      const target = targets[stepIndex];
      const start = performance.now();
      const duration = 760 + stepIndex * 180;

      const tick = (timestamp: number) => {
        if (cancelled) return;
        const progress = Math.min(1, (timestamp - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setLoadingNum(Math.round(eased * target));
        drawRing(eased);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          schedule(() => runStep(stepIndex + 1), 260);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    runStep(0);

    return () => {
      cancelled = true;
      clearAsyncWork();
    };
  }, [clearAsyncWork, drawRing, result, schedule, screen]);

  const handleGo = () => {
    const data = calculateResult(year, month, day);
    if (!data) {
      setError("这个生日不太对 换个真实日期再算一次");
      return;
    }

    const selectedMode = getDefaultMode(data.age);
    setError("");
    setMessage("");
    setMode(selectedMode);
    setResult(data);
    setQuote(pickQuote(selectedMode, data.percent));
    setProgressWidth(0);
    setScreen("loading");
  };

  const handleSwitchMode = () => {
    if (!result) return;
    const nextMode: Mode = mode === "young" ? "lit" : "young";
    setMode(nextMode);
    setQuote(pickQuote(nextMode, result.percent));
    setMessage("已换一套语气");
  };

  const handleCopy = async () => {
    if (!result || !quote) return;
    try {
      await navigator.clipboard.writeText(buildShareText(result, quote));
      setMessage("文案已复制 去发朋友圈和小红书吧");
    } catch {
      setMessage("复制失败 可以长按选中文案手动复制");
    }
  };

  const handlePoster = async () => {
    if (!result || !quote || posterBusy) return;
    setPosterBusy(true);
    setMessage("正在生成分享图");

    try {
      const blob = await createPosterBlob({ mode, result, quote });
      const file = new File([blob], "weekends-poster.png", { type: "image/png" });

      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ title: "你还剩多少个周末", text: "测测你的周末余额", files: [file] });
        setMessage("分享图已唤起系统分享");
      } else {
        downloadBlob(blob, "weekends-poster.png");
        setMessage("分享图已下载");
      }
    } catch {
      setMessage("生成失败了 刷新后再试一次");
    } finally {
      setPosterBusy(false);
    }
  };

  const reset = () => {
    clearAsyncWork();
    setScreen("input");
    setProgressWidth(0);
    setMessage("");
    setError("");
  };

  return (
    <main className={styles.main} data-mode={mode}>
      {/* Cyber decorations - only visible in young mode */}
      {isYoung && <div className={styles.cyberGrid} aria-hidden="true" />}
      {isYoung && <div className="scanline-overlay" aria-hidden="true" />}
      {isYoung && <div className="scanline-bar" aria-hidden="true" />}

      {screen === "input" && (
        <section className={styles.inputScreen} aria-labelledby="weekends-title">
          <p className={styles.siteTag}>{DISPLAY_DOMAIN}</p>
          <h1 id="weekends-title" className={styles.inputTitle}>
            {isYoung ? (
              <>
                <span className="glitch" data-text="周末余额">周末余额</span>
                <span className="glitch" data-text="计算器" style={{ color: "#bd00ff" }}>计算器</span>
              </>
            ) : (
              "周末余额计算器"
            )}
          </h1>
          <p className={styles.inputSub}>人生限定周末 输入生日 看看你的快乐份额还剩几格</p>

          <div className={styles.datePanel} style={{ position: "relative" }}>
            {isYoung && (
              <>
                <div className={`${styles.cyberCorner} ${styles.cyberCornerTl}`} aria-hidden="true" />
                <div className={`${styles.cyberCorner} ${styles.cyberCornerTr}`} aria-hidden="true" />
                <div className={`${styles.cyberCorner} ${styles.cyberCornerBl}`} aria-hidden="true" />
                <div className={`${styles.cyberCorner} ${styles.cyberCornerBr}`} aria-hidden="true" />
                <div className={styles.cyberBadge} aria-hidden="true">Encrypted Local</div>
              </>
            )}
            <div className={styles.dateRow}>
              <select aria-label="出生年份" value={year} onChange={(event) => setYear(Number(event.target.value))}>
                {years.map((item) => <option key={item} value={item}>{item}年</option>)}
              </select>
              <select aria-label="出生月份" value={month} onChange={(event) => setMonth(Number(event.target.value))}>
                {months.map((item) => <option key={item} value={item}>{item}月</option>)}
              </select>
              <select aria-label="出生日期" value={day} onChange={(event) => setDay(Number(event.target.value))}>
                {days.map((item) => <option key={item} value={item}>{item}日</option>)}
              </select>
            </div>
            {error && <p className={styles.errorText}>{error}</p>}
          </div>

          <button className={styles.goBtn} onClick={handleGo}>算一算</button>
          <p className={styles.privacyNote}>
            {isYoung ? "Security: Local Data Only" : "只在本机计算 不上传生日"}
          </p>
        </section>
      )}

      {screen === "loading" && (
        <section className={styles.loadingScreen} aria-live="polite">
          <canvas ref={canvasRef} className={styles.ringCanvas} />
          <div className={styles.loadingNum}>{formatNumber(loadingNum)}</div>
          <div className={styles.loadingDesc}>{loadingDesc}</div>
          <div className={styles.dots} aria-hidden="true"><span /><span /><span /></div>
        </section>
      )}

      {screen === "result" && result && quote && (
        <section className={styles.resultScreen}>
          <div className={styles.resHero}>
            <div className={styles.resYouHave}>你还剩</div>
            <div className={styles.resBig}>
              {isYoung ? (
                <span className="glitch" data-text={formatNumber(result.futureWeekends)}>
                  {formatNumber(result.futureWeekends)}
                </span>
              ) : (
                formatNumber(result.futureWeekends)
              )}
            </div>
            <div className={styles.resUnit}>个周末</div>
            {isWeekendToday() && <div className={styles.todayNote}>今天就是其中一个 别全刷没了</div>}
          </div>

          <div className={styles.statsStrip}>
            <div className={styles.statCell}><div className={styles.statN}>{formatNumber(result.totalDays)}</div><div className={styles.statL}>已活天数</div></div>
            <div className={styles.statCell}><div className={styles.statN}>{formatNumber(result.pastWeekends)}</div><div className={styles.statL}>已用周末</div></div>
            <div className={styles.statCell}><div className={styles.statN}>{result.percent}%</div><div className={styles.statL}>人生进度</div></div>
          </div>

          <div className={styles.progressWrap}>
            <div className={styles.pbarTrack}>
              <div className={styles.pbarFill} style={{ width: `${progressWidth}%` }} />
            </div>
            <div className={styles.pbarLabels}>
              <span>{isYoung ? "START_LIFE" : "出生"}</span>
              <span>{isYoung ? "EST_END [80Y]" : "80岁"}</span>
            </div>
          </div>

          <article className={styles.shareCard}>
            <div className={styles.cardDeco}>{isYoung ? "⬡" : "◆"}</div>
            <div className={styles.cardBadge}>{badgeLabel}</div>
            <div className={styles.cardYouHave}>你还剩</div>
            <div className={styles.cardNum}>
              {isYoung ? (
                <span className="glitch" data-text={formatNumber(result.futureWeekends)}>
                  {formatNumber(result.futureWeekends)}
                </span>
              ) : (
                formatNumber(result.futureWeekends)
              )}
            </div>
            <div className={styles.cardUnit}>个周末</div>
            <div className={styles.cardDivider} />
            <p className={styles.cardQuote}>{renderQuoteText(quote.text, result)}</p>
            <p className={styles.cardAuthor}>{quote.author}</p>
            <footer className={styles.cardFooter}>
              <span>{isYoung ? `Alive ${formatNumber(result.totalDays)} Days // Proc ${result.percent}%` : `已活 ${formatNumber(result.totalDays)} 天 人生进度 ${result.percent}%`}</span>
              <span>{DISPLAY_DOMAIN}</span>
            </footer>
          </article>

          <div className={styles.actionRow}>
            <button className={styles.actBtn} onClick={handleCopy}>{isYoung ? "Copy Text" : "复制文案"}</button>
            <button className={styles.actBtnPrimary} onClick={handlePoster} disabled={posterBusy}>
              {posterBusy ? "生成中" : isYoung ? "Share Map" : "分享图"}
            </button>
            <button className={styles.actBtn} onClick={handleSwitchMode}>{isYoung ? "Switch Vibe" : "换语气"}</button>
          </div>
          {message && <div className={styles.message} aria-live="polite">{message}</div>}

          <div className={styles.linksRow}>
            <a href="https://xingxing.starfluxes.com" className={styles.extLink}>去醒醒聊聊这件事</a>
            <a href="https://su-shi.starfluxes.com" className={styles.extLink}>看苏轼当时在哪里</a>
          </div>

          <button className={styles.resetBtn} onClick={reset}>{isYoung ? "Reboot Calculation" : "重新计算"}</button>
          <a className={styles.homeLink} href={PROJECT_URL}>{DISPLAY_DOMAIN}</a>
        </section>
      )}
    </main>
  );
}
