"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { stuccoPrice, type QuoteData } from "./stuccoPrice";

const StuccoScene = dynamic(() => import("./StuccoScene"), { ssr: false });
const initial: QuoteData = {
    projectType: "",
    surfaceArea: 0,
    stuccoType: "",
    textureType: "",
    wallHeight: "",
    accessibility: "",
    includeRepairs: false,
    includePainting: false,
    timeline: ""
};
const selectClass = "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base";
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function QuoteCalculator() {
  const section = useRef<HTMLElement>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [state, setState] = useState({ quoteData: initial, field: null as keyof QuoteData | null, delta: null as number | null, undo: null as QuoteData | null });
  const { quoteData, field, delta } = state;
  const [previewArea, setPreviewArea] = useState(initial.surfaceArea);
  const sceneData = useMemo(() => ({ ...quoteData, surfaceArea: previewArea }), [quoteData, previewArea]);
  useEffect(() => {
    const timer = window.setTimeout(() => setPreviewArea(quoteData.surfaceArea), 180);
    return () => window.clearTimeout(timer);
  }, [quoteData.surfaceArea]);
  const total = stuccoPrice(quoteData);
  const animatedTotal = useAnimatedTotal(total);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShowPreview(true);
        observer.disconnect();
      }
    }, { rootMargin: "240px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function update<K extends keyof QuoteData>(key: K, value: QuoteData[K]) {
    setState((previous) => {
      const next = { ...previous.quoteData, [key]: value };
      const before = stuccoPrice(previous.quoteData);
      const after = stuccoPrice(next);
      return { quoteData: next, field: key, undo: previous.quoteData, delta: before === null || after === null ? null : after - before };
    });
  }

  function difference(key: keyof QuoteData) {
    if (field !== key || delta === null) return null;
    return <p className="text-sm text-muted-foreground">{delta === 0 ? "No price change" : `${delta > 0 ? "Adds" : "Subtracts"} ${currency.format(Math.abs(delta))} from the estimate`}</p>;
  }

  return (
    <section ref={section} id="calculator" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-12">
      <h2 className="text-3xl font-semibold tracking-tight">Budget calculator</h2>
      <div className="mt-5 grid items-start gap-6 min-[900px]:grid-cols-2">
        <div className="order-2 min-w-0 space-y-4 pb-6 min-[900px]:order-1">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="projectType">Project Type *</Label>
              <select id="projectType" value={quoteData.projectType} onChange={(event) => update("projectType", event.target.value)} className={selectClass}>
                <option value="">Select project type</option>
                <option value="new-installation">New Installation</option>
                <option value="repair">Repair Work</option>
                <option value="restoration">Full Restoration</option>
                <option value="painting">Stucco Painting</option>
              </select>
              {difference("projectType")}
            </div>

            <div className="space-y-2">
              <Label htmlFor="surfaceArea">Surface Area (sq ft) *</Label>
              <Input
                id="surfaceArea"
                type="number"
                min="1"
                inputMode="decimal"
                className="min-h-11 text-base"
                placeholder="e.g., 1500"
                value={quoteData.surfaceArea || ""}
                onChange={(e) => update("surfaceArea", Number(e.target.value))}
              />
              {difference("surfaceArea")}
            </div>

            <div className="space-y-2">
              <Label htmlFor="stuccoType">Stucco Type *</Label>
              <select id="stuccoType" value={quoteData.stuccoType} onChange={(event) => update("stuccoType", event.target.value)} className={selectClass}>
                <option value="">Select stucco type</option>
                <option value="traditional">Traditional Stucco</option>
                <option value="acrylic">Acrylic Stucco</option>
                <option value="synthetic">Synthetic Stucco (EIFS)</option>
                <option value="cement">Cement Stucco</option>
              </select>
              {difference("stuccoType")}
            </div>

          </div>
          <details className="space-y-4">
            <summary className="min-h-11 cursor-pointer py-2 font-medium">Refine your estimate</summary>
            <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="textureType">Texture Type</Label>
              <select id="textureType" value={quoteData.textureType} onChange={(event) => update("textureType", event.target.value)} className={selectClass}>
                <option value="">Select texture</option>
                <option value="smooth">Smooth</option>
                <option value="sand">Sand Finish</option>
                <option value="dash">Dash Finish</option>
                <option value="lace">Lace Texture</option>
                <option value="spanish-lace">Spanish Lace</option>
              </select>
              {difference("textureType")}
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallHeight">Wall Height</Label>
              <select id="wallHeight" value={quoteData.wallHeight} onChange={(event) => update("wallHeight", event.target.value)} className={selectClass}>
                <option value="">Select height</option>
                <option value="single-story">Single Story (8-10ft)</option>
                <option value="two-story">Two Story (16-20ft)</option>
                <option value="three-story">Three Story (24-30ft)</option>
              </select>
              {difference("wallHeight")}
            </div>

            <div className="space-y-2">
              <Label htmlFor="accessibility">Site Accessibility</Label>
              <select id="accessibility" value={quoteData.accessibility} onChange={(event) => update("accessibility", event.target.value)} className={selectClass}>
                <option value="">Select accessibility</option>
                <option value="easy">Easy Access</option>
                <option value="moderate">Moderate Access</option>
                <option value="difficult">Difficult Access</option>
              </select>
              {difference("accessibility")}
            </div>
          </div>

          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <h4 className="font-semibold text-foreground">Additional Services</h4>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={quoteData.includeRepairs}
                  onChange={(e) => update("includeRepairs", e.target.checked)}
                  className="rounded border-border"
                />
                <span className="text-foreground">Include surface repairs (+$3.50/sq ft)</span>
              </label>
              {difference("includeRepairs")}
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={quoteData.includePainting}
                  onChange={(e) => update("includePainting", e.target.checked)}
                  className="rounded border-border"
                />
                <span className="text-foreground">Include painting (+$2.75/sq ft)</span>
              </label>
              {difference("includePainting")}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="timeline">Project Timeline</Label>
            <select id="timeline" value={quoteData.timeline} onChange={(event) => update("timeline", event.target.value)} className={selectClass}>
              <option value="">Select timeline preference</option>
              <option value="flexible">Flexible (5% discount)</option>
              <option value="standard">Standard Timeline</option>
              <option value="rush">Rush Job (+25%)</option>
            </select>
              {difference("timeline")}
          </div>

          </details>

          <div className="flex flex-wrap gap-x-4">
          {state.undo && <button type="button" className="min-h-11 underline" onClick={() => setState((previous) => previous.undo ? { quoteData: previous.undo, field: null, delta: null, undo: null } : previous)}>Undo change</button>}
          <button type="button" className="min-h-11 underline" onClick={() => setState({ quoteData: initial, field: null, delta: null, undo: null })}>Reset calculator</button>
          </div>
        </div>
        <aside className="order-1 self-start pb-2 min-[900px]:order-2 [@media(min-width:900px)_and_(min-height:740px)]:sticky [@media(min-width:900px)_and_(min-height:740px)]:top-24">
          {showPreview ? <StuccoScene data={sceneData} /> : <div><div className="aspect-[16/9] rounded bg-[#e7ddcf] sm:aspect-[2/1]" /><div className="h-[3.25rem]" /></div>}
        </aside>
        <div className="sticky bottom-0 z-20 order-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t bg-background p-3 min-[900px]:col-span-2">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-sm text-muted-foreground">Preliminary estimate</p>
            <p className={total === null ? "text-sm" : "text-2xl font-semibold tabular-nums"}>{total === null ? "Select a project and material, and enter a positive area." : <><span className="sr-only">{currency.format(total)}</span><span aria-hidden="true">{currency.format(animatedTotal ?? total)}</span></>}</p>
            {field === "timeline" && delta !== null && <p className="text-sm">{differenceText(delta)}</p>}
          </div>
          <a href="tel:+18634479805" className="inline-flex min-h-11 items-center rounded bg-[#923e2b] px-4 text-white">Call for an estimate</a>
        </div>
      </div>
    </section>
  );
}

function differenceText(delta: number) {
  if (delta === 0) return "Timeline did not change the price.";
  return `Timeline ${delta > 0 ? "adds" : "subtracts"} ${currency.format(Math.abs(delta))}.`;
}

function useAnimatedTotal(total: number | null) {
  const [display, setDisplay] = useState(total);
  const current = useRef(total);
  useEffect(() => {
    const from = current.current;
    if (total === null || from === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = total;
      setDisplay(total);
      return;
    }
    let frame = 0;
    const start = performance.now();
    function tick(now: number) {
      const progress = Math.min(1, (now - start) / 280);
      const value = Math.round(from! + (total! - from!) * (1 - (1 - progress) ** 3));
      current.current = value;
      setDisplay(value);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [total]);
  return display;
}
