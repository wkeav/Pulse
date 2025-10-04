import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

// Utility function to find a working URL
const findWorkingUrl = async (urls, options = {}) => {
  for (const url of urls) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        console.log(`✅ Working URL found: ${url}`);
        return { url, response };
      }
    } catch (error) {
      console.log(`❌ Failed to fetch from ${url}:`, error.message);
    }
  }
  throw new Error('No working URL found');
};

function ChatComponent() {
  const [messages, setMessages] = useState([]); // { type: 'user'|'assistant', content: string }
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [controller, setController] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setIsLoading(true);
    setError('');

    // add user message
    setMessages(prev => [...prev, { type: 'user', content: userMessage }]);

    // prepare assistant placeholder
    let assistantMessage = '';
    setMessages(prev => [...prev, { type: 'assistant', content: '' }]);

    // create controller so we can cancel
    const aborter = new AbortController();
    setController(aborter);

    try {
      const chatUrls = [
        "http://localhost:5000/api/chat",
        "http://127.0.0.1:5000/api/chat",
        "/api/chat"  // fallback
      ];

      const { response } = await findWorkingUrl(chatUrls, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userMessage }),
        signal: aborter.signal
      });

      if (!response.ok) {
        // try to parse error JSON; if not JSON, fall back to text
        let msg = `Chat request failed (${response.status})`;
        try {
          const maybe = await response.json();
          if (maybe?.error) msg = maybe.error;
        } catch {
          try { msg = await response.text(); } catch {}
        }
        throw new Error(msg);
      }

      // Stream the SSE response
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        // Split by newlines; keep last partial in buffer
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;

          // OpenAI-compatible SSE frames look like: "data: {...}" or "data: [DONE]"
          if (!trimmed.startsWith('data:')) continue;

          const payload = trimmed.slice(5).trim();
          if (payload === '[DONE]') {
            // end of stream
            buffer = '';
            break;
          }

          try {
            const json = JSON.parse(payload);

            // OpenAI chat.completions stream delta
            const delta = json?.choices?.[0]?.delta?.content ?? '';
            if (delta) {
              assistantMessage += delta;
              // update last message (assistant bubble)
              setMessages(prev => {
                const copy = [...prev];
                copy[copy.length - 1] = { type: 'assistant', content: assistantMessage };
                return copy;
              });
            }
          } catch {
            // ignore non-JSON lines
          }
        }
      }
    } catch (err) {
      // remove the placeholder assistant bubble on error
      setMessages(prev => prev.slice(0, -1));
      setError(err?.message || 'Unexpected error');
    } finally {
      setIsLoading(false);
      setController(null);
    }
  };

  const stopGeneration = () => {
    controller?.abort();
    setIsLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError('');
    controller?.abort();
    setIsLoading(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>AI Health Policy Assistant</h2>
        <div className="header-actions">
          {isLoading && (
            <button className="button small" onClick={stopGeneration}>Stop</button>
          )}
          <button className="button small" onClick={clearChat}>Clear Chat</button>
        </div>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <p>👋 Hello! I'm your AI assistant for health policy, research, and more!</p>
            <p>Try asking me about:</p>
            <ul>
              <li>Latest heart disease policy developments</li>
              <li>Changes in health insurance</li>
              <li>Recent cardiology research findings</li>
              <li>Heart disease trends in your community</li>
            </ul>
          </div>
        )}

        {messages.map((message, index) => (
          <div key={index} className={`message ${message.type}`}>
            <div className="message-content">
              {message.type === 'assistant' ? (
                <ReactMarkdown 
                  components={{
                    p: ({children}) => <p style={{margin: '0.5rem 0'}}>{children}</p>,
                    ul: ({children}) => <ul style={{margin: '0.5rem 0', paddingLeft: '1.5rem'}}>{children}</ul>,
                    ol: ({children}) => <ol style={{margin: '0.5rem 0', paddingLeft: '1.5rem'}}>{children}</ol>,
                    li: ({children}) => <li style={{margin: '0.25rem 0'}}>{children}</li>,
                    strong: ({children}) => <strong style={{fontWeight: 'bold'}}>{children}</strong>,
                    em: ({children}) => <em style={{fontStyle: 'italic'}}>{children}</em>,
                    code: ({children}) => <code style={{
                      backgroundColor: '#f5f5f5', 
                      padding: '0.2rem 0.4rem', 
                      borderRadius: '3px',
                      fontFamily: 'monospace',
                      fontSize: '0.9em'
                    }}>{children}</code>,
                    blockquote: ({children}) => <blockquote style={{
                      borderLeft: '4px solid #ddd',
                      margin: '0.5rem 0',
                      paddingLeft: '1rem',
                      color: '#666'
                    }}>{children}</blockquote>
                  }}
                >
                  {message.content}
                </ReactMarkdown>
              ) : (
                message.content
              )}
              {message.type === 'assistant' && isLoading && index === messages.length - 1 && (
                <span className="typing-indicator">▋</span>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="chat-input">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about health policy, research, or funding..."
          disabled={isLoading}
          rows={2}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isLoading}
          className="button primary"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
    </div>
  );
}

export default ChatComponent;