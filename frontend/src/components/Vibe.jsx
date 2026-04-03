import React, { useState } from 'react';

const Vibe = ({ onSelect, recommendedVibeOrder }) => {
  const [selectedVibe, setSelectedVibe] = useState(null);

  const vibes = [
    { 
      emoji: "🔥", 
      label: "Hype", 
      sample: "Everyone's sleeping on this. Don't be that person.",
      description: "Fast cuts · Bold text · FOMO energy"
    },
    { 
      emoji: "🎬", 
      label: "Cinematic", 
      sample: "A story that India needed to see.",
      description: "Slow reveal · Dramatic score · Epic feel"
    },
    { 
      emoji: "💬", 
      label: "Conversational", 
      sample: "Okay but why is nobody talking about this??",
      description: "Friendly · Relatable · Like a recommendation"
    },
    { 
      emoji: "📚", 
      label: "Informative", 
      sample: "Here's why this is 2025's most underrated release.",
      description: "Structured · Credibility-first · Clear"
    }
  ];

  const handleTap = (vibe) => {
    setSelectedVibe(vibe.label);
    setTimeout(() => {
      onSelect(vibe);
    }, 400);
  };

  let displayVibes = [...vibes];
  if (recommendedVibeOrder && Array.isArray(recommendedVibeOrder)) {
    displayVibes.sort((a, b) => {
      const indexA = recommendedVibeOrder.indexOf(a.label);
      const indexB = recommendedVibeOrder.indexOf(b.label);
      if (indexA === -1) return 1;
      if (indexB === -1) return -1;
      return indexA - indexB;
    });
  }

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      width: '100%',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px' }}>Choose the vibe</h2>
      
      {displayVibes.map((v) => {
        const isSelected = selectedVibe === v.label;
        return (
          <div
            key={v.label}
            onClick={() => handleTap(v)}
            style={{
              width: '100%',
              background: isSelected ? '#1e3a5f15' : '#1a1a1a',
              border: isSelected ? '1.5px solid #2563eb' : '1.5px solid #2a2a2a',
              borderRadius: '14px',
              padding: '20px 24px',
              marginBottom: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.borderColor = '#404040'; }}
            onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.borderColor = '#2a2a2a'; }}
          >
            <div style={{ fontSize: '28px' }}>{v.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#fff' }}>{v.label}</div>
              <div style={{ fontSize: '14px', color: '#aaa', marginTop: '4px', fontStyle: 'italic' }}>
                "{v.sample}"
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginTop: '6px' }}>
                {v.description}
              </div>
            </div>
            <div style={{
              width: '24px',
              height: '24px',
              border: '2px solid #333',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isSelected ? '#2563eb' : 'transparent',
              borderColor: isSelected ? '#2563eb' : '#333'
            }}>
              {isSelected && <span style={{ color: 'white', fontSize: '14px' }}>✓</span>}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Vibe;
