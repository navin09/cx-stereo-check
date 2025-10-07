import { useState, useRef, useEffect } from "react";
import "./App.css";
import { Settings, type AppSettings } from "./components/Settings";
import { t } from "./utils/i18n";
import { LeftSpeakerIcon, RightSpeakerIcon } from "./components/SpeakerIcons";

// Detect system theme preference
const getSystemTheme = (): "light" | "dark" => {
  if (typeof window !== "undefined" && window.matchMedia) {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return "light";
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: getSystemTheme(),
  volume: 0.3,
  frequency: 440,
};

function App() {
  const [playing, setPlaying] = useState<"left" | "right" | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const pannerRef = useRef<StereoPannerNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Load settings from chrome.storage
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.sync.get(["settings"], (result) => {
        if (result.settings) {
          setSettings(result.settings);
        } else {
          // No saved settings, use system theme as default
          setSettings(DEFAULT_SETTINGS);
        }
      });
    }

    // Pre-create AudioContext to avoid initialization delay
    audioContextRef.current = new AudioContext();

    // Listen for system theme changes (only if user hasn't customized theme)
    const darkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleThemeChange = (e: MediaQueryListEvent) => {
      // Only auto-update if user hasn't saved custom settings
      if (typeof chrome !== "undefined" && chrome.storage) {
        chrome.storage.sync.get(["settings"], (result) => {
          if (!result.settings || !result.settings.theme) {
            setSettings((prev) => ({
              ...prev,
              theme: e.matches ? "dark" : "light",
            }));
          }
        });
      }
    };
    darkModeQuery.addEventListener("change", handleThemeChange);

    return () => {
      stopAudio();
      // Close AudioContext on unmount
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      darkModeQuery.removeEventListener("change", handleThemeChange);
    };
  }, []);

  const handleSettingsChange = (newSettings: AppSettings) => {
    setSettings(newSettings);
    // Save to chrome.storage
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.sync.set({ settings: newSettings });
    }
  };

  const playChannel = (channel: "left" | "right") => {
    stopAudio();

    const audioContext = audioContextRef.current;
    if (!audioContext) return;

    // Resume context if suspended (browser autoplay policy)
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const panner = audioContext.createStereoPanner();
    const gainNode = audioContext.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(
      settings.frequency,
      audioContext.currentTime
    );

    panner.pan.setValueAtTime(
      channel === "left" ? -1 : 1,
      audioContext.currentTime
    );
    gainNode.gain.setValueAtTime(settings.volume, audioContext.currentTime);

    oscillator.connect(panner);
    panner.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start();

    oscillatorRef.current = oscillator;
    pannerRef.current = panner;
    gainRef.current = gainNode;

    setPlaying(channel);
  };

  const stopAudio = () => {
    if (oscillatorRef.current) {
      oscillatorRef.current.stop();
      oscillatorRef.current = null;
    }
    // Don't close AudioContext - keep it alive for reuse
    pannerRef.current = null;
    gainRef.current = null;
    setPlaying(null);
  };

  if (showSettings) {
    return (
      <Settings
        onBack={() => setShowSettings(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
      />
    );
  }

  const themeClass = settings.theme === "dark" ? "dark" : "light";

  return (
    <div className={`app-container ${themeClass}`}>
      <div className="settings-header">
        <button
          onClick={() => setShowSettings(true)}
          className={`settings-button ${themeClass}`}
        >
          {t("settingsButton")}
        </button>
      </div>

      <h1>{t("appTitle")}</h1>
      <p className={`subtitle ${themeClass}`}>{t("subtitle")}</p>

      <div className="button-group">
        <button
          onClick={() => playChannel("left")}
          className={`channel-button ${themeClass} ${
            playing === "left" ? "active" : ""
          }`}
        >
          <LeftSpeakerIcon className="speaker-icon" />
          <span>{t("leftButton")}</span>
        </button>

        <button
          onClick={() => playChannel("right")}
          className={`channel-button ${themeClass} ${
            playing === "right" ? "active" : ""
          }`}
        >
          <span>{t("rightButton")}</span>
          <RightSpeakerIcon className="speaker-icon" />
        </button>
      </div>

      {playing && (
        <button onClick={stopAudio} className="stop-button">
          {t("stopButton")}
        </button>
      )}

      <p className={`status-text ${themeClass}`}>
        {playing ? t("statusPlaying", t(playing)) : t("statusIdle")}
      </p>
    </div>
  );
}

export default App;
