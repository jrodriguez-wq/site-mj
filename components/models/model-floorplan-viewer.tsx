"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogOverlay, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { getCopy } from "@/lib/constants/copy";
import type { ModelSheet } from "@/lib/models/model-images";
import type { ModelData } from "@/types/model";
import { FloorplanMeasures } from "./floorplan-measures";

const ZOOM_LEVELS = [1, 1.75, 2.5, 4];

type PlanView = "2d" | "3d";

interface ModelFloorplanViewerProps {
  name: string;
  plan2d: ModelSheet | null;
  sheet: ModelSheet | null;
  measures?: NonNullable<ModelData["sections"]["floorplan"]>["measures"];
  garageLabel: string;
}

export const ModelFloorplanViewer = ({ name, plan2d, sheet, measures, garageLabel }: ModelFloorplanViewerProps) => {
  const [view, setView] = useState<PlanView>(plan2d ? "2d" : "3d");
  const [open, setOpen] = useState(false);

  const image = view === "2d" ? plan2d : sheet;

  if (!image) {
    return (
      <p className="rounded-xl border-2 p-6 text-center text-sm sm:text-base text-muted-foreground">
        {getCopy("homeModels.modelPage.floorplanComingSoon")}
      </p>
    );
  }

  const ratio = image.width / image.height;
  const alt =
    view === "2d"
      ? `${name} 2D architectural floor plan`
      : `${name} front elevation and furnished 3D floor plan`;

  return (
    <div>
      {plan2d && sheet && (
        <div role="group" aria-label="Floor plan view" className="mb-4 inline-flex rounded-xl border bg-muted/50 p-1">
          {(["2d", "3d"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={cn(
                "min-h-11 cursor-pointer rounded-lg px-5 text-sm sm:text-base font-semibold transition-colors",
                view === option
                  ? "bg-background text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {option === "2d" ? "2D plan" : "3D view"}
            </button>
          ))}
        </div>
      )}

      <div className={cn("grid gap-4 lg:gap-6", measures && "lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start")}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Enlarge the ${alt}`}
          className="block w-full min-w-0 cursor-zoom-in rounded-xl border-2 bg-white p-2 sm:p-4"
        >
          <span
            className="relative mx-auto block"
            style={{ width: `min(100%, calc(85vh * ${ratio}))`, aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              key={image.src}
              src={image.src}
              alt={alt}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </span>
          <span className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold text-primary">
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
            {getCopy("homeModels.modelPage.expandFloorplan")}
          </span>
        </button>

        {measures && (
          <FloorplanMeasures
            livingArea={measures.unit1?.livingArea ?? measures.livingArea}
            entry={measures.unit1?.entry ?? measures.entry}
            garage={measures.unit1?.garage ?? measures.garage}
            garageLabel={measures.unit1 ? "1-Car Garage" : garageLabel}
            unitTotal={measures.unit1?.total}
            lanai={measures.lanai}
            totalArea={measures.totalArea}
            className="relative md:static md:w-full shadow-none"
          />
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          customOverlay={<DialogOverlay className="z-[120]" />}
          aria-describedby={undefined}
          className="inset-0 z-[121] flex h-dvh max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-none border-0 bg-white p-0 text-slate-900 sm:max-w-none"
        >
          <ZoomablePlan image={image} alt={alt} title={`${name} ${view === "2d" ? "2D plan" : "3D view"}`} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

const ZoomablePlan = ({ image, alt, title }: { image: ModelSheet; alt: string; title: string }) => {
  const [level, setLevel] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Punto del plano (0 a 1) que debe quedar centrado tras cambiar el zoom
  const focusRef = useRef({ x: 0.5, y: 0.5 });

  const zoom = ZOOM_LEVELS[level];
  const isMax = level === ZOOM_LEVELS.length - 1;

  useLayoutEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    box.scrollLeft = focusRef.current.x * box.scrollWidth - box.clientWidth / 2;
    box.scrollTop = focusRef.current.y * box.scrollHeight - box.clientHeight / 2;
  }, [level]);

  const zoomTo = (next: number) => {
    const box = scrollRef.current;
    if (box) {
      focusRef.current = {
        x: (box.scrollLeft + box.clientWidth / 2) / box.scrollWidth,
        y: (box.scrollTop + box.clientHeight / 2) / box.scrollHeight,
      };
    }
    setLevel(next);
  };

  const handlePlanClick = (event: React.MouseEvent<HTMLImageElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    focusRef.current = {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    };
    setLevel(level === 0 ? 2 : 0);
  };

  const controlClass =
    "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-300 bg-white text-slate-900 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <>
      <div className="flex shrink-0 items-center gap-2 border-b border-slate-200 px-4 py-2">
        <DialogTitle className="min-w-0 flex-1 truncate text-base">{title}</DialogTitle>
        <button type="button" aria-label="Zoom out" className={controlClass} disabled={level === 0} onClick={() => zoomTo(level - 1)}>
          <ZoomOut className="h-5 w-5" />
        </button>
        <button type="button" aria-label="Zoom in" className={controlClass} disabled={isMax} onClick={() => zoomTo(level + 1)}>
          <ZoomIn className="h-5 w-5" />
        </button>
        <DialogClose aria-label="Close floor plan" className={controlClass}>
          <X className="h-5 w-5" />
        </DialogClose>
      </div>

      <div ref={scrollRef} className="flex min-h-0 flex-1 overflow-auto overscroll-contain">
        {/* Sin optimizador: el archivo ya es liviano y al ampliar se necesita la resolución completa */}
        <Image
          src={image.src}
          alt={`${alt}, enlarged`}
          width={image.width}
          height={image.height}
          unoptimized
          onClick={handlePlanClick}
          className={cn("m-auto h-auto max-w-none shrink-0", level === 0 ? "cursor-zoom-in" : "cursor-zoom-out")}
          style={{ width: `calc(min(100vw - 1rem, (100dvh - 5rem) * ${image.width / image.height}) * ${zoom})` }}
        />
      </div>
    </>
  );
};
