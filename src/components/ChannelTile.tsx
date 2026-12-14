import { t } from "../utils/i18n";
import { PlayIcon } from "./Icons";
import { SineWave } from "./SineWave";

export type Channel = "left" | "right";
type TileState = "idle" | "active" | "silent";

interface ChannelTileProps {
  channel: Channel;
  state: TileState;
  frequency: number;
  onPlay: (channel: Channel) => void;
}

const RING_COUNT = 6;

export const ChannelTile = ({ channel, state, frequency, onPlay }: ChannelTileProps) => {
  const active = state === "active";

  return (
    <button
      type="button"
      className="tile"
      data-channel={channel}
      data-state={state}
      onClick={() => onPlay(channel)}
    >
      {active && (
        <svg className="tile-rings" aria-hidden="true" focusable="false">
          {Array.from({ length: RING_COUNT }, (_, i) => (
            <circle key={i} className="tile-ring" cx={channel === "left" ? "100%" : "0"} cy="50%" />
          ))}
        </svg>
      )}

      <span className="tile-top">
        <span className="tile-label">
          <span className="tile-dot" aria-hidden="true" />
          <span className="mono">{t(channel === "left" ? "leftButton" : "rightButton")}</span>
        </span>
        {active && <span className="tile-live mono">{t("live")}</span>}
      </span>

      <span className="tile-letter" aria-hidden="true">
        {channel === "left" ? "L" : "R"}
      </span>

      <span className="tile-bottom">
        {active ? (
          <SineWave frequency={frequency} channel={channel} />
        ) : (
          <span className="tile-play" aria-hidden="true">
            <PlayIcon size={12} />
          </span>
        )}
      </span>
    </button>
  );
};
