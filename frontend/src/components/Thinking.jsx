import React, { useState, useEffect } from 'react';

const Thinking = ({ entity, audienceRelationship, vibe, onFinishedThinking }) => {
  const [visibleCount, setVisibleCount] = useState(0);

  const lines = [
    { text: `✓  Subject: ${entity}`, color: '#22c55e' },
    { text: `✓  Audience: ${audienceRelationship}`, color: '#22c55e' },
    { text: `✓  Vibe: ${vibe.label}`, color: '#22c55e' },
    { text: `⟳  Crafting your enhanced prompt...`, color: '#2563eb', spin: true }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCount(prev => {
        if (prev < lines.length) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 450);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (visibleCount === lines.length) {
      // Small buffer before calling finish
      setTimeout(() => {
        onFinishedThinking();
      }, 800);
    }
  }, [visibleCount]);

  return (
    <div style={{
      height: '60vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '24px',
      width: '100%'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: '300px' }}>
        {lines.slice(0, visibleCount).map((l, i) => (
          <div
            key={i}
            style={{
              fontSize: '18px',
              fontWeight: '500',
              color: l.color,
              animation: 'fadeIn 0.3s forwards',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            {l.spin && (
              <div style={{
                animation: 'spin 1.5s linear infinite',
                fontSize: '20px'
              }}>⟳</div>
            )}
            {!l.spin && <span>{l.text}</span>}
            {l.spin && <span>Crafting your enhanced prompt...</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Thinking;
