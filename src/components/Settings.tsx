import { useState, useEffect } from "react";
import { t } from "../utils/i18n";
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

  const themeClass = localSettings.theme === "dark" ? "dark" : "light";

  return (
    <div className={`settings-container ${themeClass}`}>
      <button onClick={onBack} className={`back-button ${themeClass}`}>
        {t("backButton")}
      </button>

      <h1>{t("settingsTitle")}</h1>

      <div className="setting-group">
        <label className={`setting-label ${themeClass}`}>
          {t("themeLabel")}
        </label>
        <div className="theme-buttons">
          <button
            onClick={() => handleChange("theme", "light")}
            className={`theme-button ${themeClass} ${localSettings.theme === "light" ? "active" : ""}`}
          >
            {t("themeLight")}
          </button>
          <button
            onClick={() => handleChange("theme", "dark")}
            className={`theme-button ${themeClass} ${localSettings.theme === "dark" ? "active" : ""}`}
          >
            {t("themeDark")}
          </button>
        </div>
      </div>

      <div className="setting-group">
        <label className={`setting-label ${themeClass}`}>
          {t("volumeLabel")}: {Math.round(localSettings.volume * 100)}%
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={localSettings.volume * 100}
          onChange={(e) => handleChange("volume", Number(e.target.value) / 100)}
          className="slider"
        />
      </div>

      <div className="setting-group">
        <label className={`setting-label ${themeClass}`}>
          {t("frequencyLabel")}: {localSettings.frequency} Hz
        </label>
        <input
          type="range"
          min="200"
          max="2000"
          step="10"
          value={localSettings.frequency}
          onChange={(e) => handleChange("frequency", Number(e.target.value))}
          className="slider"
        />
        <div className={`range-labels ${themeClass}`}>
          <span>200 Hz</span>
          <span>2000 Hz</span>
        </div>
      </div>
    </div>
  );
};
