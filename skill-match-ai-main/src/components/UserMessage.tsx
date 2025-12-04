import React, { useEffect, useState } from 'react';
import api from '@/lib/api';

const UserMessage: React.FC = () => {
  const [user, setUser] = useState<string>('');
  const [msg, setMsg] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    api
      .get('/user')
      .then((res) => {
        if (!mounted) return;
        // support either text or json payloads
        setUser(typeof res.data === 'string' ? res.data : JSON.stringify(res.data));
      })
      .catch((err) => {
        console.error('UserMessage GET /user error:', err);
        if (!mounted) return;
        setError(err?.response?.data?.message || err.message || 'Failed to fetch user');
      });
    return () => {
      mounted = false;
    };
  }, []);

  const sendMessage = async () => {
    if (!msg) return setError('Message cannot be empty');
    setLoading(true);
    setError(null);
    setResponse('');
    try {
      // Post a JSON object { message: string } - adjust if backend expects different shape
      const res = await api.post('/message', { message: msg });
      // if backend returns text, res.data might be a string
      setResponse(typeof res.data === 'string' ? res.data : JSON.stringify(res.data));
      setMsg('');
    } catch (err: any) {
      console.error('UserMessage POST /message error:', err);
      setError(err?.response?.data?.message || err.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-surface rounded-lg border">
      <h3 className="text-lg font-medium mb-2">User Message</h3>
      {error && <p className="text-sm text-destructive mb-2">Error: {error}</p>}
      <div className="mb-4">
        <h4 className="font-semibold">User:</h4>
        <p className="text-sm text-muted-foreground">{user || '(No user)'}</p>
      </div>
      <div className="mb-4">
        <h4 className="font-semibold">Send Message:</h4>
        <div className="flex gap-2 mt-2">
          <input
            className="border px-2 py-1 rounded flex-1"
            type="text"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Type your message"
            aria-label="message-input"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-1 rounded bg-primary text-white"
            disabled={loading}
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>
      </div>
      <div>
        <h4 className="font-semibold">Response:</h4>
        <p className="text-sm text-muted-foreground">{response || '(No response yet)'}</p>
      </div>
    </div>
  );
};

export default UserMessage;
