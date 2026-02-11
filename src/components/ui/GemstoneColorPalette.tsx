import React from "react";

/**
 * Gemstone Color Palette Reference
 * Used throughout Irisale for enhanced visual design
 *
 * Light Theme (Dark Gemstone Tones):
 * - Emerald: #06684a (primary)
 * - Sapphire: #0c3d77 (secondary)
 * - Amethyst: #5b2b5f (accent)
 * - Ruby: #8b1538 (accent)
 * - Topaz: #7a4f1f (accent)
 * - Jade: #1a5a52 (accent)
 * - Opal: #4a5757 (accent)
 *
 * Dark Theme (Light Gemstone Tones):
 * - Emerald: #52d8a5 (primary)
 * - Sapphire: #5ba3f5 (secondary)
 * - Amethyst: #d8a5ff (accent)
 * - Ruby: #ff6b8a (accent)
 * - Topaz: #ffd966 (accent)
 * - Jade: #4ee3c8 (accent)
 * - Opal: #b4d4d8 (accent)
 */

interface ColorBoxProps {
  name: string;
  lightTone: string;
  darkTone: string;
}

function ColorBox({ name, lightTone, darkTone }: ColorBoxProps) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-text text-sm uppercase tracking-wide">
        {name}
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {/* Light Mode */}
        <div className="space-y-1">
          <div
            className="h-20 rounded-lg border border-border shadow-sm"
            style={{ backgroundColor: lightTone }}
          />
          <p className="text-xs text-muted font-mono">{lightTone}</p>
          <p className="text-xs text-muted">Light Mode</p>
        </div>

        {/* Dark Mode */}
        <div className="space-y-1">
          <div
            className="h-20 rounded-lg border border-border shadow-sm"
            style={{ backgroundColor: darkTone }}
          />
          <p className="text-xs text-muted font-mono">{darkTone}</p>
          <p className="text-xs text-muted">Dark Mode</p>
        </div>
      </div>
    </div>
  );
}

export function GemstoneColorPalette() {
  const gemstones: ColorBoxProps[] = [
    {
      name: "Emerald (Primary)",
      lightTone: "#06684a",
      darkTone: "#52d8a5",
    },
    {
      name: "Sapphire (Secondary)",
      lightTone: "#0c3d77",
      darkTone: "#5ba3f5",
    },
    {
      name: "Amethyst",
      lightTone: "#5b2b5f",
      darkTone: "#d8a5ff",
    },
    {
      name: "Ruby",
      lightTone: "#8b1538",
      darkTone: "#ff6b8a",
    },
    {
      name: "Topaz",
      lightTone: "#7a4f1f",
      darkTone: "#ffd966",
    },
    {
      name: "Jade",
      lightTone: "#1a5a52",
      darkTone: "#4ee3c8",
    },
    {
      name: "Opal",
      lightTone: "#4a5757",
      darkTone: "#b4d4d8",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {gemstones.map((gemstone) => (
        <ColorBox key={gemstone.name} {...gemstone} />
      ))}
    </div>
  );
}
