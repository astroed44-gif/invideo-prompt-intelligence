import React, { useState, useEffect } from 'react';
import PromptInput from './components/PromptInput';
import Result from './components/Result';

const App = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [backpackState, setBackpackState] = useState({});
  const WEBHOOK_URL = 'https://pg26-n8n.mesaschool.co.in/webhook/b16c3b95-071d-460b-b236-6057e4937b88';

  // NEW: Local interaction states for questions
  const [selectedOption, setSelectedOption] = useState(null);
  const [typedInput, setTypedInput] = useState("");

  // Reset interaction state on each new question
  useEffect(() => {
    setSelectedOption(null);
    setTypedInput("");
  }, [response]);

  // CORE: The Ping-Pong Rally Logic
  async function callAgent(answer = null, state = {}) {
    setIsLoading(true);
    try {
      const payload = {
        prompt: prompt,
        answer: answer,
        state: state
      };

      console.log('🎾 Sending to Webhook:', payload);

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      let data = await res.json();
      
      // Handle n8n array wrapper [ { output: { ... } } ]
      if (Array.isArray(data) && data[0]?.output) {
        data = data[0].output;
      } else if (data.output) {
        data = data.output;
      }
      
      console.log('🏓 Processed Agent Data:', data);
      
      // Update backpack and common data
      if (data.state) setBackpackState(data.state);
      setResponse(data);
    } catch (error) {
      console.error("Agent relay failed:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleStart = (val) => {
    setPrompt(val);
    callAgentInitial(val); 
  };

  const handleReset = () => {
    setPrompt("");
    setResponse(null);
    setIsLoading(false);
    setBackpackState({});
  };

  async function callAgentInitial(initialPrompt) {
    setIsLoading(true);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: initialPrompt, answer: null, state: {} })
      });
      let data = await res.json();

      if (Array.isArray(data) && data[0]?.output) {
        data = data[0].output;
      } else if (data.output) {
        data = data.output;
      }

      console.log('Processed Initial Data:', data);
      setResponse(data);
      if (data.state) setBackpackState(data.state);
    } catch (error) { console.error(error); }
    finally { setIsLoading(false); }
  }

  const handleSubmitQuestion = () => {
    const finalAnswer = typedInput.trim() !== "" ? typedInput : selectedOption;
    if (finalAnswer) {
      callAgent(finalAnswer, response.state || backpackState);
    }
  };

  return (
    <div style={{
      maxWidth: '100vw',
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '0 20px',
      fontFamily: "'Inter', sans-serif"
    }}>
      <main style={{
        width: '100%',
        maxWidth: '800px',
        paddingTop: !response ? '20vh' : '60px',
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        
        {/* STEP 1: INITIAL INPUT */}
        {!response && (
          <PromptInput 
            onSubmit={(val) => {
              setPrompt(val);
              callAgentInitial(val);
            }} 
            isLoading={isLoading} 
          />
        )}

        {/* STEP 2: HYBRID QUESTION RENDERER */}
        {(response?.type === "question" || response?.next_step === "ask") && (
          <div style={{
            animation: 'fadeIn 0.5s ease-out',
            textAlign: 'center',
            maxWidth: '700px',
            margin: '0 auto',
            width: '100%'
          }}>
            <h2 style={{ 
              fontSize: '28px', 
              fontWeight: '600', 
              marginBottom: '32px',
              background: 'linear-gradient(to right, #fff, #888)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {response.question?.text || "Tell us more"}
            </h2>

            {/* OPTION CARDS */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
              gap: '16px',
              marginBottom: '24px'
            }}>
              {response.question?.options?.map((opt, idx) => {
                const isSelected = selectedOption === opt && typedInput.trim() === "";
                const isOverridden = selectedOption === opt && typedInput.trim() !== "";
                
                return (
                  <div
                    key={idx}
                    onClick={() => !isLoading && setSelectedOption(opt)}
                    style={{
                      background: isSelected ? '#1e3a8a' : '#1a1a1a',
                      border: isSelected ? '2px solid #2563eb' : '1px solid #333',
                      borderRadius: '16px',
                      padding: '20px',
                      cursor: isLoading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease',
                      opacity: isOverridden ? 0.5 : 1,
                      transform: isSelected ? 'scale(1.02)' : 'scale(1)',
                      boxShadow: isSelected ? '0 0 20px rgba(37, 99, 235, 0.4)' : 'none'
                    }}
                  >
                    <span style={{ fontSize: '15px', fontWeight: '500' }}>{opt}</span>
                    {isOverridden && (
                      <div style={{ fontSize: '10px', color: '#666', marginTop: '8px' }}>
                        (Selection ignored)
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ margin: '24px 0', color: '#444', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase' }}>
              — or —
            </div>

            {/* FREE TEXT INPUT */}
            <div style={{ position: 'relative', textAlign: 'left' }}>
              <input 
                type="text"
                placeholder="Describe exactly what you want..."
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  background: '#111',
                  border: typedInput.trim() !== "" ? '1px solid #2563eb' : '1px solid #333',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '16px',
                  outline: 'none',
                  transition: 'border 0.2s ease'
                }}
              />
              {typedInput.trim() !== "" && (
                <div style={{ 
                  marginTop: '10px', 
                  fontSize: '12px', 
                  color: '#2563eb', 
                  fontWeight: '500', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '6px',
                  animation: 'fadeIn 0.3s'
                }}>
                  <span style={{ fontSize: '14px' }}>✨</span>
                  Using your custom input instead of selection
                </div>
              )}
            </div>

            {/* CONTINUE BUTTON */}
            <button
              onClick={handleSubmitQuestion}
              disabled={isLoading || (!selectedOption && typedInput.trim() === "")}
              style={{
                marginTop: '40px',
                width: '100%',
                maxWidth: '300px',
                padding: '16px',
                borderRadius: '12px',
                border: 'none',
                background: (selectedOption || typedInput.trim() !== "") ? '#2563eb' : '#222',
                color: 'white',
                fontSize: '16px',
                fontWeight: '700',
                cursor: (selectedOption || typedInput.trim() !== "") ? 'pointer' : 'not-allowed',
                transition: 'all 0.3s ease',
                boxShadow: (selectedOption || typedInput.trim() !== "") ? '0 10px 20px rgba(37, 99, 235, 0.3)' : 'none'
              }}
            >
              {isLoading ? 'Processing...' : 'Continue'}
            </button>
          </div>
        )}

        {/* STEP 3: FINAL RESULT */}
        {(response?.type === "result" || response?.next_step === "finish" || response?.final_prompt || response?.enhanced_prompt || response?.enhancedPrompt || response?.text) && (
          <Result 
            rawPrompt={prompt}
            enhancedPrompt={response.final_prompt || response.enhanced_prompt || response.enhancedPrompt || response.text}
            onReset={handleReset}
          />
        )}

        {/* LOADING SHIM */}
        {isLoading && !response && (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
             <div className="spinner" style={{
               width: '40px',
               height: '40px',
               border: '3px solid rgba(255,255,255,0.1)',
               borderTop: '3px solid #2563eb',
               borderRadius: '50%',
               animation: 'spin 1s linear infinite',
               margin: '0 auto 16px auto'
             }} />
             <p style={{ color: '#888' }}>Analyzing your prompt intelligence...</p>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        ::placeholder { color: #444; }
      `}</style>
    </div>
  );
};

export default App;
