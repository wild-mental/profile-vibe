import { useMemo } from "react";
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Tooltip,
  type Chart,
  type ChartOptions,
  type Plugin,
  type TooltipItem,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { pick, useLang } from "@/i18n";
import { KAKAO } from "@/i18n/projects";

ChartJS.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip);

const VALUES: readonly number[] = [
  // 2020 (12)
  280, 260, 245, 290, 310, 355, 325, 320, 270, 345, 435, 375,
  // 2021 (12)
  270, 325, 505, 470, 445, 440, 385, 365, 450, 625, 745, 680,
  // 2022 (12)
  720, 690, 820, 735, 665, 490, 600, 625, 560, 750, 1050, 1060,
  // 2023.01 ~ 07 (7)
  825, 805, 1000, 1000, 895, 800, 830,
];

const TENURE_START = 20; // 2021.09 onwards
const COLOR_TENURE = "#2997ff";
const COLOR_BEFORE = "rgba(255, 255, 255, 0.22)";
const COLOR_TENURE_HOVER = "#5ab0ff";
const COLOR_BEFORE_HOVER = "rgba(255, 255, 255, 0.35)";

const FONT_STACK =
  '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Pretendard Variable", system-ui, "Noto Sans KR", sans-serif';

const avg = (arr: readonly number[]) =>
  arr.reduce((a, b) => a + b, 0) / arr.length;

const stats = {
  preAvg: avg(VALUES.slice(0, TENURE_START)),
  preMax: Math.max(...VALUES.slice(0, TENURE_START)),
  tenureAvg: avg(VALUES.slice(TENURE_START)),
  tenureMax: Math.max(...VALUES.slice(TENURE_START)),
};

const colorFor = (i: number, hover: boolean) => {
  if (i >= TENURE_START) return hover ? COLOR_TENURE_HOVER : COLOR_TENURE;
  return hover ? COLOR_BEFORE_HOVER : COLOR_BEFORE;
};

type Lang = "ko" | "en";

/**
 * Formats a "백만원" value to the chosen language's preferred currency-unit
 * format. KR → "8.4억" (Korean 100M units). EN → "₩840M".
 */
function fmtAxis(v: number, lang: Lang): string {
  if (v === 0) return "0";
  if (lang === "ko") return `${(v / 100).toFixed(0)}억`;
  // 1 unit of `v` == 1,000,000 KRW; v=100 == 100M KRW.
  return `₩${v}M`;
}

function fmtRefValue(v: number, lang: Lang): string {
  if (lang === "ko") {
    return `${parseFloat((v / 100).toFixed(2))}억`;
  }
  return `₩${v.toFixed(0)}M`;
}

/** No unit: 43 figures share the width, and the subtitle states the unit. */
function fmtBarLabel(v: number, lang: Lang): string {
  return lang === "ko" ? (v / 100).toFixed(1) : v.toFixed(0);
}

function buildLabels(lang: Lang): string[] {
  const months = KAKAO.monthShort[lang];
  const yearLabel = KAKAO.yearLabel[lang];
  const labels: string[] = [];
  for (let year = 2020; year <= 2023; year++) {
    const maxMonth = year === 2023 ? 7 : 12;
    for (let m = 1; m <= maxMonth; m++) {
      if (m === 1) {
        labels.push(yearLabel(year));
      } else {
        labels.push(months[m - 1]);
      }
    }
  }
  return labels;
}

function tooltipDateTitle(idx: number, lang: Lang): string {
  const year = 2020 + Math.floor(idx / 12);
  const monthIdx = idx % 12;
  if (lang === "ko") {
    return `${year}년 ${monthIdx + 1}월`;
  }
  return `${KAKAO.monthShort.en[monthIdx]} ${year}`;
}

export function AdRevenueChart() {
  const { lang } = useLang();

  /**
   * All 43 months always fit the card, without scrolling. Below 1024px the
   * bars are too narrow for a figure each, so only the key ones are written.
   */
  const compact = useMediaQuery("(max-width: 1023px)");

  const labels = useMemo(() => buildLabels(lang), [lang]);

  const tenureTag = KAKAO.tooltipTenureTag[lang];
  const datasetLabel = lang === "ko" ? "광고매출 (백만원)" : "Ad revenue (KRW M)";

  /** Plugin — paints "x.x억" / "₩xxM" value labels on top of each bar. */
  const barValueLabelsPlugin: Plugin<"bar"> = useMemo(
    () => ({
      id: "adRevenueBarValues",
      afterDatasetsDraw(chart: Chart) {
        const meta = chart.getDatasetMeta(0);
        if (!meta?.data) return;
        const ctx = chart.ctx;
        ctx.save();
        ctx.font = `600 ${compact ? 11 : lang === "ko" ? 10 : 9}px ${FONT_STACK}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        meta.data.forEach((bar, i) => {
          const v = VALUES[i];
          if (typeof v !== "number") return;
          if (compact && v !== stats.tenureMax) return;
          const isTenure = i >= TENURE_START;
          ctx.fillStyle = isTenure
            ? "rgba(255, 255, 255, 0.92)"
            : "rgba(255, 255, 255, 0.5)";
          ctx.fillText(
            compact ? fmtRefValue(v, lang) : fmtBarLabel(v, lang),
            bar.x,
            bar.y - 4,
          );
        });
        ctx.restore();
      },
    }),
    [lang, compact],
  );

  /** Plugin — paints 4 horizontal reference lines with labelled chips. */
  const referenceLinesPlugin: Plugin<"bar"> = useMemo(
    () => ({
      id: "adRevenueRefLines",
      afterDatasetsDraw(chart: Chart) {
        const area = chart.chartArea;
        const yScale = chart.scales.y;
        const xScale = chart.scales.x;
        if (!area || !yScale || !xScale) return;

        const RED_LINE = "rgba(255, 90, 95, 0.65)";
        const RED_TEXT = "#ff8b8e";
        const BLUE_LINE = "rgba(64, 156, 255, 0.78)";
        const BLUE_TEXT = "#5aafff";

        const refs = [
          {
            v: stats.preAvg,
            line: RED_LINE,
            text: RED_TEXT,
            label: `${KAKAO.refPreAvg[lang]} · ${fmtRefValue(stats.preAvg, lang)}`,
            above: true,
            compact: true,
          },
          {
            v: stats.preMax,
            line: RED_LINE,
            text: RED_TEXT,
            label: `${KAKAO.refPreMax[lang]} · ${fmtRefValue(stats.preMax, lang)}`,
            above: true,
          },
          {
            v: stats.tenureAvg,
            line: BLUE_LINE,
            text: BLUE_TEXT,
            label: `${KAKAO.refTenureAvg[lang]} · ${fmtRefValue(stats.tenureAvg, lang)}`,
            above: true,
            compact: true,
          },
          {
            v: stats.tenureMax,
            line: BLUE_LINE,
            text: BLUE_TEXT,
            label: `${KAKAO.refTenureMax[lang]} · ${fmtRefValue(stats.tenureMax, lang)}`,
            above: false,
          },
        ];

        const LABEL_LEFT_PAD = 8;
        const LABEL_BG_PAD_X = 7;
        const LABEL_BG_PAD_Y = 3;

        const ctx = chart.ctx;
        ctx.save();
        refs.forEach((r) => {
          if (compact && !r.compact) return;
          const yPos = yScale.getPixelForValue(r.v);
          if (yPos < area.top - 4 || yPos > area.bottom + 4) return;

          ctx.strokeStyle = r.line;
          ctx.lineWidth = 1.4;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(area.left, yPos);
          ctx.lineTo(area.right, yPos);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.font = `600 11px ${FONT_STACK}`;
          ctx.textAlign = "left";
          ctx.textBaseline = r.above ? "bottom" : "top";
          const xPos = area.left + LABEL_LEFT_PAD;
          // Phones: the lower chip sits above the grey bars instead of on them.
          const lift =
            compact && r.v === stats.preAvg
              ? yPos - yScale.getPixelForValue(stats.preMax)
              : 0;
          const yOff = r.above ? -6 - lift : 6;

          const textW = ctx.measureText(r.label).width;
          const chipX = xPos - LABEL_BG_PAD_X;
          const chipY = r.above
            ? yPos + yOff - 11 - LABEL_BG_PAD_Y
            : yPos + yOff - LABEL_BG_PAD_Y;
          const chipW = textW + LABEL_BG_PAD_X * 2;
          const chipH = 11 + LABEL_BG_PAD_Y * 2;
          ctx.fillStyle = "rgba(15, 18, 26, 0.78)";

          const radius = 4;
          ctx.beginPath();
          ctx.moveTo(chipX + radius, chipY);
          ctx.lineTo(chipX + chipW - radius, chipY);
          ctx.quadraticCurveTo(chipX + chipW, chipY, chipX + chipW, chipY + radius);
          ctx.lineTo(chipX + chipW, chipY + chipH - radius);
          ctx.quadraticCurveTo(
            chipX + chipW,
            chipY + chipH,
            chipX + chipW - radius,
            chipY + chipH,
          );
          ctx.lineTo(chipX + radius, chipY + chipH);
          ctx.quadraticCurveTo(chipX, chipY + chipH, chipX, chipY + chipH - radius);
          ctx.lineTo(chipX, chipY + radius);
          ctx.quadraticCurveTo(chipX, chipY, chipX + radius, chipY);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = r.text;
          ctx.fillText(r.label, xPos, yPos + yOff);
        });
        ctx.restore();
      },
    }),
    [lang, compact],
  );

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: datasetLabel,
          data: [...VALUES],
          yAxisID: "y",
          backgroundColor: VALUES.map((_, i) => colorFor(i, false)),
          hoverBackgroundColor: VALUES.map((_, i) => colorFor(i, true)),
          borderRadius: 3,
          borderSkipped: false as const,
          categoryPercentage: 0.78,
          barPercentage: 0.92,
        },
      ],
    }),
    [labels, datasetLabel],
  );

  const options = useMemo<ChartOptions<"bar">>(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 600 },
      layout: { padding: { top: 8, right: 0, bottom: 0, left: 0 } },
      interaction: { mode: "nearest", intersect: false, axis: "x" },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "rgba(20, 20, 24, 0.95)",
          titleColor: "#ffffff",
          bodyColor: "#cccccc",
          padding: 12,
          borderColor: "rgba(255,255,255,0.15)",
          borderWidth: 1,
          displayColors: false,
          callbacks: {
            title: (ctx: TooltipItem<"bar">[]) => {
              const i = ctx[0].dataIndex;
              return tooltipDateTitle(i, lang);
            },
            label: (ctx: TooltipItem<"bar">) => {
              const v = ctx.parsed.y ?? 0;
              const won = (v * 1_000_000).toLocaleString(
                lang === "ko" ? "ko-KR" : "en-US",
              );
              const tag = ctx.dataIndex >= TENURE_START ? tenureTag : "";
              const wonSuffix = lang === "ko" ? "원" : " KRW";
              return `${won}${wonSuffix}${tag}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: "rgba(255,255,255,0.65)",
            font: { family: "inherit", size: compact ? 11 : 10 },
            maxRotation: 0,
            autoSkip: false,
            // Month numbers, with the year once under January.
            callback: (_, i) => {
              const year =
                i % 12 === 0 ? KAKAO.yearShort[lang](2020 + i / 12) : "";
              return compact ? year : [String((i % 12) + 1), year];
            },
          },
        },
        y: {
          position: "left",
          beginAtZero: true,
          min: 0,
          max: 1200,
          grid: { color: "rgba(255,255,255,0.08)", drawTicks: false },
          border: { display: false },
          ticks: {
            color: "rgba(255,255,255,0.45)",
            font: { family: "inherit", size: 11 },
            padding: compact ? 6 : 10,
            stepSize: compact ? 400 : 200,
            callback: (val) => fmtAxis(val as number, lang),
          },
        },
      },
    }),
    [lang, compact, tenureTag],
  );

  const ariaLabel =
    lang === "ko"
      ? "20~23년 키즈노트 광고매출 막대 그래프"
      : "Kidsnote ad-revenue bar chart, 2020–2023";

  return (
    <div className="ad-revenue-block">
      <header className="ad-revenue-header">
        <p className="ad-revenue-eyebrow">{KAKAO.chartEyebrow[lang]}</p>
        <h4 className="ad-revenue-title">{pick(KAKAO.chartTitle, lang)}</h4>
        <p className="ad-revenue-sub">
          {pick(KAKAO.chartSubLead, lang)}{" "}
          <span className="ad-revenue-legend">
            <span className="ad-revenue-dot" />
            {KAKAO.chartSubTenureNote[lang]}
          </span>
        </p>
      </header>

      <div className="ad-revenue-canvas-wrap">
        {/* Plugins are only read on mount, so remount when they change. */}
        <Bar
          key={`${lang}-${compact}`}
          data={data}
          options={options}
          plugins={[barValueLabelsPlugin, referenceLinesPlugin]}
          aria-label={ariaLabel}
        />
      </div>
    </div>
  );
}
