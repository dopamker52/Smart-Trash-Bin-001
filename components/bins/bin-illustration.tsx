import { cn } from "@/lib/cn";
import { STATUS_THEME } from "@/lib/status";
import type { BinStatus } from "@/lib/types";

interface PaperPiece {
  cx: number;
  cy: number;
  r: number;
  fill: string;
  stroke: string;
  crease: "left" | "right" | "center";
}

const PAPER: Record<"cream" | "cool" | "peach", { fill: string; stroke: string }> = {
  cream: { fill: "#FFF7E3", stroke: "#DCCDAE" },
  cool: { fill: "#EEF2F5", stroke: "#C7D1DA" },
  peach: { fill: "#FDE5CC", stroke: "#E4C2A1" },
};

const ALMOST_PIECES: PaperPiece[] = [
  { cx: 139, cy: 85, r: 21, ...PAPER.cool, crease: "center" },
  { cx: 110, cy: 95, r: 17, ...PAPER.cream, crease: "left" },
  { cx: 166, cy: 95, r: 15, ...PAPER.peach, crease: "right" },
];

const FULL_PIECES: PaperPiece[] = [
  { cx: 141, cy: 68, r: 23, ...PAPER.cool, crease: "center" },
  { cx: 110, cy: 82, r: 20, ...PAPER.cream, crease: "left" },
  { cx: 168, cy: 81, r: 19, ...PAPER.peach, crease: "right" },
  { cx: 148, cy: 92, r: 17, ...PAPER.cream, crease: "left" },
  { cx: 88, cy: 99, r: 14, ...PAPER.peach, crease: "right" },
  { cx: 191, cy: 99, r: 13, ...PAPER.cream, crease: "left" },
];

const CREASE_PATHS: Record<PaperPiece["crease"], (cx: number, cy: number) => string> = {
  left: (cx, cy) =>
    `M ${cx - 8} ${cy - 3} l 6 4 l -4 6 M ${cx + 3} ${cy - 9} l 5 4`,
  right: (cx, cy) =>
    `M ${cx + 8} ${cy - 4} l -6 5 l 4 5 M ${cx - 4} ${cy - 8} l -4 5`,
  center: (cx, cy) =>
    `M ${cx - 7} ${cy - 5} l 5 5 l -3 6 M ${cx + 5} ${cy - 8} l 4 5 l -2 4`,
};

function PaperBall({ piece }: { piece: PaperPiece }) {
  return (
    <g>
      <circle
        cx={piece.cx}
        cy={piece.cy}
        r={piece.r}
        fill={piece.fill}
        stroke={piece.stroke}
        strokeWidth="2"
      />
      <path
        d={CREASE_PATHS[piece.crease](piece.cx, piece.cy)}
        fill="none"
        stroke={piece.stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

interface BinIllustrationProps {
  status: BinStatus;
  /** เปอร์เซ็นต์ปริมาณขยะโดยประมาณ ใช้แสดงช่องวัดระดับบนตัวถัง */
  fillPercent: number;
  className?: string;
}

/**
 * ภาพประกอบถังขยะที่สร้างด้วย SVG เอง
 * สีของฝา ขอบ และช่องวัดระดับจะเปลี่ยนตามสถานะ พร้อมป้ายสถานะมุมขวาบน
 */
export function BinIllustration({
  status,
  fillPercent,
  className,
}: BinIllustrationProps) {
  const theme = STATUS_THEME[status];
  const clampedFill = Math.min(100, Math.max(0, fillPercent));
  const gaugeHeight = Math.max(5, (80 * clampedFill) / 100);
  const gaugeY = 210 - gaugeHeight;

  const lidTransform =
    status === "full"
      ? "rotate(19 200 102)"
      : status === "almost_full"
        ? "rotate(7 200 102)"
        : undefined;

  const pieces =
    status === "full" ? FULL_PIECES : status === "almost_full" ? ALMOST_PIECES : [];

  return (
    <svg
      viewBox="0 0 280 280"
      role="img"
      aria-label={`ภาพประกอบถังขยะสถานะ${theme.label} ปริมาณโดยประมาณ ${Math.round(clampedFill)} เปอร์เซ็นต์`}
      className={cn("bin-pop h-auto w-full select-none", className)}
    >
      {/* ฉากหลังแบบแบนเรียบ */}
      <circle cx="140" cy="144" r="112" fill={theme.backdrop} />
      <circle
        cx="140"
        cy="144"
        r="124"
        fill="none"
        stroke={theme.accent}
        strokeOpacity="0.2"
        strokeWidth="2"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />
      <path
        d="M39 82v11M33.5 87.5h11"
        stroke={theme.accent}
        strokeOpacity="0.5"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="241" cy="170" r="4" fill={theme.accent} fillOpacity="0.35" />
      <circle
        cx="48"
        cy="188"
        r="4.5"
        fill="none"
        stroke={theme.accent}
        strokeOpacity="0.35"
        strokeWidth="2"
      />

      {/* เงาใต้ถัง */}
      <ellipse cx="140" cy="251" rx="73" ry="9" fill="#0F2E23" fillOpacity="0.13" />

      {/* ฝาถัง (ยกขึ้นเล็กน้อยเมื่อใกล้เต็ม และเปิดกว้างเมื่อเต็ม) */}
      <g transform={lidTransform}>
        <rect x="68" y="74" width="144" height="28" rx="14" fill={theme.accent} />
        <rect
          x="84"
          y="80"
          width="112"
          height="6"
          rx="3"
          fill="#FFFFFF"
          fillOpacity="0.24"
        />
        <rect
          x="113"
          y="65"
          width="54"
          height="11"
          rx="5.5"
          fill={theme.accentDark}
        />
      </g>

      {/* เศษกระดาษที่ล้นออกมา */}
      {pieces.map((piece, index) => (
        <PaperBall key={index} piece={piece} />
      ))}

      {/* ตัวถัง */}
      <path
        d="M78 104H202L189 225Q187 238 174 238H106Q93 238 91 225L78 104Z"
        fill="#FAF8F3"
        stroke="#DCE3DC"
        strokeWidth="2"
      />
      <path
        d="M178 118H202L189 225Q187 238 174 238H160Q170 228 173 210Z"
        fill="#0F2E23"
        fillOpacity="0.06"
      />
      <path
        d="M91 126L100 223"
        stroke="#FFFFFF"
        strokeOpacity="0.9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* ฐานถัง */}
      <rect x="101" y="231" width="78" height="14" rx="7" fill={theme.accentDark} />
      <rect
        x="112"
        y="235"
        width="56"
        height="4"
        rx="2"
        fill="#FFFFFF"
        fillOpacity="0.18"
      />

      {/* ช่องระบายอากาศด้านข้าง */}
      {[130, 146, 162].map((y) => (
        <g key={y}>
          <rect x="97" y={y} width="15" height="4.5" rx="2.25" fill="#C9D3CC" />
          <rect x="168" y={y} width="15" height="4.5" rx="2.25" fill="#BEC9C1" />
        </g>
      ))}

      {/* ช่องวัดระดับปริมาณโดยประมาณ */}
      <rect
        x="126"
        y="124"
        width="28"
        height="92"
        rx="14"
        fill="#E9EDE9"
        stroke="#D4DCD5"
        strokeWidth="2"
      />
      <rect x="131" y="129" width="18" height="82" rx="9" fill="#D9E1DA" />
      <rect
        x="131"
        y={gaugeY}
        width="18"
        height={gaugeHeight}
        rx="9"
        fill={theme.accent}
      />
      {gaugeHeight > 16 ? (
        <rect
          x="134.5"
          y={gaugeY + 3}
          width="11"
          height="3.5"
          rx="1.75"
          fill="#FFFFFF"
          fillOpacity="0.28"
        />
      ) : null}
      <path
        d="M158 144h5M158 170h5M158 196h5"
        stroke="#BFC9C2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* ขอบปากถัง */}
      <rect x="68" y="94" width="144" height="24" rx="12" fill={theme.accent} />
      <rect
        x="79"
        y="98"
        width="122"
        height="5"
        rx="2.5"
        fill="#FFFFFF"
        fillOpacity="0.24"
      />

      {/* เศษกระดาษที่ร่วงอยู่ข้างถัง (เฉพาะสถานะเต็ม) */}
      {status === "full" ? (
        <>
          <ellipse cx="62" cy="253" rx="16" ry="4" fill="#0F2E23" fillOpacity="0.1" />
          <circle
            cx="60"
            cy="243"
            r="9"
            fill={PAPER.cream.fill}
            stroke={PAPER.cream.stroke}
            strokeWidth="2"
          />
          <path
            d="M56 241l4 3l-2 4"
            fill="none"
            stroke={PAPER.cream.stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}

      {/* ป้ายสถานะมุมขวาบน */}
      <g>
        {status === "full" ? (
          <circle
            className="bin-alert-ring"
            cx="214"
            cy="62"
            r="22"
            fill="none"
            stroke={theme.accent}
            strokeWidth="2.5"
          />
        ) : null}
        <circle cx="214" cy="62" r="22" fill="#FFFFFF" />
        <circle cx="214" cy="62" r="17" fill={theme.accent} />
        {status === "available" ? (
          <path
            d="M206.4 62.2l5.3 5.2l9.9-10.7"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <>
            <path
              d="M214 53.6v10.6"
              stroke="#FFFFFF"
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            <circle cx="214" cy="70.2" r="1.9" fill="#FFFFFF" />
          </>
        )}
      </g>
    </svg>
  );
}
