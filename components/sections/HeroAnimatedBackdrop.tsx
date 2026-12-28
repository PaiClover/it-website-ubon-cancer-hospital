"use client";

import { useEffect, useRef } from "react";

interface HeroAnimatedBackdropProps {
  /** ปรับระดับความโปร่งแสงเมื่อซ้อนทับบนภาพถ่ายจริง */
  subtle?: boolean;
}

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  tone: "teal" | "ice" | "amber";
  isHub: boolean;
  phase: number;
}

const TONE_RGB: Record<ConstellationNode["tone"], string> = {
  teal: "46, 196, 182", // #2EC4B6 Light Sea Green
  ice: "203, 243, 240", // #CBF3F0 Frozen Water
  amber: "255, 191, 105", // #FFBF69 Honey Bronze / Amber Glow
};

/** สร้างโหนดแบบกระจายสม่ำเสมอด้วย Stratified Grid Jitter เพื่อไม่ให้กระจุกตัว */
function createNodes(width: number, height: number): ConstellationNode[] {
  const area = width * height;
  const targetCount =
    width < 640
      ? Math.min(34, Math.max(22, Math.round(area / 12000)))
      : width < 1024
        ? Math.min(56, Math.max(38, Math.round(area / 14500)))
        : Math.min(82, Math.max(54, Math.round(area / 16500)));

  const aspect = width / Math.max(height, 1);
  const cols = Math.max(4, Math.round(Math.sqrt(targetCount * aspect)));
  const rows = Math.max(3, Math.ceil(targetCount / cols));
  const cellW = width / cols;
  const cellH = height / rows;

  const nodes: ConstellationNode[] = [];
  for (let row = 0; row < rows && nodes.length < targetCount; row += 1) {
    for (let col = 0; col < cols && nodes.length < targetCount; col += 1) {
      const x = (col + 0.18 + Math.random() * 0.64) * cellW;
      const y = (row + 0.18 + Math.random() * 0.64) * cellH;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.16 + Math.random() * 0.24;
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;

      const roll = Math.random();
      const tone: ConstellationNode["tone"] =
        roll < 0.56 ? "teal" : roll < 0.8 ? "ice" : "amber";
      const isHub = tone === "amber" ? Math.random() < 0.55 : Math.random() < 0.16;
      const radius = isHub
        ? 2.2 + Math.random() * 0.8
        : 1.3 + Math.random() * 0.9;

      nodes.push({
        x,
        y,
        vx,
        vy,
        baseVx: vx,
        baseVy: vy,
        radius,
        tone,
        isHub,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  return nodes;
}

/**
 * แอนิเมชันพื้นหลัง Hero Banner แบบ Network Constellation (โครงข่ายโหนดเชื่อมต่อตอบสนองเมาส์)
 * - วาดด้วย HTML5 Canvas 2D น้ำหนักเบา รองรับจอ Retina (DPR) คมชัด 60fps
 * - โหนดลอยเชื่อมเส้นโครงข่ายอัตโนมัติในโทนสี Tropical Sunrise (Sea Green / Frozen Water / Amber Glow)
 * - ตอบสนองตำแหน่งเมาส์อย่างนุ่มนวลทั่วทั้งพื้นที่ Hero โดยไม่บังการคลิกปุ่มหรือข้อความ
 * - หยุดประมวลผลอัตโนมัติเมื่อเลื่อนพ้นหน้าจอ สลับแท็บ หรือเปิดโหมดลดการเคลื่อนไหว (prefers-reduced-motion)
 */
export function HeroAnimatedBackdrop({
  subtle = false,
}: HeroAnimatedBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: ConstellationNode[] = [];
    let rafId: number | null = null;
    let isVisible = true;
    let lastTime = performance.now();

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    const getDistances = () => {
      if (width < 640) {
        return { linkDist: 112, mouseDist: 145 };
      }
      if (width < 1024) {
        return { linkDist: 142, mouseDist: 170 };
      }
      return { linkDist: 162, mouseDist: 195 };
    };

    const drawFrame = (now: number, animate: boolean) => {
      const dt = animate ? Math.min((now - lastTime) / 16.667, 2) : 0;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const { linkDist, mouseDist } = getDistances();
      const linkDistSq = linkDist * linkDist;
      const mouseDistSq = mouseDist * mouseDist;
      const margin = 18;

      // อัปเดตตำแหน่งโหนดและแรงดึงดูดเบาๆ รอบเคอร์เซอร์
      if (animate) {
        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];

          if (pointer.active) {
            const dx = pointer.x - node.x;
            const dy = pointer.y - node.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 900 && distSq < mouseDistSq) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / mouseDist) * 0.016 * dt;
              node.vx += (dx / dist) * pull;
              node.vy += (dy / dist) * pull;
            }
          }

          // ค่อยๆ คืนความเร็วกลับสู่ความเร็วลอยธรรมชาติเพื่อไม่ให้โหนดกระจุกตัว
          node.vx += (node.baseVx - node.vx) * 0.025 * dt;
          node.vy += (node.baseVy - node.vy) * 0.025 * dt;

          // จำกัดความเร็วสูงสุดให้ดูสงบและลื่นไหล
          const speedSq = node.vx * node.vx + node.vy * node.vy;
          const maxSpeed = 0.85;
          if (speedSq > maxSpeed * maxSpeed) {
            const speed = Math.sqrt(speedSq);
            node.vx = (node.vx / speed) * maxSpeed;
            node.vy = (node.vy / speed) * maxSpeed;
          }

          node.x += node.vx * dt;
          node.y += node.vy * dt;

          // วนขอบอย่างนุ่มนวลนอกกรอบเล็กน้อยเพื่อให้เส้นค่อยๆ หายไป
          if (node.x < -margin) node.x = width + margin;
          else if (node.x > width + margin) node.x = -margin;

          if (node.y < -margin) node.y = height + margin;
          else if (node.y > height + margin) node.y = -margin;
        }
      }

      // 1. วาดเส้นเชื่อมระหว่างโหนดใกล้เคียง
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(distSq) / linkDist;
            const alpha = ratio * ratio * 0.34;
            const useAmber = a.tone === "amber" && b.tone === "amber";
            ctx.strokeStyle = useAmber
              ? `rgba(255, 191, 105, ${alpha.toFixed(3)})`
              : `rgba(46, 196, 182, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 2. วาดเส้นเชื่อมตอบสนองตำแหน่งเมาส์
      let mouseConnections = 0;
      if (pointer.active) {
        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseDistSq) {
            mouseConnections += 1;
            const ratio = 1 - Math.sqrt(distSq) / mouseDist;
            const alpha = ratio * 0.56;
            ctx.lineWidth = 1 + ratio * 0.5;
            ctx.strokeStyle =
              node.tone === "amber"
                ? `rgba(255, 159, 28, ${alpha.toFixed(3)})`
                : `rgba(203, 243, 240, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // 3. วาดจุดโหนดและวงแหวนโหนดหลัก (Hub)
      const pulseTime = now * 0.0018;
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const rgb = TONE_RGB[node.tone];
        const breathe = animate ? 0.5 + 0.5 * Math.sin(pulseTime + node.phase) : 0.7;

        let nearMouseBoost = 0;
        if (pointer.active) {
          const dx = pointer.x - node.x;
          const dy = pointer.y - node.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < mouseDistSq) {
            nearMouseBoost = 1 - Math.sqrt(distSq) / mouseDist;
          }
        }

        if (node.isHub || nearMouseBoost > 0.35) {
          const ringRadius = node.radius + 3.2 + breathe * 2 + nearMouseBoost * 2.5;
          const ringAlpha = (0.14 + breathe * 0.14 + nearMouseBoost * 0.24).toFixed(3);
          ctx.lineWidth = 1;
          ctx.strokeStyle = `rgba(${rgb}, ${ringAlpha})`;
          ctx.beginPath();
          ctx.arc(node.x, node.y, ringRadius, 0, Math.PI * 2);
          ctx.stroke();
        }

        const dotAlpha = Math.min(0.95, 0.48 + breathe * 0.28 + nearMouseBoost * 0.35);
        ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + nearMouseBoost * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. จุดนำทางเคอร์เซอร์บางๆ เมื่อมีโหนดเชื่อมต่ออยู่
      if (pointer.active && mouseConnections > 0) {
        ctx.fillStyle = "rgba(255, 191, 105, 0.75)";
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      const hadNodes = nodes.length > 0;
      const prevWidth = Math.max(width, 1);
      const prevHeight = Math.max(height, 1);

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // หากขนาดเปลี่ยนเล็กน้อยให้สเกลตำแหน่งเดิม หากเปลี่ยนช่วงหน้าจอให้จัดโหนดใหม่
      const sizeRatioChanged =
        Math.abs(width - prevWidth) > 220 || Math.abs(height - prevHeight) > 220;

      if (!hadNodes || sizeRatioChanged) {
        nodes = createNodes(width, height);
      } else {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        for (let i = 0; i < nodes.length; i += 1) {
          nodes[i].x *= scaleX;
          nodes[i].y *= scaleY;
        }
      }

      if (prefersReducedMotion) {
        drawFrame(performance.now(), false);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion || rafId !== null || document.hidden || !isVisible) {
        return;
      }
      lastTime = performance.now();
      const tick = (now: number) => {
        if (document.hidden || !isVisible) {
          rafId = null;
          return;
        }
        drawFrame(now, true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;

      if (inside) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    resize();
    if (!prefersReducedMotion) {
      startLoop();
    }

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => resize())
        : null;
    resizeObserver?.observe(container);

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              isVisible = Boolean(entry?.isIntersecting);
              if (isVisible) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        subtle ? "opacity-85" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
