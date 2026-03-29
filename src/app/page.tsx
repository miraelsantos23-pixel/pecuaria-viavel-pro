'use client';

import { useStore } from '@/context/StoreContext';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const COLORS = {
  primary: '#012d1d',
  primaryContainer: '#1b4332',
  primaryFixed: '#c1ecd4',
  secondary: '#75584d',
  tertiary: '#3b1f00',
};

export default function Dashboard() {
  const { 
    animais, 
    custos, 
    getCustoFixoTotal, 
    getCustoVariavelTotal, 
    getCustoTotalAnimal, 
    getReceitaEstimada, 
    getLucroLiquido, 
    getROI 
  } = useStore();

  const custoFixoTotal = getCustoFixoTotal();
  const custoVariavelTotal = getCustoVariavelTotal();
  const custoTotal = custoFixoTotal + custoVariavelTotal;
  
  const investimentoTotal = animais.reduce((sum, a) => sum + getCustoTotalAnimal(a), 0);
  const receitaEstimada = animais.reduce((sum, a) => sum + getReceitaEstimada(a), 0);
  const lucroTotal = animais.reduce((sum, a) => sum + getLucroLiquido(a), 0);
  const roiMedio = animais.length > 0 ? animais.reduce((sum, a) => sum + getROI(a), 0) / animais.length : 0;

  const custoData = [
    { name: 'Compra do Gado', value: investimentoTotal - custoTotal, color: COLORS.primary },
    { name: 'Custos Variáveis', value: custoVariavelTotal, color: COLORS.primaryContainer },
    { name: 'Custos Fixos', value: custoFixoTotal, color: COLORS.primaryFixed },
  ].filter(d => d.value > 0);

  const lotesAgrupados = animais.reduce((acc, animal) => {
    const lote = animal.lote || 'Sem Lote';
    if (!acc[lote]) {
      acc[lote] = { lucro: 0, count: 0 };
    }
    acc[lote].lucro += getLucroLiquido(animal);
    acc[lote].count += 1;
    return acc;
  }, {} as Record<string, { lucro: number; count: number }>);

  const lucroPorLote = Object.entries(lotesAgrupados).map(([nome, dados]) => ({
    nome: nome.length > 8 ? nome.substring(0, 8) + '..' : nome,
    lucro: dados.lucro,
    count: dados.count,
  }));

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
  };

  return (
    <div className="min-h-screen bg-surface pb-32">
      <Header />
      
      <main className="px-6 pt-4 max-w-5xl mx-auto space-y-8">
        <section>
          <div className="mb-2">
            <span className="font-label text-label-md uppercase tracking-widest text-secondary font-semibold">Resumo Financeiro</span>
          </div>
          <div className="flex flex-col gap-6">
            <div className="bg-primary-container p-8 rounded-xl relative overflow-hidden flex flex-col justify-between min-h-[180px]">
              <div className="relative z-10">
                <p className="font-body text-primary-fixed-dim opacity-80 text-sm">Investimento Total</p>
                <h2 className="font-headline text-display-lg text-primary-fixed leading-none mt-1" style={{ fontSize: '3.5rem' }}>
                  {formatCurrency(investimentoTotal)}
                </h2>
              </div>
              <div className="absolute -right-12 -top-12 w-64 h-64 bg-primary rounded-full opacity-20 blur-3xl"></div>
              <div className="relative z-10 flex justify-between items-end mt-4">
                <div className="flex gap-4">
                  <div className="bg-[#ffffff]/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/5">
                    <span className="text-xs text-white/60 block leading-tight">Receita Est.</span>
                    <span className="text-white font-bold">{formatCurrency(receitaEstimada)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-primary-fixed text-primary px-4 py-2 rounded-full font-bold">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
                  <span>{roiMedio.toFixed(1)}% ROI</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
                <span className="material-symbols-outlined text-primary-container mb-2">payments</span>
                <p className="text-xs font-semibold text-outline uppercase tracking-wider">Lucro Líquido</p>
                <p className="font-headline text-2xl text-primary font-bold mt-1">{formatCurrency(lucroTotal)}</p>
              </div>
              <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
                <span className="material-symbols-outlined text-primary-container mb-2">agriculture</span>
                <p className="text-xs font-semibold text-outline uppercase tracking-wider">Cabeças Ativas</p>
                <p className="font-headline text-2xl text-primary font-bold mt-1">{animais.length}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-surface-container-low p-6 rounded-xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline text-lg font-semibold text-primary">Composição de Custos</h3>
              <span className="material-symbols-outlined text-outline">pie_chart</span>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center py-4">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie
                    data={custoData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {custoData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="text-center mt-2">
                <span className="text-xs text-outline uppercase font-bold tracking-tighter">Total</span>
                <span className="block text-xl font-bold text-primary">{formatCurrency(custoTotal)}</span>
              </div>
            </div>
            <div className="mt-4 w-full space-y-3">
              {custoData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold">{item.value > 0 ? ((item.value / custoTotal) * 100).toFixed(0) : 0}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-7 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/5">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-headline text-lg font-semibold text-primary">Lucro por Lote</h3>
              <div className="flex gap-2">
                <span className="bg-surface-container-low px-3 py-1 rounded-full text-[10px] font-bold text-primary uppercase">Mensal</span>
              </div>
            </div>
            {lucroPorLote.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={lucroPorLote} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e1e3e4" vertical={false} />
                  <XAxis dataKey="nome" tick={{ fontSize: 10 }} stroke="#717973" />
                  <YAxis tick={{ fontSize: 10 }} stroke="#717973" tickFormatter={(v) => `R${(v/1000).toFixed(0)}k`} />
                  <Tooltip 
                    formatter={(value) => formatCurrency(Number(value))}
                    contentStyle={{ backgroundColor: '#fff', border: '1px solid #e1e3e4', borderRadius: '8px' }}
                  />
                  <Bar dataKey="lucro" fill="#c1ecd4" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[220px] flex items-center justify-center text-on-surface-variant">
                Nenhum dado de lote disponível
              </div>
            )}
            {lucroPorLote.length > 0 && (
              <div className="mt-6 flex items-center justify-between text-xs text-on-surface-variant font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>Melhor Performance ({lucroPorLote.reduce((a, b) => a.lucro > b.lucro ? a : b).nome})</span>
                </div>
                <span className="text-primary font-bold">+{(roiMedio).toFixed(1)}% vs Méd.</span>
              </div>
            )}
          </div>
        </section>

        <section className="bg-secondary-container p-6 rounded-xl flex items-center gap-6">
          <div className="flex-shrink-0 w-12 h-12 bg-on-secondary-container/10 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-on-secondary-container" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
          </div>
          <div>
            <h4 className="font-bold text-on-secondary-container text-sm uppercase tracking-wider">Insight do Digital Agronomist</h4>
            <p className="text-on-secondary-container/80 text-sm mt-1 leading-snug">
              Seu ROI atual está {roiMedio > 15 ? 'acima' : 'abaixo'} da média da região. 
              {roiMedio > 15 ? ' Considere aumentar o investimento nos lotes com melhor performance.' : ' Revise os custos variáveis para melhorar a lucratividade.'}
            </p>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
