import React, { useState, useEffect } from 'react';

const PromptInput = ({ onSubmit, isLoading }) => {
  const [val, setVal] = useState('');
  const wordCount = val.trim().split(/\s+/).filter(Boolean).length;

  const getIndicator = () => {
    if (val.length === 0) return null;
    if (wordCount < 5) {
      return { color: '#ff4d4d', text: '🔴 Too vague — we\'ll ask a few things' };
    } else if (wordCount < 15) {
      return { color: '#ffd000', text: '🟡 Getting there — we\'ll refine this' };
    } else {
      return { color: '#2ecc71', text: '🟢 Looks detailed — we\'ll enhance this' };
    }
  };

  const indicator = getIndicator();

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      width: '100%',
      animation: 'fadeIn 0.5s ease-out'
    }}>
      <div style={{ fontSize: '13px', color: '#888', marginBottom: '24px' }}>
        ✦ InVideo Prompt Intelligence
      </div>
      <h1 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '8px' }}>
        Make your prompt video-ready
      </h1>
      <p style={{ fontSize: '15px', color: '#888' }}>
        Answer 3 quick questions. Get a prompt that actually works.
      </p>

      <div style={{ position: 'relative', marginTop: '24px' }}>
        <textarea
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Give me a topic, your point of view and instructions in any language..."
          style={{
            width: '100%',
            minHeight: '160px',
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '12px',
            padding: '20px',
            fontSize: '16px',
            color: '#fff',
            resize: 'none',
            outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={(e) => (e.target.style.borderColor = '#2563eb')}
          onBlur={(e) => (e.target.style.borderColor = '#2a2a2a')}
        />
        
        <div style={{
          marginTop: '10px',
          fontSize: '13px',
          color: indicator?.color || '#888',
          opacity: indicator ? 1 : 0,
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}>
          {indicator?.text}
        </div>

        <button
          onClick={() => onSubmit(val)}
          disabled={isLoading || val.trim().length === 0}
          style={{
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            padding: '14px 28px',
            fontSize: '15px',
            fontWeight: '600',
            cursor: isLoading ? 'default' : 'pointer',
            float: 'right',
            marginTop: '16px',
            opacity: isLoading || val.trim().length === 0 ? 0.6 : 1,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          {isLoading ? (
            <>
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid rgba(255,255,255,0.3)',
                borderTopColor: '#fff',
                borderRadius: '50%',
                animation: 'spin 0.8s linear infinite'
              }} />
              <span>Processing...</span>
            </>
          ) : (
            'Enhance My Prompt ✦'
          )}
        </button>
      </div>
    </div>
  );
};

export default PromptInput;
