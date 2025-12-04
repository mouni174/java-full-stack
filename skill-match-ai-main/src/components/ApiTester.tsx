import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import api from '@/lib/api';

export default function ApiTester() {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const runTest = async (path: string, method = 'get', body?: any) => {
    setLoading(true);
    setResult('');
    try {
      const res = await (api as any)[method](path, body);
      const base = res?.config?.baseURL || '';
      const url = res?.config?.url || path;
      setResult(`Status: ${res.status} - ${JSON.stringify(res.data)}\nRequest: ${base}${url}`);
    } catch (err: any) {
      const out = err?.toJSON ? err.toJSON() : err;
      const config = out?.config;
      const configInfo = config ? `\nRequest: ${(config && ((config.baseURL || '') + (config.url || '')) )}` : '';
      setResult(JSON.stringify(out, Object.getOwnPropertyNames(out), 2) + configInfo);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4">
      <h3 className="text-lg font-medium mb-2">API Tester</h3>
      <div className="grid grid-cols-2 gap-2 mb-4">
        <Button onClick={() => runTest('/hello')}>GET /api/hello</Button>
        <Button onClick={() => runTest('/user')}>GET /api/user</Button>
        <Button onClick={() => runTest('/employee')}>GET /api/employee</Button>
        <Button onClick={() => runTest('/auth/signup', 'post', { username: 'test', password: 'pass' })}>POST /auth/signup</Button>
      </div>
      <div>
        <div className="bg-muted p-3 rounded">
          {loading ? <div>Testing…</div> : <pre className="whitespace-pre-wrap text-sm">{result || '(no result)'}</pre>}
        </div>
      </div>
    </Card>
  );
}
