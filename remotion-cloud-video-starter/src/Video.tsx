import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

const SceneOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
      }}
    >
      <div
        style={{
          opacity,
          transform: `scale(${scale})`,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: '#38bdf8',
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 24,
            fontFamily: 'sans-serif',
          }}
        >
          Scene 01 // Hook
        </div>
        <h1
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.1,
            margin: 0,
            fontFamily: 'sans-serif',
          }}
        >
          YOUR MAIN HEADLINE HERE
        </h1>
      </div>
    </AbsoluteFill>
  );
};

const SceneTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    'First Key Point or Feature',
    'Second Dynamic Highlight',
    'Third Engaging Takeaway',
  ];

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #111827 0%, #064e3b 100%)',
        justifyContent: 'center',
        padding: 80,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          fontSize: 38,
          fontWeight: 700,
          color: '#34d399',
          letterSpacing: 4,
          textTransform: 'uppercase',
          marginBottom: 40,
        }}
      >
        Scene 02 // Breakdown
      </div>

      {items.map((text, index) => {
        const delay = index * 18;
        const slideX = spring({
          frame: frame - delay,
          fps,
          config: { damping: 14 },
        });
        const opacity = interpolate(frame - delay, [0, 12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return (
          <div
            key={index}
            style={{
              opacity,
              transform: `translateX(${(1 - slideX) * -120}px)`,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderLeft: '10px solid #34d399',
              padding: '36px 40px',
              borderRadius: 16,
              marginBottom: 32,
              fontSize: 52,
              fontWeight: 700,
              color: '#f8fafc',
            }}
          >
            {text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const SceneThree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 120 },
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #31102f 0%, #090d16 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 60,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          transform: `scale(${pop})`,
          textAlign: 'center',
        }}
      >
        <h2
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: '#ffffff',
            marginBottom: 40,
          }}
        >
          READY TO LAUNCH?
        </h2>
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#f43f5e',
            color: '#ffffff',
            fontSize: 48,
            fontWeight: 800,
            padding: '28px 64px',
            borderRadius: 999,
            boxShadow: '0 20px 50px rgba(244, 63, 94, 0.45)',
          }}
        >
          FOLLOW FOR MORE
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {/* Scene 1: 0s to 4s (frames 0 - 120) */}
      <Sequence from={0} durationInFrames={120}>
        <SceneOne />
      </Sequence>

      {/* Scene 2: 4s to 8s (frames 120 - 240) */}
      <Sequence from={120} durationInFrames={120}>
        <SceneTwo />
      </Sequence>

      {/* Scene 3: 8s to 12s (frames 240 - 360) */}
      <Sequence from={240} durationInFrames={120}>
        <SceneThree />
      </Sequence>
    </AbsoluteFill>
  );
};
