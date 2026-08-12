import { SampleCrop } from "../types";

// SVG Data URIs representing crop problems for instant demo testing
const createLeafSVG = (type: "blast" | "blight" | "armyworm" | "healthy") => {
  let innerGraphic = "";
  if (type === "blast") {
    // Rice leaf with spindle-shaped brown lesions
    innerGraphic = `
      <path d="M 100 20 Q 180 100 130 280 Q 90 200 100 20" fill="#4d7c0f" stroke="#15803d" stroke-width="3"/>
      <path d="M 115 40 Q 125 150 115 260" stroke="#a3e635" stroke-width="2" fill="none"/>
      <!-- Spindle lesions -->
      <ellipse cx="120" cy="90" rx="12" ry="24" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="120" cy="90" rx="6" ry="14" fill="#fef3c7"/>
      <ellipse cx="110" cy="160" rx="10" ry="20" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="110" cy="160" rx="5" ry="10" fill="#fef3c7"/>
      <ellipse cx="125" cy="210" rx="14" ry="28" fill="#78350f" stroke="#f59e0b" stroke-width="2"/>
      <ellipse cx="125" cy="210" rx="7" ry="15" fill="#fef3c7"/>
    `;
  } else if (type === "blight") {
    // Tomato leaf with late blight water-soaked dark patches
    innerGraphic = `
      <path d="M 100 30 C 160 50 180 120 150 180 C 130 220 160 260 100 280 C 40 260 70 220 50 180 C 20 120 40 50 100 30 Z" fill="#15803d"/>
      <path d="M 100 30 L 100 270" stroke="#a3e635" stroke-width="3"/>
      <!-- Blight patches -->
      <path d="M 110 80 Q 160 90 140 140 Q 110 130 110 80 Z" fill="#292524" opacity="0.85"/>
      <circle cx="130" cy="110" r="15" fill="#78350f"/>
      <path d="M 50 150 Q 80 140 90 190 Q 50 200 50 150 Z" fill="#292524" opacity="0.85"/>
      <circle cx="65" cy="170" r="12" fill="#78350f"/>
    `;
  } else if (type === "armyworm") {
    // Maize leaf with ragged eaten holes
    innerGraphic = `
      <path d="M 60 20 Q 140 30 150 280 Q 80 270 60 20 Z" fill="#16a34a"/>
      <path d="M 100 25 L 105 275" stroke="#bef264" stroke-width="4"/>
      <!-- Eaten holes and frass -->
      <path d="M 80 80 C 100 70 120 85 110 110 C 90 120 75 100 80 80 Z" fill="#fef08a"/>
      <circle cx="95" cy="95" r="12" fill="#ffffff"/>
      <circle cx="90" cy="180" r="8" fill="#ffffff"/>
      <circle cx="120" cy="200" r="14" fill="#ffffff"/>
      <ellipse cx="105" cy="140" rx="15" ry="8" fill="#713f12"/>
    `;
  } else {
    // Healthy citrus leaf
    innerGraphic = `
      <path d="M 100 20 Q 180 120 100 280 Q 20 120 100 20 Z" fill="#15803d"/>
      <path d="M 100 20 L 100 280" stroke="#bef264" stroke-width="3"/>
      <path d="M 100 80 Q 130 60 150 70" stroke="#a3e635" stroke-width="2" fill="none"/>
      <path d="M 100 130 Q 140 110 160 125" stroke="#a3e635" stroke-width="2" fill="none"/>
      <path d="M 100 180 Q 130 165 155 180" stroke="#a3e635" stroke-width="2" fill="none"/>
      <path d="M 100 80 Q 70 60 50 70" stroke="#a3e635" stroke-width="2" fill="none"/>
      <path d="M 100 130 Q 60 110 40 125" stroke="#a3e635" stroke-width="2" fill="none"/>
      <path d="M 100 180 Q 70 165 45 180" stroke="#a3e635" stroke-width="2" fill="none"/>
      <circle cx="120" cy="100" r="25" fill="#ffffff" opacity="0.15"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" width="100%" height="100%">
    <rect width="200" height="300" fill="#f0fdf4"/>
    <g transform="translate(0, 0)">
      ${innerGraphic}
    </g>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const SAMPLE_CROPS: SampleCrop[] = [
  {
    id: "rice-blast",
    name: "धानको मरुवा रोग (Rice Blast)",
    cropType: "धान (Rice)",
    description: "धानको पातमा आँखा वा डुङ्गा आकारका खैरा दागहरू",
    imageUrl: createLeafSVG("blast"),
    notes: "धानको पातमा आँखा आकारका खैरा थोप्लाहरू देखिएका छन्।"
  },
  {
    id: "tomato-blight",
    name: "टमाटरको डढुवा (Tomato Late Blight)",
    cropType: "टमाटर (Tomato)",
    description: "पात र फलमा अगाडि र पछाडि डढेजस्ता काला-खैरा धब्बाहरू",
    imageUrl: createLeafSVG("blight"),
    notes: "पातका किनारमा भिजेजस्ता डढेका धब्बाहरू छन्।"
  },
  {
    id: "maize-armyworm",
    name: "मकैको फौजी किरा (Fall Armyworm)",
    cropType: "मकै (Maize)",
    description: "मकैको गुभो र पातमा प्वाल पारेर गुभो खाएको",
    imageUrl: createLeafSVG("armyworm"),
    notes: "मकैको गुभोभित्र प्वाल परेको छ र हिलो जस्तो किराको दिसा देखिएको छ।"
  },
  {
    id: "citrus-healthy",
    name: "स्वस्थ कागती/सुन्तला (Healthy Citrus)",
    cropType: "सुन्तला/कागती (Citrus)",
    description: "चम्किलो हरियो पात, कुनै दाग वा किरा नदेखिएको",
    imageUrl: createLeafSVG("healthy"),
    notes: "पात हरियो छ, कुनै दाग छैन।"
  }
];
