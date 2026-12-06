export interface QuoteData {
  projectType: string;
  surfaceArea: number;
  stuccoType: string;
  textureType: string;
  wallHeight: string;
  accessibility: string;
  includeRepairs: boolean;
  includePainting: boolean;
  timeline: string;
}

export function stuccoPrice(quoteData: QuoteData) {
  if (!quoteData.projectType || !quoteData.stuccoType || !Number.isFinite(quoteData.surfaceArea) || quoteData.surfaceArea <= 0) return null;
    let basePrice = 0;

    // Base pricing per square foot by project type
    switch (quoteData.projectType) {
      case "new-installation":
        basePrice = 8.50;
        break;
      case "repair":
        basePrice = 12.00;
        break;
      case "restoration":
        basePrice = 15.00;
        break;
      case "painting":
        basePrice = 4.50;
        break;
      default:
        basePrice = 8.50;
    }

    // Stucco type multipliers
    const stuccoMultipliers = {
      "traditional": 1.0,
      "acrylic": 1.2,
      "synthetic": 1.4,
      "cement": 0.9
    };

    // Texture type multipliers
    const textureMultipliers = {
      "smooth": 1.0,
      "sand": 1.1,
      "dash": 1.2,
      "lace": 1.3,
      "spanish-lace": 1.4
    };

    // Height multipliers
    const heightMultipliers = {
      "single-story": 1.0,
      "two-story": 1.3,
      "three-story": 1.6
    };

    // Accessibility multipliers
    const accessibilityMultipliers = {
      "easy": 1.0,
      "moderate": 1.2,
      "difficult": 1.5
    };

    let finalPrice = basePrice * quoteData.surfaceArea;

    // Apply multipliers
    if (quoteData.stuccoType && stuccoMultipliers[quoteData.stuccoType as keyof typeof stuccoMultipliers]) {
      finalPrice *= stuccoMultipliers[quoteData.stuccoType as keyof typeof stuccoMultipliers];
    }

    if (quoteData.textureType && textureMultipliers[quoteData.textureType as keyof typeof textureMultipliers]) {
      finalPrice *= textureMultipliers[quoteData.textureType as keyof typeof textureMultipliers];
    }

    if (quoteData.wallHeight && heightMultipliers[quoteData.wallHeight as keyof typeof heightMultipliers]) {
      finalPrice *= heightMultipliers[quoteData.wallHeight as keyof typeof heightMultipliers];
    }

    if (quoteData.accessibility && accessibilityMultipliers[quoteData.accessibility as keyof typeof accessibilityMultipliers]) {
      finalPrice *= accessibilityMultipliers[quoteData.accessibility as keyof typeof accessibilityMultipliers];
    }

    // Add-ons
    if (quoteData.includeRepairs) {
      finalPrice += quoteData.surfaceArea * 3.50;
    }

    if (quoteData.includePainting) {
      finalPrice += quoteData.surfaceArea * 2.75;
    }

    // Timeline adjustments
    if (quoteData.timeline === "rush") {
      finalPrice *= 1.25;
    } else if (quoteData.timeline === "flexible") {
      finalPrice *= 0.95;
    }

    const rounded = Math.round(finalPrice);
    return Number.isFinite(rounded) ? rounded : null;
}
