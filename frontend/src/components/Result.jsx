import React, { useState, useEffect } from 'react';

const Result = ({ rawPrompt, enhancedPrompt, onReset }) => {
  const [copied, setCopied] = useState(false);
  const [editablePrompt, setEditablePrompt] = useState(enhancedPrompt || "");

  // Update internal state if the prop changes (e.g. on rerun)
  useEffect(() => {
    setEditablePrompt(enhancedPrompt || "");
  }, [enhancedPrompt]);

  const handleCopy = () => {
    navigator.clipboard.writeText(editablePrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      width: '100%',
      animation: 'fadeIn 0.6s ease-out',
      paddingBottom: '100px'
    }}>
      <div style={{ fontSize: '22px', fontWeight: '600', marginBottom: '32px' }}>
        ✦ Your prompt is ready
      </div>

      <div>
        <div style={{ color: '#444', fontSize: '11px', textTransform: 'uppercase', marginBottom: '8px', fontWeight: '600' }}>
          Original
        </div>
        <div style={{ 
          background: '#111', 
          border: '1px solid #222', 
          borderRadius: '10px', 
          padding: '16px 20px', 
          fontSize: '14px', 
          color: '#666' 
        }}>
          {rawPrompt}
        </div>
      </div>

      <div style={{ transform: 'rotate(0deg)', fontSize: '24px', color: '#444', textAlign: 'center', margin: '20px 0' }}>
        ↓
      </div>

      <div style={{
        background: '#1a1a1a',
        border: '1.5px solid #2563eb',
        borderRadius: '12px',
        padding: '24px',
        position: 'relative',
        boxShadow: '0 10px 40px rgba(37, 99, 235, 0.1)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ color: '#2563eb', fontSize: '12px', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>
            Enhanced & Editable ✦
          </div>
          {copied && (
            <div style={{ color: '#2563eb', fontSize: '12px', fontWeight: '600', animation: 'fadeIn 0.2s' }}>
              Copied!
            </div>
          )}
        </div>

        <textarea 
          value={editablePrompt}
          onChange={(e) => setEditablePrompt(e.target.value)}
          style={{ 
            width: '100%',
            minHeight: '250px',
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontSize: '15px', 
            lineHeight: '1.7', 
            color: '#eee',
            resize: 'vertical',
            fontFamily: 'inherit',
            whiteSpace: 'pre-wrap'
          }}
          placeholder="Loading your intelligent prompt..."
        />

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
          <button
            onClick={handleCopy}
            style={{
              background: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {copied ? '✓ Copied!' : (
              <>
                <span style={{ fontSize: '16px' }}>📋</span>
                <span>Copy Prompt</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginTop: '40px' 
      }}>
        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: 'none',
            color: '#666',
            fontSize: '15px',
            cursor: 'pointer',
            padding: '8px 0',
            fontWeight: '500'
          }}
        >
          ← Start Over
        </button>

        <button
          onClick={() => window.open('https://app.invideo.io', '_blank')}
          style={{
            background: 'none',
            border: '1px solid #2563eb',
            color: '#2563eb',
            borderRadius: '8px',
            padding: '10px 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Use in InVideo →
        </button>
      </div>
    </div>
  );
};

export default Result;
