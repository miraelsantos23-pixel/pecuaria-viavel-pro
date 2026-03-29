'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Animal {
  id: string;
  brinco: string;
  lote: string;
  raca: string;
  sexo: 'Macho' | 'Fêmea';
  pesoEntrada: number;
  precoCompra: number;
  custosVariaveis: number;
  dataEntrada: string;
  dataVenda?: string;
  pesoVenda?: number;
  precoArroba?: number;
  gmd?: number;
}

export interface Lote {
  id: string;
  nome: string;
  descricao?: string;
  dataCriacao: string;
}

export interface Custo {
  id: string;
  nome: string;
  tipo: 'Fixo' | 'Variavel';
  valor: number;
  data: string;
  recorrente?: boolean;
  periodo?: 'Mensal' | 'Trimestral' | 'Anual';
}

export interface Configuracoes {
  rendimentoCarcaca: number;
  cotacaoArroba: number;
}

interface StoreContextType {
  animais: Animal[];
  lotes: Lote[];
  custos: Custo[];
  configuracoes: Configuracoes;
  addAnimal: (animal: Omit<Animal, 'id'>) => void;
  updateAnimal: (id: string, animal: Partial<Animal>) => void;
  deleteAnimal: (id: string) => void;
  addLote: (lote: Omit<Lote, 'id' | 'dataCriacao'>) => void;
  addCusto: (custo: Omit<Custo, 'id'>) => void;
  deleteCusto: (id: string) => void;
  updateConfiguracoes: (config: Partial<Configuracoes>) => void;
  getCustoFixoTotal: () => number;
  getCustoVariavelTotal: () => number;
  getCustoPorAnimal: () => number;
  getCustoTotalAnimal: (animal: Animal) => number;
  getReceitaEstimada: (animal: Animal) => number;
  getLucroLiquido: (animal: Animal) => number;
  getROI: (animal: Animal) => number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEY = 'pecuaria_data';

const dadosIniciais: {
  animais: Animal[];
  lotes: Lote[];
  custos: Custo[];
  configuracoes: Configuracoes;
} = {
  animais: [
    {
      id: '1',
      brinco: 'NEL-2024-001',
      lote: 'CONFINAMENTO_A',
      raca: 'Nelore',
      sexo: 'Macho',
      pesoEntrada: 350,
      precoCompra: 5250,
      custosVariaveis: 450,
      dataEntrada: '2024-01-15',
      dataVenda: '2024-06-15',
      pesoVenda: 480,
      precoArroba: 320,
      gmd: 0.85
    },
    {
      id: '2',
      brinco: 'NEL-2024-002',
      lote: 'CONFINAMENTO_A',
      raca: 'Nelore',
      sexo: 'Macho',
      pesoEntrada: 340,
      precoCompra: 5100,
      custosVariaveis: 420,
      dataEntrada: '2024-01-20',
      dataVenda: '2024-06-20',
      pesoVenda: 475,
      precoArroba: 320,
      gmd: 0.82
    },
    {
      id: '3',
      brinco: 'BRA-2024-045',
      lote: 'ENGORDA_B',
      raca: 'Brangus',
      sexo: 'Macho',
      pesoEntrada: 400,
      precoCompra: 6400,
      custosVariaveis: 380,
      dataEntrada: '2024-02-01',
      dataVenda: '2024-07-01',
      pesoVenda: 542,
      precoArroba: 315,
      gmd: 0.75
    },
    {
      id: '4',
      brinco: 'NEL-2024-009',
      lote: 'CONFINAMENTO_A',
      raca: 'Nelore',
      sexo: 'Macho',
      pesoEntrada: 320,
      precoCompra: 4800,
      custosVariaveis: 520,
      dataEntrada: '2024-01-10',
      dataVenda: '2024-06-10',
      pesoVenda: 360,
      precoArroba: 300,
      gmd: 0.65
    },
  ],
  lotes: [
    { id: '1', nome: 'CONFINAMENTO_A', descricao: 'Confinamento primeiro ciclo 2024', dataCriacao: '2024-01-01' },
    { id: '2', nome: 'ENGORDA_B', descricao: 'Engorda a pasto', dataCriacao: '2024-02-01' },
  ],
  custos: [
    { id: '1', nome: 'Mão de Obra', tipo: 'Fixo', valor: 12450, data: '2024-01-01', recorrente: true, periodo: 'Mensal' },
    { id: '2', nome: 'Arrendamento', tipo: 'Fixo', valor: 45000, data: '2024-01-01', recorrente: true, periodo: 'Trimestral' },
    { id: '3', nome: 'Energia Elétrica', tipo: 'Variavel', valor: 1890.45, data: '2024-01-15', recorrente: true, periodo: 'Mensal' },
    { id: '4', nome: 'Vacinação', tipo: 'Variavel', valor: 2500, data: '2024-02-01' },
    { id: '5', nome: 'Ração', tipo: 'Variavel', valor: 15000, data: '2024-03-01' },
  ],
  configuracoes: {
    rendimentoCarcaca: 50,
    cotacaoArroba: 320,
  }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [animais, setAnimais] = useState<Animal[]>([]);
  const [lotes, setLotes] = useState<Lote[]>([]);
  const [custos, setCustos] = useState<Custo[]>([]);
  const [configuracoes, setConfiguracoes] = useState<Configuracoes>({
    rendimentoCarcaca: 50,
    cotacaoArroba: 320,
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const data = JSON.parse(saved);
          setAnimais(data.animais || []);
          setLotes(data.lotes || []);
          setCustos(data.custos || []);
          setConfiguracoes(data.configuracoes || dadosIniciais.configuracoes);
        } catch {
          setAnimais(dadosIniciais.animais);
          setLotes(dadosIniciais.lotes);
          setCustos(dadosIniciais.custos);
        }
      } else {
        setAnimais(dadosIniciais.animais);
        setLotes(dadosIniciais.lotes);
        setCustos(dadosIniciais.custos);
      }
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded && typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ animais, lotes, custos, configuracoes }));
    }
  }, [animais, lotes, custos, configuracoes, loaded]);

  const addAnimal = (animal: Omit<Animal, 'id'>) => {
    const newAnimal = { ...animal, id: Date.now().toString() };
    setAnimais(prev => [...prev, newAnimal]);
  };

  const updateAnimal = (id: string, animal: Partial<Animal>) => {
    setAnimais(prev => prev.map(a => a.id === id ? { ...a, ...animal } : a));
  };

  const deleteAnimal = (id: string) => {
    setAnimais(prev => prev.filter(a => a.id !== id));
  };

  const addLote = (lote: Omit<Lote, 'id' | 'dataCriacao'>) => {
    const newLote = { ...lote, id: Date.now().toString(), dataCriacao: new Date().toISOString().split('T')[0] };
    setLotes(prev => [...prev, newLote]);
  };

  const addCusto = (custo: Omit<Custo, 'id'>) => {
    const newCusto = { ...custo, id: Date.now().toString() };
    setCustos(prev => [...prev, newCusto]);
  };

  const deleteCusto = (id: string) => {
    setCustos(prev => prev.filter(c => c.id !== id));
  };

  const updateConfiguracoes = (config: Partial<Configuracoes>) => {
    setConfiguracoes(prev => ({ ...prev, ...config }));
  };

  const getCustoFixoTotal = () => {
    return custos
      .filter(c => c.tipo === 'Fixo')
      .reduce((sum, c) => sum + c.valor, 0);
  };

  const getCustoVariavelTotal = () => {
    return custos
      .filter(c => c.tipo === 'Variavel')
      .reduce((sum, c) => sum + c.valor, 0);
  };

  const getCustoPorAnimal = () => {
    if (animais.length === 0) return 0;
    return getCustoFixoTotal() / animais.length;
  };

  const getCustoTotalAnimal = (animal: Animal) => {
    const custoFixoRateado = getCustoPorAnimal();
    return animal.precoCompra + animal.custosVariaveis + custoFixoRateado;
  };

  const getReceitaEstimada = (animal: Animal) => {
    if (!animal.pesoVenda || !animal.precoArroba) return 0;
    const pesoArroba = (animal.pesoVenda * (configuracoes.rendimentoCarcaca / 100)) / 15;
    return pesoArroba * animal.precoArroba;
  };

  const getLucroLiquido = (animal: Animal) => {
    const custoTotal = getCustoTotalAnimal(animal);
    const receita = getReceitaEstimada(animal);
    return receita - custoTotal;
  };

  const getROI = (animal: Animal) => {
    const custoTotal = getCustoTotalAnimal(animal);
    if (custoTotal === 0) return 0;
    const lucro = getLucroLiquido(animal);
    return (lucro / custoTotal) * 100;
  };

  return (
    <StoreContext.Provider value={{
      animais,
      lotes,
      custos,
      configuracoes,
      addAnimal,
      updateAnimal,
      deleteAnimal,
      addLote,
      addCusto,
      deleteCusto,
      updateConfiguracoes,
      getCustoFixoTotal,
      getCustoVariavelTotal,
      getCustoPorAnimal,
      getCustoTotalAnimal,
      getReceitaEstimada,
      getLucroLiquido,
      getROI,
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
