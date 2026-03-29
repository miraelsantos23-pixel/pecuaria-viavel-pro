'use client';

import { useState } from 'react';
import { useStore, Animal } from '@/context/StoreContext';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';

export default function Dados() {
  const { animais, deleteAnimal, getCustoTotalAnimal, getReceitaEstimada, getLucroLiquido, getROI } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLote, setFilterLote] = useState('');
  const [expandedAnimal, setExpandedAnimal] = useState<string | null>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value);
  };

  const filteredAnimais = animais.filter(animal => {
    const matchesSearch = animal.brinco.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          animal.lote.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLote = !filterLote || animal.lote === filterLote;
    return matchesSearch && matchesLote;
  });

  const uniqueLotes = [...new Set(animais.map(a => a.lote))];

  const totalCabecas = filteredAnimais.length;
  const roiMedio = filteredAnimais.length > 0 
    ? filteredAnimais.reduce((sum, a) => sum + getROI(a), 0) / filteredAnimais.length 
    : 0;

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este animal?')) {
      deleteAnimal(id);
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedAnimal(expandedAnimal === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-surface pb-32">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 pt-8">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-6">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold text-primary tracking-tight">Inventário Animal</h1>
            <p className="text-on-surface-variant text-sm font-medium">Gestão analítica de performance e custos</p>
          </div>
          <div className="flex gap-8 items-end">
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">Total de Cabeças</p>
              <p className="text-3xl font-bold font-headline text-primary">{totalCabecas}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-widest text-secondary font-bold mb-1">ROI Médio</p>
              <p className="text-3xl font-bold font-headline text-[#1b4332]">{roiMedio.toFixed(1)}%</p>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input 
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary-fixed text-sm font-medium placeholder:text-outline-variant"
              placeholder="Buscar por ID ou Lote..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <select 
              className="px-5 py-2.5 bg-surface-container-highest text-on-surface-variant rounded-full text-sm font-semibold flex items-center gap-2 whitespace-nowrap"
              value={filterLote}
              onChange={(e) => setFilterLote(e.target.value)}
            >
              <option value="">Todos os Lotes</option>
              {uniqueLotes.map(lote => (
                <option key={lote} value={lote}>{lote}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm">
          <div className="hidden md:grid grid-cols-6 px-8 py-5 border-b border-surface-container-low text-[10px] font-bold uppercase tracking-widest text-on-surface-variant bg-surface-container-low/30">
            <div>Identificação (ID)</div>
            <div>Lote</div>
            <div>Peso (kg)</div>
            <div>Custo Total</div>
            <div>Lucro</div>
            <div className="text-right">ROI (%)</div>
          </div>

          <div className="divide-y divide-surface-container-low">
            {filteredAnimais.map((animal) => {
              const custoTotal = getCustoTotalAnimal(animal);
              const receita = getReceitaEstimada(animal);
              const lucro = getLucroLiquido(animal);
              const roi = getROI(animal);
              const isExpanded = expandedAnimal === animal.id;
              const isPositive = lucro >= 0;

              return (
                <div key={animal.id}>
                  <div 
                    className="grid grid-cols-2 md:grid-cols-6 items-center px-6 md:px-8 py-6 md:py-5 hover:bg-surface-container-low transition-colors cursor-pointer group"
                    onClick={() => toggleExpand(animal.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${isPositive ? 'bg-primary-fixed' : 'bg-error'}`}></div>
                      <span className="font-bold text-primary">{animal.brinco}</span>
                    </div>
                    <div className="hidden md:block">
                      <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-md text-[11px] font-bold">{animal.lote}</span>
                    </div>
                    <div className="text-right md:text-left">
                      <span className="md:hidden text-[10px] block text-outline font-bold uppercase">Peso</span>
                      <span className="font-medium text-on-surface">{animal.pesoEntrada} kg</span>
                    </div>
                    <div className="hidden md:block text-on-surface-variant">{formatCurrency(custoTotal)}</div>
                    <div className="hidden md:block font-bold text-primary">{formatCurrency(lucro)}</div>
                    <div className="text-right">
                      <span className="md:hidden text-[10px] block text-outline font-bold uppercase">ROI</span>
                      <span className={`text-sm font-bold px-3 py-1 rounded-full ${isPositive ? 'text-[#1b4332] bg-primary-fixed/30' : 'text-error bg-error-container/40'}`}>
                        {isPositive ? '+' : ''}{roi.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  
                  {isExpanded && (
                    <div className="bg-surface-container-low px-6 md:px-8 py-4 border-t border-surface-container-lowest">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Raça</p>
                          <p className="font-medium">{animal.raca}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Sexo</p>
                          <p className="font-medium">{animal.sexo}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Data Entrada</p>
                          <p className="font-medium">{new Date(animal.dataEntrada).toLocaleDateString('pt-BR')}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Preço Compra</p>
                          <p className="font-medium">{formatCurrency(animal.precoCompra)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Custos Variáveis</p>
                          <p className="font-medium">{formatCurrency(animal.custosVariaveis)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase text-outline font-bold">Receita Est.</p>
                          <p className="font-medium">{formatCurrency(receita)}</p>
                        </div>
                        {animal.pesoVenda && (
                          <div>
                            <p className="text-[10px] uppercase text-outline font-bold">Peso Venda</p>
                            <p className="font-medium">{animal.pesoVenda} kg</p>
                          </div>
                        )}
                        {animal.precoArroba && (
                          <div>
                            <p className="text-[10px] uppercase text-outline font-bold">Preço @</p>
                            <p className="font-medium">{formatCurrency(animal.precoArroba)}</p>
                          </div>
                        )}
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDelete(animal.id); }}
                          className="px-4 py-2 bg-error text-white rounded-lg text-sm font-medium flex items-center gap-1 hover:bg-red-700 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                          Excluir
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {filteredAnimais.length === 0 && (
          <div className="mt-12 flex flex-col items-center justify-center py-12 px-6 text-center border-2 border-dashed border-outline-variant/30 rounded-3xl">
            <span className="material-symbols-outlined text-5xl text-outline-variant mb-4">analytics</span>
            <h3 className="text-xl font-bold text-primary">Nenhum Animal Encontrado</h3>
            <p className="text-on-surface-variant max-w-sm mt-2 text-sm">
              {searchTerm || filterLote ? 'Tente ajustar os filtros de busca.' : 'Cadastre animais na aba Cadastro para começar.'}
            </p>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
