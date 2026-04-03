import React, { useState } from 'react';

const Disambiguation = ({ options = [], isTypePicker = false, onSelect, entity = '' }) => {
  const [selectedId, setSelectedId] = useState(null);

  const typePickerOptions = [
    { label: 'Person', type: 'Person', emoji: '🧑', description: 'A singer, actor, athlete, etc.' },
    { label: 'Place', type: 'Place', emoji: '📍', description: 'A city, landmark, or region' },
    { label: 'Film/Show', type: 'Film', emoji: '🎬', description: 'A movie, series, or documentary' },
    { label: 'Something else', type: 'Concept', emoji: '⚙️', description: 'A brand, event, or product' }
  ];

  const currentOptions = isTypePicker ? typePickerOptions : options;

  const handleTap = (option) => {
    setSelectedId(option.label);
    setTimeout(() => {
      onSelect(option);
    }, 300);
  };

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      width: '100%',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '8px' }}>
        {isTypePicker 
          ? "Help us understand your subject" 
          : `We found multiple things called '${entity}'`}
      </h2>
      <p style={{ fontSize: '15px', color: '#888', marginBottom: '32px' }}>
        {isTypePicker 
          ? `We couldn't find '${entity}' — what kind of thing is it?` 
          : "Which one is your video about?"}
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '16px',
        width: '100%'
      }}>
        {currentOptions.map((opt) => {
          const isSelected = selectedId === opt.label;
          return (
            <div
              key={opt.label}
              onClick={() => handleTap(opt)}
              style={{
                background: isSelected ? '#1e3a5f' : '#1a1a1a',
                border: isSelected ? '1.5px solid #2563eb' : '1.5px solid #2a2a2a',
                borderRadius: '14px',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                ...(isSelected ? {} : {
                  ':hover': {
                    borderColor: '#2563eb',
                    background: '#1e3a5f20'
                  }
                })
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = '#2563eb';
                  e.currentTarget.style.background = '#1e3a5f20';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = '#2a2a2a';
                  e.currentTarget.style.background = '#1a1a1a';
                }
              }}
            >
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>
                {opt.emoji || (opt.type === 'Film' ? '🎬' : opt.type === 'Place' ? '📍' : opt.type === 'Person' ? '🧑' : '⚙️')}
              </div>
              <div style={{ fontSize: '16px', fontWeight: '600', color: '#fff' }}>
                {opt.label}
              </div>
              <div style={{ fontSize: '14px', color: '#888', marginTop: '4px' }}>
                {opt.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Disambiguation;
