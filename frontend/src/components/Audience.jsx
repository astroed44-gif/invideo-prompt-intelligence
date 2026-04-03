import React, { useState, useEffect } from 'react';

const Audience = ({ entityType, entityLabel, onComplete }) => {
  const [selectedRel, setSelectedRel] = useState(null);
  const [selectedAct, setSelectedAct] = useState(null);

  const layer1Mapping = {
    Film: [
      { emoji: "🆕", label: "Haven't seen it yet", description: "Discover the film for the first time" },
      { emoji: "👀", label: "Seen the trailer, on the fence", description: "Need that final push to watch" },
      { emoji: "❤️", label: "Already watched & loved it", description: "Fellow fans who get the references" }
    ],
    Place: [
      { emoji: "🌍", label: "Never heard of this place", description: "Complete discovery experience" },
      { emoji: "🗺️", label: "Know the region generally", description: "Familiar with the area" },
      { emoji: "✈️", label: "Have visited / planning to", description: "Already emotionally connected" }
    ],
    Person: [
      { emoji: "👋", label: "Discovering this person", description: "Brand new to their story" },
      { emoji: "📱", label: "Casual follower", description: "Know the name, want to know more" },
      { emoji: "⭐", label: "Dedicated fan", description: "Deep knowledge and emotional connection" }
    ],
    Default: [
      { emoji: "🔰", label: "Complete beginner", description: "No prior knowledge" },
      { emoji: "📖", label: "Some familiarity", description: "Know the basics" },
      { emoji: "🎓", label: "Already experienced", description: "Looking for advanced angles" }
    ]
  };

  const actionOptions = [
    { emoji: "🎬", label: "Go watch / visit / buy", description: "Drive direct action" },
    { emoji: "📚", label: "Learn something new", description: "Inform and educate" },
    { emoji: "💬", label: "Comment or share opinion", description: "Spark conversation" },
    { emoji: "😄", label: "Just enjoy and share", description: "Pure entertainment" }
  ];

  const relOptions = layer1Mapping[entityType] || layer1Mapping.Default;

  useEffect(() => {
    if (selectedRel && selectedAct) {
      setTimeout(() => {
        onComplete({
          audienceRelationship: selectedRel.label,
          desiredAction: selectedAct.label
        });
      }, 300);
    }
  }, [selectedRel, selectedAct]);

  const Tile = ({ opt, isSelected, onSelect }) => (
    <div
      onClick={() => onSelect(opt)}
      style={{
        padding: '16px',
        borderRadius: '12px',
        background: isSelected ? '#1e3a5f' : '#1a1a1a',
        border: isSelected ? '1.5px solid #2563eb' : '1.5px solid #2a2a2a',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s',
        flex: 1,
        minWidth: '150px'
      }}
      onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.borderColor = '#404040'; }}
      onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.borderColor = '#2a2a2a'; }}
    >
      <span style={{ fontSize: '24px', display: 'block', marginBottom: '8px' }}>{opt.emoji}</span>
      <div style={{ fontSize: '14px', fontWeight: '600', color: '#fff' }}>{opt.label}</div>
      <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>{opt.description}</div>
    </div>
  );

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      width: '100%',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <div style={{ marginBottom: '40px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>Who is this video for?</h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {relOptions.map(opt => (
            <Tile 
              key={opt.label} 
              opt={opt} 
              isSelected={selectedRel?.label === opt.label}
              onSelect={setSelectedRel}
            />
          ))}
        </div>
      </div>

      <div style={{
        maxHeight: selectedRel ? '400px' : '0',
        overflow: 'hidden',
        transition: 'max-height 0.5s ease-in-out',
        opacity: selectedRel ? 1 : 0
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>What should they do after watching?</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '12px' 
        }}>
          {actionOptions.map(opt => (
            <Tile 
              key={opt.label} 
              opt={opt} 
              isSelected={selectedAct?.label === opt.label}
              onSelect={setSelectedAct}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Audience;
