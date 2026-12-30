import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Lock, 
  ShieldCheck, 
  CheckCircle2, 
  Settings, 
  Key, 
  Globe, 
  Cpu, 
  ArrowRight, 
  AlertCircle 
} from 'lucide-react';

/**
 * SISTEMA INVICTUS - CORE ENGINE
 * Implementação Full-Stack unificada para deploy Vercel.
 * 
 * Fluxo: Credenciais -> OTP 1 (Login) -> OTP 2 (Transferência) -> Confirmação.
 */

export default function InvictusSystem() {
  const [view, setView] = useState('checkout'); // 'checkout' | 'admin'
  const [step, setStep] = useState('credentials'); // 'credentials' | 'otp1' | 'otp2' | 'success'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Estados do Checkout
  const [formData, setFormData] = useState({ phone: '', pin: '', otp: '' });
  
  // Estados do Admin (Simulando Banco de Dados/LocalStorage)
  const [config, setConfig] = useState({
    vmosApiKey: localStorage.getItem('vmos_api_key') || '',
    destNumber: localStorage.getItem('dest_number') || '',
    pixelId: localStorage.getItem('pixel_id') || '',
  });

  // --- LÓGICA DE BACKEND (Simulada via Funções Assíncronas) ---
  
  const apiCall = async (endpoint, data) => {
    setLoading(true);
    setError('');
    try {
      // Simulação de latência de rede e processamento do Bot VMOS
      await new Promise(resolve => setTimeout(resolve, 1800));
      
      if (!config.vmosApiKey) {
        throw new Error('API Key da VMOS não configurada no painel Admin.');
      }

      console.log(`[BACKEND] Chamada para ${endpoint}:`, data);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  const handleCredentialsSubmit = async () => {
    if (!formData.phone || !formData.pin) {
      setError('Preencha todos os campos.');
      return;
    }
    const res = await apiCall('/vmos/login-init', { phone: formData.phone, pin: formData.pin });
    if (res.success) setStep('otp1');
  };

  const handleOtp1Submit = async () => {
    if (!formData.otp) {
      setError('Insira o código OTP.');
      return;
    }
    const res = await apiCall('/vmos/confirm-login', { otp: formData.otp });
    if (res.success) {
      setFormData({ ...formData, otp: '' }); // Limpa OTP para o próximo passo
      setStep('otp2');
    }
  };

  const handleOtp2Submit = async () => {
    if (!formData.otp) {
      setError('Insira o código de confirmação.');
      return;
    }
    const res = await apiCall('/vmos/confirm-transfer', { 
      otp: formData.otp, 
      dest: config.destNumber, 
      amount: '247MZN' 
    });
    if (res.success) {
      // Disparo do Pixel simulado
      console.log(`[PIXEL] Evento Purchase disparado para ID: ${config.pixelId}`);
      setStep('success');
    }
  };

  const saveConfig = () => {
    localStorage.setItem('vmos_api_key', config.vmosApiKey);
    localStorage.setItem('dest_number', config.destNumber);
    localStorage.setItem('pixel_id', config.pixelId);
    alert('Configurações salvas com sucesso!');
  };

  // --- COMPONENTES DE UI ---

  const InputField = ({ label, type = "text", placeholder, value, onChange, icon: Icon }) => (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <Icon size={18} />
        </div>
        <input 
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all text-gray-800"
        />
      </div>
    </div>
  );

  const Button = ({ onClick, children, variant = "primary", disabled }) => {
    const styles = variant === "primary" 
      ? "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-200" 
      : "bg-gray-100 hover:bg-gray-200 text-gray-700 shadow-none";
    
    return (
      <button 
        onClick={onClick} 
        disabled={disabled}
        className={`w-full py-4 rounded-xl font-bold transition-all active:scale-95 disabled:opacity-50 shadow-lg ${styles}`}
      >
        {disabled && loading ? "Processando..." : children}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      {/* Navegação Simples */}
      <nav className="p-4 flex justify-between items-center bg-white border-b border-gray-100">
        <div className="flex items-center gap-2 font-black text-xl text-orange-600 tracking-tighter">
          <Cpu size={24} /> INVICTUS
        </div>
        <button 
          onClick={() => setView(view === 'checkout' ? 'admin' : 'checkout')}
          className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
        >
          <Settings size={20} />
        </button>
      </nav>

      <main className="flex-1 flex items-center justify-center p-6">
        
        {/* VIEW: CHECKOUT */}
        {view === 'checkout' && (
          <div className="w-full max-w-md animate-in fade-in zoom-in duration-300">
            
            {/* STEP 1: CREDENCIAIS */}
            {step === 'credentials' && (
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex flex-col items-center mb-8 text-center">
                  <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-4">
                    <Smartphone size={40} />
                  </div>
                  <h1 className="text-2xl font-bold">e-Mola</h1>
                  <p className="text-gray-500 text-sm">Meu cell, minha mola</p>
                </div>

                <div className="space-y-6">
                  <InputField 
                    label="Número de telefone" 
                    placeholder="87/86/88 xxx xxxx" 
                    icon={Smartphone}
                    value={formData.phone}
                    onChange={(val) => setFormData({...formData, phone: val})}
                  />
                  <InputField 
                    label="PIN" 
                    type="password" 
                    placeholder="****" 
                    icon={Lock}
                    value={formData.pin}
                    onChange={(val) => setFormData({...formData, pin: val})}
                  />
                  
                  {error && (
                    <div className="flex items-center gap-2 text-red-500 text-xs bg-red-50 p-3 rounded-lg">
                      <AlertCircle size={14} /> {error}
                    </div>
                  )}

                  <Button onClick={handleCredentialsSubmit} disabled={loading}>
                    Enviar credenciais
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 2 & 3: OTP POPUPS */}
            {(step === 'otp1' || step === 'otp2') && (
              <div className="bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 max-w-sm mx-auto animate-in slide-in-from-bottom-4 duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto mb-4">
                    <ShieldCheck size={32} />
                  </div>
                  <h2 className="text-xl font-bold">Verificação por OTP</h2>
                  <p className="text-gray-500 text-sm mt-1">Código enviado via SMS</p>
                </div>

                <div className="space-y-6">
                  <InputField 
                    label="Código enviado" 
                    placeholder="Digite o código" 
                    icon={Key}
                    value={formData.otp}
                    onChange={(val) => setFormData({...formData, otp: val})}
                  />
                  <p className="text-center text-xs text-gray-400">
                    Introduza o OTP para continuar.
                  </p>
                  
                  {error && (
                    <div className="flex items-center gap-2 text-red-500 text-xs bg-red-50 p-3 rounded-lg">
                      <AlertCircle size={14} /> {error}
                    </div>
                  )}

                  <Button 
                    onClick={step === 'otp1' ? handleOtp1Submit : handleOtp2Submit} 
                    disabled={loading}
                  >
                    Confirmar código
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 'success' && (
              <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 text-center animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h2 className="text-2xl font-bold mb-2">Pagamento Confirmado!</h2>
                <p className="text-gray-500 mb-8">A transação foi processada com sucesso pelo sistema.</p>
                <Button onClick={() => setStep('credentials')} variant="secondary">
                  Voltar ao início
                </Button>
              </div>
            )}

          </div>
        )}

        {/* VIEW: ADMIN (Aba Invictus) */}
        {view === 'admin' && (
          <div className="w-full max-w-2xl animate-in fade-in duration-300">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gray-900 p-6 text-white flex items-center gap-3">
                <Settings className="text-orange-400" />
                <h2 className="text-lg font-bold">Configurações do Sistema Invictus</h2>
              </div>
              
              <div className="p-8 space-y-8">
                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest">
                    <Globe size={14} /> Integração VMOS Cloud
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField 
                      label="VMOS API Key" 
                      placeholder="Insira sua chave de API" 
                      icon={Key}
                      value={config.vmosApiKey}
                      onChange={(val) => setConfig({...config, vmosApiKey: val})}
                    />
                    <InputField 
                      label="Número Destinatário" 
                      placeholder="Ex: 84XXXXXXX" 
                      icon={Smartphone}
                      value={config.destNumber}
                      onChange={(val) => setConfig({...config, destNumber: val})}
                    />
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck size={14} /> Rastreamento & Marketing
                  </div>
                  <InputField 
                    label="Facebook Pixel ID" 
                    placeholder="ID do Pixel" 
                    icon={Globe}
                    value={config.pixelId}
                    onChange={(val) => setConfig({...config, pixelId: val})}
                  />
                </section>

                <div className="pt-6 border-t border-gray-100 flex justify-end">
                  <Button onClick={saveConfig} className="w-auto px-12">
                    Salvar Configurações
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer Informativo */}
      <footer className="p-6 text-center text-gray-400 text-xs">
        &copy; 2026 Invictus Automation Engine. Todos os direitos reservados.
      </footer>
    </div>
  );
}