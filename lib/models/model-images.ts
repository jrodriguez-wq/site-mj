/**
 * Rutas de imágenes optimizadas para cada modelo
 * Formato estándar: [modelo]-[interior/exterior]-[numero].webp
 * Las imágenes están organizadas en subcarpetas: interior/ y exterior/
 */

import { getCloudinaryImageUrl } from "@/lib/cloudinary";

// Imágenes principales (hero) para cada modelo – desde Cloudinary
export const MODEL_MAIN_IMAGES: Record<string, string> = {
  louisiana: getCloudinaryImageUrl("/img/hero/1w5a1489-e5.webp"),
  viana: getCloudinaryImageUrl("/img/hero/1w5a0814-1.webp"),
  delanie: getCloudinaryImageUrl("/img/hero/1w5a1456-e5.webp"),
  aurora: getCloudinaryImageUrl("/img/hero/aurora.webp"),
  langdon: getCloudinaryImageUrl("/img/hero/1w5a1505-e5.webp"),
  emelia: getCloudinaryImageUrl("/img/hero/1w5a0754-e4.webp"),
  duplex: getCloudinaryImageUrl("/modelos-optimized/duplex/interior/duplex-interior-01.webp"),
};

// Imágenes de interior para cada modelo
export const MODEL_INTERIOR_IMAGES: Record<string, string[]> = {
  louisiana: [
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-11.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-12.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-13.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-14.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-15.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-16.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-17.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-18.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-19.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-20.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-21.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-23.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-24.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-26.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-27.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/interior/louisiana-interior-28.webp`),
  ],
  viana: [
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-13.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-14.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-15.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-16.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-17.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-18.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/interior/viana-interior-19.webp`),
  ],
  delanie: [
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-11.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-12.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-13.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-14.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-15.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-16.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-17.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-18.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-19.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-20.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-21.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-22.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/interior/delanie-interior-23.webp`),
  ],
  aurora: [
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-11.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-12.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/interior/aurora-interior-13.webp`),
  ],
  langdon: [
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-11.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-12.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-13.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-14.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-15.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-16.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-17.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-18.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-19.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-20.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-21.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-22.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-23.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-24.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-25.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-26.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-27.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-28.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-29.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/interior/langdon-interior-30.webp`),
  ],
  emelia: [
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-11.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-12.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-13.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-14.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-15.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-16.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-17.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-18.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-19.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-20.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-21.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-22.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-23.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-24.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-25.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-26.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-27.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-28.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-29.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-30.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-31.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-32.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-33.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-34.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/interior/emelia-interior-35.webp`),
  ],
  duplex: [
    getCloudinaryImageUrl(`/modelos-optimized/duplex/interior/duplex-interior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/duplex/interior/duplex-interior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/duplex/interior/duplex-interior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/duplex/interior/duplex-interior-04.webp`),
  ],
};

// Imágenes de exterior para cada modelo
export const MODEL_EXTERIOR_IMAGES: Record<string, string[]> = {
  louisiana: [
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/exterior/louisiana-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/exterior/louisiana-exterior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/exterior/louisiana-exterior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/exterior/louisiana-exterior-04.webp`),
  ],
  viana: [
    getCloudinaryImageUrl(`/modelos-optimized/viana/exterior/viana-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/exterior/viana-exterior-02.webp`),
  ],
  delanie: [
    getCloudinaryImageUrl(`/modelos-optimized/delanie/exterior/delanie-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/exterior/delanie-exterior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/exterior/delanie-exterior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/exterior/delanie-exterior-04.webp`),
  ],
  aurora: [
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-10.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/exterior/aurora-exterior-11.webp`),
  ],
  langdon: [
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-07.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-08.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-09.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/exterior/langdon-exterior-10.webp`),
  ],
  emelia: [
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/exterior/emelia-exterior-06.webp`),
  ],
  duplex: [
    getCloudinaryImageUrl(`/modelos-optimized/duplex/exterior/duplex-exterior-01.webp`),
  ],
};


/**
 * Obtiene solo las imágenes amobladas de un modelo
 */
export const getModelAmoImages = (modelKey: string): string[] => {
  return MODEL_AMO_IMAGES[modelKey.toLowerCase()] || [];
};

/**
 * Obtiene todas las imágenes de un modelo (principal + interior + exterior)
 */
export const getModelImages = (modelKey: string): string[] => {
  const key = modelKey.toLowerCase();
  const mainImage = MODEL_MAIN_IMAGES[key];
  const interiorImages = MODEL_INTERIOR_IMAGES[key] || [];
  const exteriorImages = MODEL_EXTERIOR_IMAGES[key] || [];

  // Retornar: principal primero, luego interior, luego exterior
  return [mainImage, ...interiorImages, ...exteriorImages].filter(Boolean);
};

/**
 * Obtiene solo las imágenes de interior de un modelo
 */
export const getModelInteriorImages = (modelKey: string): string[] => {
  return MODEL_INTERIOR_IMAGES[modelKey.toLowerCase()] || [];
};

/**
 * Obtiene solo las imágenes de exterior de un modelo
 */
export const getModelExteriorImages = (modelKey: string): string[] => {
  return MODEL_EXTERIOR_IMAGES[modelKey.toLowerCase()] || [];
};

export const getModelMainImage = (modelKey: string): string => {
  return MODEL_MAIN_IMAGES[modelKey.toLowerCase()] || getCloudinaryImageUrl("/recursos/shutterstock-1065297917.webp");
};

/** Pieza oficial: fachada + plano 3D amoblado. Se muestra entera, sin recorte. */
export interface ModelSheet {
  src: string;
  width: number;
  height: number;
}

export const MODEL_SHEETS: Record<string, ModelSheet> = {
  aurora: { src: "/models/sheets/aurora.jpg", width: 801, height: 1110 },
  delanie: { src: "/models/sheets/delanie.jpg", width: 1201, height: 801 },
  emelia: { src: "/models/sheets/emelia.jpg", width: 800, height: 1109 },
  langdon: { src: "/models/sheets/langdon.jpg", width: 801, height: 1109 },
  louisiana: { src: "/models/sheets/louisiana.jpg", width: 801, height: 1110 },
  viana: { src: "/models/sheets/viana.jpg", width: 1201, height: 801 },
};

export const getModelSheet = (modelKey: string): ModelSheet | null => {
  return MODEL_SHEETS[modelKey.toLowerCase()] ?? null;
};

/** Plano arquitectónico 2D original del modelo. */
export const MODEL_PLANS_2D: Record<string, ModelSheet> = {
  aurora: { src: "/models/plans/aurora.webp", width: 1676, height: 2400 },
  delanie: { src: "/models/plans/delanie.webp", width: 1594, height: 2400 },
  duplex: { src: "/models/plans/duplex.webp", width: 2366, height: 2400 },
  emelia: { src: "/models/plans/emelia.webp", width: 1867, height: 2400 },
  langdon: { src: "/models/plans/langdon.webp", width: 2248, height: 2400 },
  louisiana: { src: "/models/plans/louisiana.webp", width: 2400, height: 2124 },
  viana: { src: "/models/plans/viana.webp", width: 2346, height: 2400 },
};

export const getModelPlan2D = (modelKey: string): ModelSheet | null => {
  return MODEL_PLANS_2D[modelKey.toLowerCase()] ?? null;
};

/**
 * Obtiene la ruta del plano optimizado para un modelo
 */
export const getModelFloorplan = (modelKey: string): string | null => {
  const floorplanPath = `/modelos-optimized/planos/${modelKey.toLowerCase()}-floorplan.webp`;
  return getCloudinaryImageUrl(floorplanPath);
};

// Imágenes amobladas para cada modelo
export const MODEL_AMO_IMAGES: Record<string, string[]> = {
  louisiana: [
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/amo/louisiana-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/amo/louisiana-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/amo/louisiana-amo-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/amo/louisiana-amo-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/louisiana/amo/louisiana-amo-05.webp`),
  ],
  viana: [
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-06.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/viana/amo/viana-amo-07.webp`),
  ],
  delanie: [
    getCloudinaryImageUrl(`/modelos-optimized/delanie/amo/delanie-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/amo/delanie-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/amo/delanie-amo-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/delanie/amo/delanie-amo-04.webp`),
  ],
  aurora: [
    getCloudinaryImageUrl(`/modelos-optimized/aurora/amo/aurora-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/amo/aurora-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/aurora/amo/aurora-amo-03.webp`),
  ],
  langdon: [
    getCloudinaryImageUrl(`/modelos-optimized/langdon/amo/langdon-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/amo/langdon-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/amo/langdon-amo-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/langdon/amo/langdon-amo-04.webp`),
  ],
  emelia: [
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-03.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-04.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-05.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/emelia/amo/emelia-amo-06.webp`),
  ],
  duplex: [
    getCloudinaryImageUrl(`/modelos-optimized/duplex/amo/duplex-amo-01.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/duplex/amo/duplex-amo-02.webp`),
    getCloudinaryImageUrl(`/modelos-optimized/duplex/amo/duplex-amo-03.webp`),
  ],
};
