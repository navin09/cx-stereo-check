import { useState, useRef, useEffect } from "react";
import "./App.css";
import { Settings, type AppSettings } from "./components/Settings";
import { ChannelTile, type Channel } from "./components/ChannelTile";
import { SlidersIcon, VolumeIcon, WaveformIcon } from "./components/Icons";
import { t } from "./utils/i18n";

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
  const [playing, setPlaying] = useState<Channel | null>(null);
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

  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);

  const handleSettingsChange = (newSettings: AppSettings) => {
    setSettings(newSettings);
    // Save to chrome.storage
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.sync.set({ settings: newSettings });
    }
  };

  const playChannel = (channel: Channel) => {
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

  const tileState = (channel: Channel) =>
    playing === channel ? "active" : playing ? "silent" : "idle";
  const frequencyText = `${settings.frequency} Hz`;
  const volumeText = `${Math.round(settings.volume * 100)}%`;

  return (
    <main className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
          </span>
          <div>
            <h1 className="brand-title">{t("appTitle")}</h1>
            <p className="brand-subtitle">{t("subtitle")}</p>
          </div>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={() => setShowSettings(true)}
          aria-label={t("settingsButton")}
          title={t("settingsButton")}
        >
          <SlidersIcon />
        </button>
      </header>

      <div className="stage">
        {(["left", "right"] as const).map((channel) => (
          <ChannelTile
            key={channel}
            channel={channel}
            state={tileState(channel)}
            frequency={settings.frequency}
            onPlay={playChannel}
          />
        ))}
      </div>

      <footer className="app-footer" data-playing={playing ?? undefined}>
        <div className="status-row">
          <span className="status-dot" aria-hidden="true" />
          <p className="status-text" role="status">
            {playing ? t("statusPlaying", t(playing)) : t("statusIdle")}
          </p>
          {playing && (
            <span className="status-meta mono">
              {frequencyText} · {volumeText}
            </span>
          )}
        </div>

        {playing ? (
          <button type="button" className="stop-button" onClick={stopAudio}>
            <span className="stop-square" aria-hidden="true" />
            {t("stopButton")}
          </button>
        ) : (
          <div className="tone-chips">
            <span className="tone-chip">
              <WaveformIcon size={12} />
              <span className="sr-only">{t("frequencyLabel")}</span>
              <span className="mono">{frequencyText}</span>
            </span>
            <span className="tone-chip">
              <VolumeIcon size={12} level={settings.volume} />
              <span className="sr-only">{t("volumeLabel")}</span>
              <span className="mono">{volumeText}</span>
            </span>
          </div>
        )}
      </footer>
    </main>
  );
}

export default App;
