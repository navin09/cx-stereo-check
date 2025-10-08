interface SpeakerIconProps {
  className?: string;
}

// Left speaker icon - pointing left (mirrored)
export const LeftSpeakerIcon = ({ className }: SpeakerIconProps) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Speaker cone pointing left (flipped) */}
    <path
      d="M13 5L18 9H22V15H18L13 19V5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.3"
    />
    {/* Sound waves on the left */}
    <path
      d="M8.46 8.46C7.5226 9.39764 6.9961 10.6692 6.9961 11.995C6.9961 13.3208 7.5226 14.5924 8.46 15.53"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Right speaker icon - pointing right
export const RightSpeakerIcon = ({ className }: SpeakerIconProps) => (
  <svg
    className={className}
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Speaker cone pointing right */}
    <path
      d="M11 5L6 9H2V15H6L11 19V5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.3"
    />
    {/* Sound waves on the right */}
    <path
      d="M15.54 8.46C16.4774 9.39764 17.0039 10.6692 17.0039 11.995C17.0039 13.3208 16.4774 14.5924 15.54 15.53"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
