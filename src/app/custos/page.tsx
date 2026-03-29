'use client';

import { useState } from 'react';
import { useStore } from '@/context/StoreContext';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = {
  primary: '#012d1d',
  primaryContainer: '#1b4332',
  primaryFixed: '#c1ecd4',
  secondary: '#75584d',
  tertiary: '#3b1f00',
};

export default function Custos() {
  const { custos, animais, addCusto, deleteCusto, getCustoFixoTotal, getCustoVariavelTotal, getCustoPorAnimal } = useStore();
  
  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'Fixo' as 'Fixo' | 'Variavel',
    valor: '',
    recorrente: false,
    periodo: 'Mensal' as 'Mensal' | 'Trimestral' | 'Anual',
  });

  const custoFixoTotal = getCustoFixoTotal();
  const custoVariavelTotal = getCustoVariavelTotal();
  const custoTotal = custoFixoTotal + custoVariavelTotal;
  const custoPorAnimal = getCustoPorAnimal();
  const totalAnimais = animais.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCusto({
      nome: formData.nome,
      tipo: formData.tipo,
      valor: parseFloat(formData.valor) || 0,
      data: new Date().toISOString().split('T')[0],
      recorrente: formData.recorrente,
      periodo: formData.recorrente ? formData.periodo : undefined,
    });
    alert('Custo adicionado com sucesso!');
    setFormData({
      nome: '',
      tipo: 'Fixo',
      valor: '',
      recorrente: false,
      periodo: 'Mensal',
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 }).format(value);
  };

  const custosOrdenados = [...custos].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime());

  const pieData = [
    { name: 'Fixos', value: custoFixoTotal, color: COLORS.primary },
    { name: 'Variáveis', value: custoVariavelTotal, color: COLORS.secondary },
  ].filter(d => d.value > 0);

  return (
    <div className="min-h-screen bg-surface pb-32">
      <Header />
      
      <main className="max-w-5xl mx-auto px-6 pt-8 space-y-8">
        <section className="bg-primary-container text-primary-fixed-dim rounded-xl p-6 flex items-center gap-4 relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10">
            <span className="material-symbols-outlined text-[120px]">info</span>
          </div>
          <div className="bg-primary p-3 rounded-lg">
            <span className="material-symbols-outlined text-primary-fixed">info</span>
          </div>
          <div>
            <p className="font-headline font-bold text-lg leading-tight">Estes custos serão rateados entre todos os animais</p>
            <p className="text-primary-fixed-dim/80 text-sm mt-1">O cálculo de lucratividade levará em conta esta distribuição proporcional.</p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-7 space-y-6">
            <div className="bg-surface-container-lowest rounded-xl p-8">
              <h2 className="text-headline-md font-bold mb-6 text-primary flex items-center gap-2">
                <span className="material-symbols-outlined">add_card</span>
                Novo Lançamento
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-label-md font-semibold text-on-surface-variant block">Nome do Custo</label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary-fixed transition-all placeholder:text-on-surface-variant/40"
                    placeholder="Ex: Mão de Obra Mensal"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-label-md font-semibold text-on-surface-variant block">Tipo</label>
                    <select
                      value={formData.tipo}
                      onChange={(e) => setFormData({ ...formData, tipo: e.target.value as 'Fixo' | 'Variavel' })}
                      className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary-fixed transition-all"
                    >
                      <option value="Fixo">Fixo</option>
                      <option value="Variavel">Variável</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-md font-semibold text-on-surface-variant block">Valor Total (R$)</label>
                    <input
                      type="number"
                      value={formData.valor}
                      onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                      className="w-full bg-surface-container-highest border-none rounded-md px-4 py-3 focus:ring-2 focus:ring-primary-fixed transition-all placeholder:text-on-surface-variant/40"
                      placeholder="0,00"
                      required
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="recorrente"
                    checked={formData.recorrente}
                    onChange={(e) => setFormData({ ...formData, recorrente: e.target.checked })}
                    className="w-5 h-5 rounded text-primary focus:ring-primary"
                  />
                  <label htmlFor="recorrente" className="text-sm font-medium text-on-surface">Custo Recorrente</label>
                  {formData.recorrente && (
                    <select
                      value={formData.periodo}
                      onChange={(e) => setFormData({ ...formData, periodo: e.target.value as 'Mensal' | 'Trimestral' | 'Anual' })}
                      className="bg-surface-container-highest border-none rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary-fixed"
                    >
                      <option value="Mensal">Mensal</option>
                      <option value="Trimestral">Trimestral</option>
                      <option value="Anual">Anual</option>
                    </select>
                  )}
                </div>
                <button type="submit" className="w-full bg-primary text-on-primary font-bold py-4 rounded-full flex items-center justify-center gap-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-primary/10">
                  <span className="material-symbols-outlined">add_circle</span>
                  Adicionar ao Rateio
                </button>
              </form>
            </div>

            <div className="space-y-4">
              <h3 className="text-title-sm font-bold text-on-surface-variant px-2">Histórico Recente</h3>
              {custosOrdenados.map((custo) => (
                <div key={custo.id} className="bg-surface-container-lowest p-5 rounded-xl flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined">{custo.tipo === 'Fixo' ? 'engineering' : 'shopping_cart'}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">{custo.nome}</h4>
                      <p className="text-label-md text-on-surface-variant">
                        {custo.tipo === 'Fixo' ? 'Custo Fixo' : 'Custo Variável'}
                        {custo.recorrente && ` - ${custo.periodo}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-headline font-bold text-primary">{formatCurrency(custo.valor)}</p>
                    <button 
                      onClick={() => deleteCusto(custo.id)}
                      className="text-error text-[12px] font-bold opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      EXCLUIR
                    </button>
                  </div>
                </div>
              ))}
              {custosOrdenados.length === 0 && (
                <div className="text-center py-8 text-on-surface-variant">
                  Nenhum custo cadastrado ainda.
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-5 space-y-6">
            <div className="bg-primary text-on-primary rounded-xl p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-primary-container rounded-full opacity-30"></div>
              <div className="relative z-10">
                <span className="text-primary-fixed-dim text-sm font-bold uppercase tracking-widest">Resumo Financeiro</span>
                <h2 className="text-display-lg font-bold mt-2 leading-none">{formatCurrency(custoTotal)}</h2>
                <p className="text-primary-fixed text-lg mt-4 font-medium opacity-90">Total de Custos a Ratear</p>
                <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="opacity-70">Total Animais</span>
                    <span className="font-bold">{totalAnimais} Cabeças</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="opacity-70 text-sm">Custo por Animal</span>
                    <span className="bg-primary-fixed text-primary px-3 py-1 rounded-full text-sm font-extrabold tracking-tight">{formatCurrency(custoPorAnimal)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-6">
              <h3 className="text-title-sm font-bold text-on-surface-variant mb-6">Composição de Custos</h3>
              <div className="aspect-square w-full flex items-center justify-center relative">
                {pieData.length > 0 ? (
                  <>
                    <ResponsiveContainer width={180} height={180}>
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute text-center">
                      <p className="text-2xl font-bold text-primary">{custoTotal > 0 ? ((custoFixoTotal / custoTotal) * 100).toFixed(0) : 0}%</p>
                      <p className="text-[10px] uppercase font-bold text-on-surface-variant">Custos Fixos</p>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-on-surface-variant">Sem dados</div>
                )}
              </div>
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-xs font-medium">Fixos: {formatCurrency(custoFixoTotal)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-secondary"></div>
                  <span className="text-xs font-medium">Variáveis: {formatCurrency(custoVariavelTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
