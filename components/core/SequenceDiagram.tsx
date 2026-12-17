"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Participant, ProtocolStep } from "@/lib/types";
import { cn } from "@/lib/utils";

const PARTICIPANT_COLORS: Record<string, string> = {
  client: "#fb923c",      // orange-400
  server: "#4ade80",      // green-400
  idp: "#c084fc",         // purple-400
  kms: "#f87171",         // red-400
  proxy: "#38bdf8",       // sky-400
  user: "#fbbf24",        // amber-400
};

const LANE_WIDTH = 140;
const LANE_PADDING = 40;
const HEADER_HEIGHT = 80;
const STEP_HEIGHT = 80;
const ARROW_Y_OFFSET = 28;
const RESPONSE_Y_OFFSET = 52;

function getColor(type: string) {
  return PARTICIPANT_COLORS[type] ?? "#94a3b8";
}

function statusColor(status: number): string {
  if (status === 302) return "#60a5fa";    // blue — redirect
  if (status >= 200 && status < 300) return "#4ade80"; // green — success
  if (status === 401) return "#fbbf24";    // amber — auth challenge
  if (status >= 400) return "#f87171";     // red — error
  return "#94a3b8";
}

interface SequenceDiagramProps {
  participants: Participant[];
  steps: ProtocolStep[];
  currentStep: number;
  onStepClick: (step: number) => void;
}

export function SequenceDiagram({
  participants,
  steps,
  currentStep,
  onStepClick,
}: SequenceDiagramProps) {
  const currentRef = useRef<SVGGElement | null>(null);
  useEffect(() => {
    // Keep the current step in view in long scenarios. Scroll vertically only:
    // scrollIntoView would also shift the diagram sideways and clip the first lane.
    const el = currentRef.current;
    if (!el) return;
    let scroller = el.parentElement;
    while (scroller && !(scroller.scrollHeight > scroller.clientHeight && /(auto|scroll)/.test(getComputedStyle(scroller).overflowY))) {
      scroller = scroller.parentElement;
    }
    if (!scroller) return;
    const box = el.getBoundingClientRect();
    const view = scroller.getBoundingClientRect();
    const margin = 24;
    if (box.top < view.top + margin) {
      scroller.scrollBy({ top: box.top - view.top - margin, behavior: "smooth" });
    } else if (box.bottom > view.bottom - margin) {
      scroller.scrollBy({ top: box.bottom - view.bottom + margin, behavior: "smooth" });
    }
  }, [currentStep]);

  const totalWidth = participants.length * LANE_WIDTH + LANE_PADDING * 2;
  const totalHeight = HEADER_HEIGHT + steps.length * STEP_HEIGHT + 40;

  function laneX(id: string): number {
    const idx = participants.findIndex((p) => p.id === id);
    return LANE_PADDING + idx * LANE_WIDTH + LANE_WIDTH / 2;
  }

  return (
    <div className="overflow-x-auto">
      <svg
        width={totalWidth}
        height={totalHeight}
        className="select-none"
        style={{ minWidth: totalWidth }}
      >
        {/* Participant headers */}
        {participants.map((p) => {
          const x = laneX(p.id);
          const color = getColor(p.type);
          return (
            <g key={p.id}>
              <rect
                x={x - 54}
                y={8}
                width={108}
                height={36}
                rx={6}
                fill={color + "22"}
                stroke={color}
                strokeWidth={1.5}
              />
              <text
                x={x}
                y={22}
                textAnchor="middle"
                fill={color}
                fontSize={11}
                fontWeight={600}
                fontFamily="var(--font-geist-sans)"
              >
                {p.label}
              </text>
              {p.port && (
                <text
                  x={x}
                  y={36}
                  textAnchor="middle"
                  fill={color + "99"}
                  fontSize={9}
                  fontFamily="var(--font-geist-mono)"
                >
                  :{p.port}
                </text>
              )}
              <line
                x1={x}
                y1={44}
                x2={x}
                y2={totalHeight - 20}
                stroke={color + "33"}
                strokeWidth={1.5}
                strokeDasharray="4 3"
              />
            </g>
          );
        })}

        {/* Steps / arrows */}
        {steps.map((step, idx) => {
          const y = HEADER_HEIGHT + idx * STEP_HEIGHT + ARROW_Y_OFFSET;
          const ry = HEADER_HEIGHT + idx * STEP_HEIGHT + RESPONSE_Y_OFFSET;
          const fromX = laneX(step.from);
          const toX = laneX(step.to);
          const isPast = idx < currentStep;
          const isCurrent = idx === currentStep;
          const isFuture = idx > currentStep;
          const isResponse = step.is_response;
          const neutral = step.kind === "ui" || (step.no_response && !step.response_status);
          const arrowColor = neutral
            ? isCurrent ? "#cbd5e1" : isPast ? "#94a3b888" : "#475569"
            : isCurrent
            ? statusColor(step.response_status)
            : isPast
            ? statusColor(step.response_status) + "88"
            : "#475569";
          const respColor = isCurrent
            ? statusColor(step.response_status)
            : statusColor(step.response_status) + "66";

          const dir = toX > fromX ? 1 : -1;
          const arrowEndX = toX + dir * -8;
          const retFromX = toX + dir * -14;
          const retEndX = fromX + dir * 14;
          const isLocal = step.kind === "local" || step.from === step.to;
          const isUi = step.kind === "ui";
          const showReturn = !isResponse && !isFuture && !isUi && !step.no_response;

          if (isLocal) {
            const label = step.label.length > 32 ? step.label.slice(0, 31) + "…" : step.label;
            const w = Math.min(Math.max(label.length * 6 + 24, 100), LANE_WIDTH * 2 - 12);
            const x0 = Math.max(4, Math.min(totalWidth - w - 4, fromX - w / 2));
            const noteColor = isCurrent ? "#f1f5f9" : isFuture ? "#334155" : "#94a3b8";
            return (
              <g
                key={step.step}
                ref={isCurrent ? currentRef : undefined}
                onClick={() => !isFuture && onStepClick(idx)}
                className={cn(isFuture ? "cursor-default" : "cursor-pointer")}
                opacity={isFuture ? 0.35 : 1}
              >
                <rect
                  x={x0}
                  y={y - 14}
                  width={w}
                  height={28}
                  rx={5}
                  fill={isCurrent ? "#1e293b" : "#0f172a"}
                  stroke={isCurrent ? "#f1f5f9" : "#475569"}
                  strokeWidth={1}
                  strokeDasharray="4 3"
                />
                <circle cx={x0} cy={y - 14} r={9} fill={isCurrent ? "#f1f5f9" : "#0f172a"} stroke="#475569" strokeWidth={1} />
                <text x={x0} y={y - 10} textAnchor="middle" fill={isCurrent ? "#0f172a" : "#94a3b8"} fontSize={9} fontWeight={600} fontFamily="var(--font-geist-mono)">
                  {idx + 1}
                </text>
                <text x={x0 + w / 2} y={y + 4} textAnchor="middle" fill={noteColor} fontSize={10} fontWeight={isCurrent ? 600 : 400} fontFamily="var(--font-geist-sans)">
                  {label}
                </text>
              </g>
            );
          }

          return (
            <g
              key={step.step}
              ref={isCurrent ? currentRef : undefined}
              onClick={() => !isFuture && onStepClick(idx)}
              className={cn(isFuture ? "cursor-default" : "cursor-pointer")}
            >
              <rect
                x={Math.min(fromX, toX) - 10}
                y={y - 18}
                width={Math.abs(toX - fromX) + 20}
                height={showReturn ? RESPONSE_Y_OFFSET - ARROW_Y_OFFSET + 22 : 36}
                fill="transparent"
              />

              <circle
                cx={fromX + dir * 20}
                cy={y}
                r={9}
                fill={isCurrent ? arrowColor : "transparent"}
                stroke={isCurrent ? arrowColor : "#475569"}
                strokeWidth={1}
                opacity={isFuture ? 0.3 : 1}
              />
              <text
                x={fromX + dir * 20}
                y={y + 4}
                textAnchor="middle"
                fill={isCurrent ? "#0f172a" : isFuture ? "#475569" : "#94a3b8"}
                fontSize={9}
                fontWeight={600}
                fontFamily="var(--font-geist-mono)"
              >
                {idx + 1}
              </text>

              {isCurrent ? (
                <motion.line
                  key={`arrow-${idx}`}
                  x1={fromX + dir * 32}
                  y1={y}
                  x2={arrowEndX}
                  y2={y}
                  stroke={arrowColor}
                  strokeWidth={isResponse ? 1.5 : 2}
                  strokeDasharray={isResponse ? "5 3" : isUi ? "2 3" : undefined}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              ) : (
                <line
                  x1={fromX + dir * 32}
                  y1={y}
                  x2={arrowEndX}
                  y2={y}
                  stroke={arrowColor}
                  strokeWidth={isResponse ? 1.5 : 2}
                  strokeDasharray={isResponse ? "5 3" : isUi ? "2 3" : undefined}
                  opacity={isFuture ? 0.2 : 0.7}
                />
              )}

              <polygon
                points={
                  dir > 0
                    ? `${arrowEndX},${y} ${arrowEndX - 8},${y - 4} ${arrowEndX - 8},${y + 4}`
                    : `${arrowEndX},${y} ${arrowEndX + 8},${y - 4} ${arrowEndX + 8},${y + 4}`
                }
                fill={arrowColor}
                opacity={isFuture ? 0.2 : isPast ? 0.6 : 1}
              />

              <text
                x={(fromX + toX) / 2}
                y={y - 8}
                textAnchor="middle"
                fill={isCurrent ? "#f1f5f9" : isFuture ? "#334155" : "#94a3b8"}
                fontSize={10}
                fontWeight={isCurrent ? 600 : 400}
                fontFamily="var(--font-geist-sans)"
              >
                {step.label.length > 28 ? step.label.slice(0, 27) + "…" : step.label}
              </text>

              {showReturn && (
                <g opacity={isCurrent ? 1 : 0.55}>
                  {isCurrent ? (
                    <motion.line
                      key={`ret-${idx}`}
                      x1={retFromX}
                      y1={ry}
                      x2={retEndX}
                      y2={ry}
                      stroke={respColor}
                      strokeWidth={1.5}
                      strokeDasharray="5 3"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
                    />
                  ) : (
                    <line
                      x1={retFromX}
                      y1={ry}
                      x2={retEndX}
                      y2={ry}
                      stroke={respColor}
                      strokeWidth={1.5}
                      strokeDasharray="5 3"
                    />
                  )}
                  <polygon
                    points={
                      dir > 0
                        ? `${retEndX},${ry} ${retEndX + 7},${ry - 3.5} ${retEndX + 7},${ry + 3.5}`
                        : `${retEndX},${ry} ${retEndX - 7},${ry - 3.5} ${retEndX - 7},${ry + 3.5}`
                    }
                    fill={respColor}
                  />
                  <rect
                    x={(fromX + toX) / 2 - 18}
                    y={ry - 9}
                    width={36}
                    height={13}
                    rx={3}
                    fill={statusColor(step.response_status) + "22"}
                  />
                  <text
                    x={(fromX + toX) / 2}
                    y={ry + 1}
                    textAnchor="middle"
                    fill={statusColor(step.response_status)}
                    fontSize={9}
                    fontWeight={600}
                    fontFamily="var(--font-geist-mono)"
                  >
                    {step.response_status}
                  </text>
                </g>
              )}

              {isResponse && !isFuture && (
                <g>
                  <rect
                    x={(fromX + toX) / 2 - 18}
                    y={y + 6}
                    width={36}
                    height={13}
                    rx={3}
                    fill={statusColor(step.response_status) + "22"}
                  />
                  <text
                    x={(fromX + toX) / 2}
                    y={y + 16}
                    textAnchor="middle"
                    fill={statusColor(step.response_status)}
                    fontSize={9}
                    fontWeight={600}
                    fontFamily="var(--font-geist-mono)"
                  >
                    {step.response_status}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
