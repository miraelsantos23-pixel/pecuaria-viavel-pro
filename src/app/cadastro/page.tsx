'use client';

import { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function Cadastro() {
  const { addAnimal, addLote, lotes } = useStore();
  const [activeTab, setActiveTab] = useState<'animal' | 'lote'>('animal');
  const [formData, setFormData] = useState({
    brinco: '',
    lote: '',
    raca: 'Nelore',
    sexo: 'Macho' as 'Macho' | 'Fêmea',
    pesoEntrada: '',
    precoCompra: '',
    custosVariaveis: '',
    dataEntrada: new Date().toISOString().split('T')[0],
    dataVenda: '',
    pesoVenda: '',
    precoArroba: '',
    gmd: '',
  });
  const [loteData, setLoteData] = useState({ nome: '', descricao: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAnimal({
      brinco: formData.brinco,
      lote: formData.lote,
      raca: formData.raca,
      sexo: formData.sexo,
      pesoEntrada: parseFloat(formData.pesoEntrada) || 0,
      precoCompra: parseFloat(formData.precoCompra) || 0,
      custosVariaveis: parseFloat(formData.custosVariaveis) || 0,
      dataEntrada: formData.dataEntrada,
      dataVenda: formData.dataVenda || undefined,
      pesoVenda: formData.pesoVenda ? parseFloat(formData.pesoVenda) : undefined,
      precoArroba: formData.precoArroba ? parseFloat(formData.precoArroba) : undefined,
      gmd: formData.gmd ? parseFloat(formData.gmd) : undefined,
    });
    alert('Animal cadastrado com sucesso!');
    setFormData({
      brinco: '',
      lote: '',
      raca: 'Nelore',
      sexo: 'Macho',
      pesoEntrada: '',
      precoCompra: '',
      custosVariaveis: '',
      dataEntrada: new Date().toISOString().split('T')[0],
      dataVenda: '',
      pesoVenda: '',
      precoArroba: '',
      gmd: '',
    });
  };

  const handleLoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLote({ nome: loteData.nome, descricao: loteData.descricao });
    alert('Lote criado com sucesso!');
    setLoteData({ nome: '', descricao: '' });
  };

  return (
    <div className="min-h-screen bg-surface pb-32">
      <Header />
      
      <main className="px-5 pt-6 max-w-md mx-auto">
        <section className="mb-8">
          <span className="text-secondary font-semibold text-xs tracking-widest uppercase mb-2 block">Módulo de Gestão</span>
          <h2 className="font-headline text-3xl font-bold text-primary leading-tight">Novo Cadastro</h2>
          <p className="text-on-surface-variant text-sm mt-2">Insira os dados técnicos e financeiros para iniciar o rastreamento de rentabilidade.</p>
        </section>

        <div className="flex gap-2 mb-6 bg-surface-container-low p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('animal')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'animal' ? 'bg-primary text-white shadow-md' : 'text-on-surface-variant'}`}
          >
            Animal
          </button>
          <button
            onClick={() => setActiveTab('lote')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'lote' ? 'bg-primary text-white shadow-md' : 'text-on-surface-variant'}`}
          >
            Lote
          </button>
        </div>

        {activeTab === 'animal' ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-primary-fixed"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-outline">Identificação</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant px-1">Brinco (ID)</label>
                  <input
                    type="text"
                    value={formData.brinco}
                    onChange={(e) => setFormData({ ...formData, brinco: e.target.value })}
                    className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium placeholder:text-outline-variant"
                    placeholder="EX: 4502"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant px-1">Lote</label>
                  <select
                    value={formData.lote}
                    onChange={(e) => setFormData({ ...formData, lote: e.target.value })}
                    className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                    required
                  >
                    <option value="">Selecione...</option>
                    {lotes.map((l) => (
                      <option key={l.id} value={l.nome}>{l.nome}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-headline font-semibold text-primary">Dados de Aquisição</h3>
                <span className="material-symbols-outlined text-primary-fixed-dim">shopping_cart</span>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant px-1">Raça</label>
                    <select
                      value={formData.raca}
                      onChange={(e) => setFormData({ ...formData, raca: e.target.value })}
                      className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                    >
                      <option value="Nelore">Nelore</option>
                      <option value="Angus">Angus</option>
                      <option value="Brangus">Brangus</option>
                      <option value="Brahman">Brahman</option>
                      <option value="Hereford">Hereford</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant px-1">Sexo</label>
                    <select
                      value={formData.sexo}
                      onChange={(e) => setFormData({ ...formData, sexo: e.target.value as 'Macho' | 'Fêmea' })}
                      className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                    >
                      <option value="Macho">Macho</option>
                      <option value="Fêmea">Fêmea</option>
                    </select>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant px-1">Data Compra</label>
                  <input
                    type="date"
                    value={formData.dataEntrada}
                    onChange={(e) => setFormData({ ...formData, dataEntrada: e.target.value })}
                    className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant px-1">Peso Entrada (kg)</label>
                    <input
                      type="number"
                      value={formData.pesoEntrada}
                      onChange={(e) => setFormData({ ...formData, pesoEntrada: e.target.value })}
                      className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-on-surface-variant px-1">Valor Pago (R$)</label>
                    <input
                      type="number"
                      value={formData.precoCompra}
                      onChange={(e) => setFormData({ ...formData, precoCompra: e.target.value })}
                      className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-on-surface-variant px-1">Custos Variáveis Iniciais (Frete, Taxas)</label>
                  <input
                    type="number"
                    value={formData.custosVariaveis}
                    onChange={(e) => setFormData({ ...formData, custosVariaveis: e.target.value })}
                    className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-primary-fixed transition-all text-on-surface font-medium"
                    placeholder="R$ 0.00"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-secondary-fixed"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-outline">Projeção de Venda</span>
              </div>
              <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/10 shadow-sm">
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant px-1">Data Est. Venda</label>
                      <input
                        type="date"
                        value={formData.dataVenda}
                        onChange={(e) => setFormData({ ...formData, dataVenda: e.target.value })}
                        className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-secondary-fixed transition-all text-on-surface font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant px-1">GMD (kg/dia)</label>
                      <input
                        type="number"
                        step="0.01"
                        value={formData.gmd}
                        onChange={(e) => setFormData({ ...formData, gmd: e.target.value })}
                        className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-secondary-fixed transition-all text-on-surface font-medium"
                        placeholder="0.85"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant px-1">Peso Venda (kg)</label>
                      <input
                        type="number"
                        value={formData.pesoVenda}
                        onChange={(e) => setFormData({ ...formData, pesoVenda: e.target.value })}
                        className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-secondary-fixed transition-all text-on-surface font-medium"
                        placeholder="Projeção"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-on-surface-variant px-1">Preço @ (R$)</label>
                      <input
                        type="number"
                        value={formData.precoArroba}
                        onChange={(e) => setFormData({ ...formData, precoArroba: e.target.value })}
                        className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-secondary-fixed transition-all text-on-surface font-medium"
                        placeholder="320.00"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button type="submit" className="w-full bg-primary text-on-primary font-headline font-bold py-5 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-3">
                Cadastrar Animal
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
              <p className="text-center text-[10px] text-outline mt-4 uppercase tracking-[0.2em]">PecuáriaViável PRO © 2024</p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleLoteSubmit} className="space-y-6">
            <div className="bg-surface-container-lowest rounded-xl p-8">
              <h2 className="text-headline-md font-bold mb-6 text-primary flex items-center gap-2">
                <span className="material-symbols-outlined">add_card</span>
                Novo Lote
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-label-md font-semibold text-on-surface-variant block">Nome do Lote</label>
                  <input
                    type="text"
                    value={loteData.nome}
                    onChange={(e) => setLoteData({ ...loteData, nome: e.target.value.toUpperCase() })}
                    className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary-fixed transition-all placeholder:text-on-surface-variant/40"
                    placeholder="Ex: CONFINAMENTO_A"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-label-md font-semibold text-on-surface-variant block">Descrição</label>
                  <textarea
                    value={loteData.descricao}
                    onChange={(e) => setLoteData({ ...loteData, descricao: e.target.value })}
                    className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary-fixed transition-all placeholder:text-on-surface-variant/40 h-24 resize-none"
                    placeholder="Descrição opcional do lote..."
                  />
                </div>
                <button type="submit" className="w-full bg-primary text-on-primary font-bold py-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/10">
                  <span className="material-symbols-outlined">add_circle</span>
                  Criar Lote
                </button>
              </div>
            </div>

            {lotes.length > 0 && (
              <div className="space-y-4 mt-8">
                <h3 className="text-title-sm font-bold text-on-surface-variant px-2">Lotes Existentes</h3>
                {lotes.map((lote) => (
                  <div key={lote.id} className="bg-surface-container-lowest p-5 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">folder</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-on-surface">{lote.nome}</h4>
                        <p className="text-label-md text-on-surface-variant">{lote.descricao || 'Sem descrição'}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </form>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
