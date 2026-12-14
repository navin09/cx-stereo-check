import { useState, useEffect, type CSSProperties } from "react";
import { t } from "../utils/i18n";
import { ArrowLeftIcon, MoonIcon, SunIcon, VolumeIcon, VolumeMinIcon } from "./Icons";
import "./Settings.css";

interface SettingsProps {
  onBack: () => void;
  settings: AppSettings;
  onSettingsChange: (settings: AppSettings) => void;
}

export interface AppSettings {
  theme: "light" | "dark";
  volume: number;
  frequency: number;
}

const FREQ_MIN = 200;
const FREQ_MAX = 2000;
const TICKS = 19;

const sliderStyle = (value: number, min: number, max: number) =>
  ({ "--slider-progress": (value - min) / (max - min) }) as CSSProperties;

export const Settings = ({
  onBack,
  settings,
  onSettingsChange,
}: SettingsProps) => {
  const [localSettings, setLocalSettings] = useState<AppSettings>(settings);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleChange = (key: keyof AppSettings, value: string | number) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const volumePercent = Math.round(localSettings.volume * 100);
  const frequencyText = `${localSettings.frequency} Hz`;

  return (
    <main className="settings">
      <header className="settings-header">
        <button
          type="button"
          className="icon-button"
          onClick={onBack}
          aria-label={t("backButton")}
          title={t("backButton")}
        >
          <ArrowLeftIcon />
        </button>
        <h1 className="settings-title">{t("settingsTitle")}</h1>
      </header>

      <div className="settings-card">
        <div className="settings-row settings-theme">
          <span className="settings-label" id="theme-label">
            {t("themeLabel")}
          </span>
          <div className="segmented" role="radiogroup" aria-labelledby="theme-label">
            {(["light", "dark"] as const).map((theme) => (
              <label key={theme} className="segmented-option">
                <input
                  type="radio"
                  name="theme"
                  value={theme}
                  checked={localSettings.theme === theme}
                  onChange={() => handleChange("theme", theme)}
                />
                <span className="segmented-face">
                  {theme === "light" ? <SunIcon size={13} /> : <MoonIcon size={13} />}
                  {t(theme === "light" ? "themeLight" : "themeDark")}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="settings-row settings-slider-row">
          <div className="settings-slider-head">
            <label className="settings-label" htmlFor="volume">
              {t("volumeLabel")}
            </label>
            <output className="settings-value mono" htmlFor="volume">
              {volumePercent}%
            </output>
          </div>
          <div className="volume-slider">
            <VolumeMinIcon size={14} />
            <input
              id="volume"
              type="range"
              className="slider"
              min="0"
              max="100"
              value={volumePercent}
              aria-valuetext={`${volumePercent}%`}
              style={sliderStyle(volumePercent, 0, 100)}
              onChange={(e) => handleChange("volume", Number(e.target.value) / 100)}
            />
            <VolumeIcon size={14} level={1} />
          </div>
        </div>

        <div className="settings-row settings-slider-row">
          <div className="settings-slider-head">
            <label className="settings-label" htmlFor="frequency">
              {t("frequencyLabel")}
            </label>
            <output className="settings-value mono" htmlFor="frequency">
              {frequencyText}
            </output>
          </div>
          <div className="frequency-slider">
            <input
              id="frequency"
              type="range"
              className="slider"
              min={FREQ_MIN}
              max={FREQ_MAX}
              step="10"
              value={localSettings.frequency}
              aria-valuetext={frequencyText}
              style={sliderStyle(localSettings.frequency, FREQ_MIN, FREQ_MAX)}
              onChange={(e) => handleChange("frequency", Number(e.target.value))}
            />
            <div className="slider-ticks" aria-hidden="true">
              {Array.from({ length: TICKS }, (_, i) => (
                <span key={i} className={i % 3 === 0 ? "major" : undefined} />
              ))}
            </div>
            <div className="slider-range mono" aria-hidden="true">
              <span>{FREQ_MIN} Hz</span>
              <span>{FREQ_MAX} Hz</span>
            </div>
          </div>
        </div>
      </div>

      <p className="settings-note">{t("savedAutomatically")}</p>
    </main>
  );
};
