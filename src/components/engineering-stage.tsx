"use client";

import { useEffect, useRef, useState } from "react";
import type { RobotScene } from "@/components/robot/scene";
import { STEPS } from "@/components/robot/steps";
import { TuningScale } from "@/components/tuning-scale";

const INTRO_SECONDS = 3;

/** 3D machine behind the page copy, driven by the scale at the bottom. */
export function EngineeringStage({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const scene = useRef<RobotScene | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const [touring, setTouring] = useState(true);
  const stepRef = useRef(step);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/components/robot/scene")
      .then(({ createRobotScene }) => {
        if (cancelled || !container.current) return;
        scene.current = createRobotScene(container.current, reduced);
        if (stepRef.current !== null) scene.current.setState(STEPS[stepRef.current].id);
      })
      .catch((error: unknown) => {
        // Without WebGL the page still works: only the 3D model is missing.
        console.warn("3D view unavailable", error);
      });
    return () => {
      cancelled = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    stepRef.current = step;
    if (step !== null) scene.current?.setState(STEPS[step].id);
  }, [step]);

  // Walk through the stages until the visitor picks one.
  useEffect(() => {
    if (!touring) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const seconds = step === null ? INTRO_SECONDS : STEPS[step].seconds;
    const timer = window.setTimeout(() => {
      setStep(step === null ? 0 : (step + 1) % STEPS.length);
    }, seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [step, touring]);

  return (
    <div className="relative isolate flex min-h-svh flex-col overflow-hidden">
      <div ref={container} aria-hidden="true" className="absolute inset-x-0 top-0 bottom-20 -z-10" />
      {children}
      <TuningScale
        active={step}
        onSelect={(index) => {
          setTouring(false);
          setStep(index);
        }}
      />
    </div>
  );
}
