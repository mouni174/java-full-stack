import React, { useEffect } from 'react';
import HelloBackend from '@/components/HelloBackend';
import UserMessage from '@/components/UserMessage';
import MessageSender from '@/components/MessageSender';
import Login from '@/components/Login';
import Signup from '@/components/Signup';
import api from '@/lib/api';
import ApiTester from '@/components/ApiTester';

export default function ApiDemo() {
  useEffect(() => {
    // Quick smoke test for /hello endpoint — logs to console and helps debug network issues
    api.get('/hello')
      .then(res => console.log('/hello quick test OK:', res.data))
      .catch(err => console.error('/hello quick test ERROR:', err?.toJSON ? err.toJSON() : err));
  }, []);
  return (
    <div className="space-y-6 p-6">
      <h1 className="text-2xl font-bold">API Demo</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <HelloBackend />
        <UserMessage />
      </div>
      <div className="mt-4">
        <MessageSender />
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Login />
        <Signup />
      </div>
      <div className="mt-4">
        <ApiTester />
      </div>
    </div>
  );
}
