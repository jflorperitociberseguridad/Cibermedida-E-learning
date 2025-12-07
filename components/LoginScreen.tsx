import React, { useState } from 'react';
import { Sparkles, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Button, Card } from '../components/ui';

export default function LoginScreen({ onLoginSuccess }: { onLoginSuccess: (username: string) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(username.trim()){
        onLoginSuccess(username);
    }
  };

  return (
    <div className="flex items-center justify-center h-full bg-gray-100">
      <Card className="w-full max-w-sm p-8 space-y-8 !shadow-lg animate-in">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-indigo-100 rounded-2xl">
            <Sparkles className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Bienvenido a Cibermedida E-Learning</h1>
          <p className="mt-2 text-gray-500">Inicia sesión para continuar tu aprendizaje.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700">Usuario</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="alex.estudiante" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Contraseña</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <Button variant="primary" className="w-full py-3">
            <span>Acceder a la Plataforma</span>
            <ArrowRight size={16} />
          </Button>
        </form>
      </Card>
    </div>
  );
};