import React, { useState } from "react";
import api from '@/lib/api';

function MessageSender() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async () => {
    if (!input) return setError('Message is empty');
    setLoading(true);
    setError(null);
    try {
      // Send JSON object so axios/responses are consistent
      const res = await api.post('/message', { message: input });
      setResponse(typeof res.data === 'string' ? res.data : JSON.stringify(res.data));
      setInput('');
    } catch (err: any) {
      console.error('MessageSender error:', err);
      setError(err?.response?.data?.message || err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Send Message to Backend</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage} disabled={loading}>{loading ? 'Sending...' : 'Send'}</button>

      <p><strong>Response:</strong> {response}</p>
    </div>
  );
}

export default MessageSender;
