import React from 'react';

interface HeatmapPoint {
  x: number;
  y: number;
  intensity: number;
}

const HeatmapOverlay: React.FC<{ points?: HeatmapPoint[] }> = ({ points = [] }) => {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-60 mix-blend-color-burn">
      {points?.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-xl animate-pulse"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.intensity * 40}px`,
            height: `${p.intensity * 40}px`,
            backgroundColor: p.intensity > 0.8 ? '#f59e0b' : p.intensity > 0.5 ? '#fbbf24' : '#fcd34d',
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </div>
  );
};

export default HeatmapOverlay;
