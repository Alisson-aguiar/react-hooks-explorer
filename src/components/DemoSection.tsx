import React, { useState, useEffect, useMemo, useCallback, useRef, createContext, useContext } from 'react';
import { Play, RefreshCw, Terminal, Sparkles } from 'lucide-react';

// Context para demonstração
const ThemeContext = createContext<{ theme: string; toggleTheme: () => void }>({
    theme: 'light',
    toggleTheme: () => { }
});

const DemoSection: React.FC = () => {
    const [activeDemo, setActiveDemo] = useState<string>('useState');
    const [theme, setTheme] = useState('light');
    const inputRef = useRef<HTMLInputElement>(null) as React.RefObject<HTMLInputElement>

    const toggleTheme = useCallback(() => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }, []);

    const demos = {
        useState: <CounterDemo />,
        useEffect: <EffectDemo />,
        useContext: (
            <ThemeContext.Provider value={{ theme, toggleTheme }}>
                <ContextDemo />
            </ThemeContext.Provider>
        ),
        useRef: <RefDemo inputRef={inputRef} />,
        useMemo: <MemoDemo />,
        useCallback: <CallbackDemo />,
        useReducer: <ReducerDemo />,
        custom: <CustomHookDemo />
    };

    return (
        <div className="mt-12">
            <div className="text-center mb-8">
                <Sparkles className="inline-block text-yellow-400 mb-4" size={40} />
                <h2 className="text-3xl font-bold gradient-text mb-2">
                    Demonstrações Interativas
                </h2>
                <p className="text-gray-400">Veja os hooks em ação com exemplos reais</p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center mb-8">
                {Object.keys(demos).map((demo) => (
                    <button
                        key={demo}
                        onClick={() => setActiveDemo(demo)}
                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activeDemo === demo
                                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                    >
                        {demo}
                    </button>
                ))}
            </div>

            <div className="glass-effect rounded-2xl p-8 min-h-[400px]">
                <div className="flex items-center gap-2 mb-6">
                    <Terminal size={20} className="text-green-400" />
                    <span className="text-sm text-gray-400">Demo em execução: {activeDemo}</span>
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-auto" />
                </div>
                <div className="animate-fade-in">
                    {demos[activeDemo as keyof typeof demos]}
                </div>
            </div>
        </div>
    );
};

// Componentes de Demonstração (exemplos complexos)
const CounterDemo: React.FC = () => {
    const [count, setCount] = useState<number>(0);
    const [history, setHistory] = useState<number[]>([0]);
    const [step, setStep] = useState(1);

    const increment = () => {
        setCount(prev => {
            const newValue = prev + step;
            setHistory(h => [...h, newValue]);
            return newValue;
        });
    };

    const decrement = () => {
        setCount(prev => {
            const newValue = Math.max(0, prev - step);
            setHistory(h => [...h, newValue]);
            return newValue;
        });
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <div className="text-6xl font-bold text-white mb-4 animate-float">{count}</div>
                <div className="flex gap-4 justify-center">
                    <button onClick={decrement} className="px-6 py-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-colors font-bold text-xl">
                        -
                    </button>
                    <button onClick={increment} className="px-6 py-3 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500/30 transition-colors font-bold text-xl">
                        +
                    </button>
                </div>
                <div className="mt-4">
                    <label className="text-sm text-gray-400 mr-2">Step:</label>
                    <input
                        type="number"
                        value={step}
                        onChange={(e) => setStep(Number(e.target.value))}
                        className="bg-white/10 rounded-lg px-3 py-1 text-white w-20 text-center"
                    />
                </div>
                <button
                    onClick={() => { setCount(0); setHistory([0]); }}
                    className="mt-4 px-4 py-2 bg-white/10 text-gray-300 rounded-lg hover:bg-white/20 transition-colors flex items-center gap-2 mx-auto"
                >
                    <RefreshCw size={16} />
                    Reset
                </button>
            </div>
            <div className="text-sm text-gray-400">
                <p>Histórico: {history.join(' → ')}</p>
            </div>
        </div>
    );
};

const EffectDemo: React.FC = () => {
    const [data, setData] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                await new Promise(resolve => setTimeout(resolve, 2000));

                const mockData = [
                    'https://jsonplaceholder.typicode.com/posts/1',
                    'https://jsonplaceholder.typicode.com/posts/2',
                    'https://jsonplaceholder.typicode.com/posts/3'
                ];

                setData(mockData);
                setError(null);
            } catch (err) {
                setError('Erro ao carregar dados');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="space-y-4">
            {loading && (
                <div className="flex items-center gap-3 text-blue-400">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400" />
                    <span>Carregando dados da API...</span>
                </div>
            )}

            {error && (
                <div className="bg-red-500/20 text-red-400 p-4 rounded-xl">
                    {error}
                </div>
            )}

            {!loading && !error && (
                <div className="space-y-3">
                    {data.map((url, index) => (
                        <div key={index} className="bg-white/5 rounded-xl p-4 animate-slide-up" style={{ animationDelay: `${index * 200}ms` }}>
                            <p className="text-green-400 font-mono text-sm">{url}</p>
                        </div>
                    ))}
                    <p className="text-sm text-gray-400 mt-4">
                        ✓ Dados carregados com sucesso (simulação)
                    </p>
                </div>
            )}
        </div>
    );
};

const ContextDemo: React.FC = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <div className={`p-8 rounded-xl transition-all duration-300 ${theme === 'dark' ? 'bg-gray-800' : 'bg-yellow-50'
            }`}>
            <h3 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}>
                Tema: {theme}
            </h3>
            <button
                onClick={toggleTheme}
                className={`px-6 py-3 rounded-xl font-medium transition-all ${theme === 'dark'
                        ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
            >
                Alternar Tema
            </button>
            <p className={`mt-4 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>
                O tema está sendo compartilhado via Context API
            </p>
        </div>
    );
};

const RefDemo: React.FC<{ inputRef: React.RefObject<HTMLInputElement> }> = ({ inputRef }) => {
    const renderCount = useRef(0);
    const [text, setText] = useState('');

    renderCount.current += 1;

    const focusInput = () => {
        inputRef.current?.focus();
    };

    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <input
                    ref={inputRef}
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full bg-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Digite algo..."
                />
                <button
                    onClick={focusInput}
                    className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors"
                >
                    Focar Input
                </button>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
                <p className="text-gray-300">Renderizações: <span className="text-yellow-400">{renderCount.current}</span></p>
                <p className="text-sm text-gray-500 mt-2">
                    useRef mantém o valor entre renderizações sem causar re-render
                </p>
            </div>
        </div>
    );
};

const MemoDemo: React.FC = () => {
    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);

    const expensiveCalculation = useMemo(() => {
        console.log('Calculando...');
        let result = 0;
        for (let i = 0; i < 1000000; i++) {
            result += Math.random();
        }
        return { value: result, inputs: { number } };
    }, [number]);

    return (
        <div className="space-y-4">
            <div className="flex gap-4 items-center">
                <input
                    type="number"
                    value={number}
                    onChange={(e) => setNumber(parseInt(e.target.value) || 0)}
                    className="bg-white/10 rounded-xl px-4 py-3 text-white w-32"
                />
                <button
                    onClick={() => setDark(!dark)}
                    className={`px-4 py-3 rounded-xl ${dark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
                        }`}
                >
                    Alternar UI (não recalcula)
                </button>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
                <p className="text-gray-300">
                    Resultado memorizado: <span className="text-blue-400 font-mono">
                        {expensiveCalculation.value.toFixed(4)}
                    </span>
                </p>
                <p className="text-sm text-gray-500 mt-2">
                    Só recalcula quando "number" muda
                </p>
            </div>
        </div>
    );
};

const CallbackDemo: React.FC = () => {
    const [count, setCount] = useState(0);
    const [otherState, setOtherState] = useState(false);

    const increment = useCallback(() => {
        setCount(c => c + 1);
    }, []);

    return (
        <div className="space-y-4">
            <div className="text-4xl font-bold text-white text-center">{count}</div>
            <div className="flex gap-4 justify-center">
                <MemoizedButton onClick={increment} label="Incrementar" />
                <button
                    onClick={() => setOtherState(!otherState)}
                    className="px-4 py-2 bg-white/10 rounded-lg text-gray-300 hover:bg-white/20 transition-colors"
                >
                    Toggle State: {otherState ? 'ON' : 'OFF'}
                </button>
            </div>
            <p className="text-sm text-gray-500 text-center">
                O botão "Incrementar" não re-renderiza quando o outro state muda
            </p>
        </div>
    );
};

const MemoizedButton = React.memo<{ onClick: () => void; label: string }>(
    ({ onClick, label }) => {
        console.log('Button rendered');
        return (
            <button
                onClick={onClick}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
                {label}
            </button>
        );
    }
);

const ReducerDemo: React.FC = () => {
    interface CartState {
        items: { id: number; name: string; price: number; quantity: number }[];
        total: number;
    }

    type CartAction =
        | { type: 'ADD_ITEM'; payload: { id: number; name: string; price: number } }
        | { type: 'REMOVE_ITEM'; payload: { id: number } }
        | { type: 'CLEAR_CART' };

    const cartReducer = (state: CartState, action: CartAction): CartState => {
        switch (action.type) {
            case 'ADD_ITEM': {
                const existingItem = state.items.find(item => item.id === action.payload.id);
                if (existingItem) {
                    return {
                        items: state.items.map(item =>
                            item.id === action.payload.id
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        ),
                        total: state.total + action.payload.price
                    };
                }
                return {
                    items: [...state.items, { ...action.payload, quantity: 1 }],
                    total: state.total + action.payload.price
                };
            }
            case 'REMOVE_ITEM': {
                const item = state.items.find(item => item.id === action.payload.id);
                if (!item) return state;
                return {
                    items: item.quantity > 1
                        ? state.items.map(i => i.id === action.payload.id ? { ...i, quantity: i.quantity - 1 } : i)
                        : state.items.filter(i => i.id !== action.payload.id),
                    total: state.total - item.price
                };
            }
            case 'CLEAR_CART':
                return { items: [], total: 0 };
            default:
                return state;
        }
    };

    const [state, dispatch] = React.useReducer(cartReducer, { items: [], total: 0 });

    const products = [
        { id: 1, name: 'React Book', price: 49.90 },
        { id: 2, name: 'TypeScript Course', price: 79.90 },
        { id: 3, name: 'Tailwind UI Kit', price: 29.90 }
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {products.map(product => (
                    <div key={product.id} className="bg-white/5 rounded-xl p-4">
                        <h4 className="text-white font-semibold">{product.name}</h4>
                        <p className="text-blue-400 mt-1">R$ {product.price.toFixed(2)}</p>
                        <button
                            onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
                            className="mt-3 w-full px-3 py-2 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors text-sm"
                        >
                            Adicionar
                        </button>
                    </div>
                ))}
            </div>

            <div className="bg-white/5 rounded-xl p-4">
                <h3 className="text-white font-bold mb-4">Carrinho</h3>
                {state.items.length === 0 ? (
                    <p className="text-gray-500">Carrinho vazio</p>
                ) : (
                    <>
                        {state.items.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-2 border-b border-white/5">
                                <span className="text-gray-300">{item.name} x{item.quantity}</span>
                                <button
                                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: { id: item.id } })}
                                    className="text-red-400 hover:text-red-300 text-sm"
                                >
                                    Remover
                                </button>
                            </div>
                        ))}
                        <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                            <span className="text-white font-bold">Total:</span>
                            <span className="text-green-400 font-bold">R$ {state.total.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => dispatch({ type: 'CLEAR_CART' })}
                            className="mt-4 w-full px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                            Limpar Carrinho
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

const CustomHookDemo: React.FC = () => {
    // Custom hook: useLocalStorage
    const useLocalStorage = <T,>(key: string, initialValue: T) => {
        const [storedValue, setStoredValue] = useState<T>(() => {
            try {
                const item = window.localStorage.getItem(key);
                return item ? JSON.parse(item) : initialValue;
            } catch (error) {
                return initialValue;
            }
        });

        const setValue = (value: T | ((val: T) => T)) => {
            try {
                const valueToStore = value instanceof Function ? value(storedValue) : value;
                setStoredValue(valueToStore);
                window.localStorage.setItem(key, JSON.stringify(valueToStore));
            } catch (error) {
                console.error(error);
            }
        };

        return [storedValue, setValue] as const;
    };

    // Custom hook: useDebounce
    const useDebounce = <T,>(value: T, delay: number) => {
        const [debouncedValue, setDebouncedValue] = useState(value);

        useEffect(() => {
            const timer = setTimeout(() => setDebouncedValue(value), delay);
            return () => clearTimeout(timer);
        }, [value, delay]);

        return debouncedValue;
    };

    const [name, setName] = useLocalStorage('name', '');
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 500);

    return (
        <div className="space-y-6">
            <div>
                <h4 className="text-white font-semibold mb-3">useLocalStorage</h4>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white/10 rounded-xl px-4 py-3 text-white mb-2"
                    placeholder="Digite algo (persiste no localStorage)"
                />
                <p className="text-sm text-gray-400">
                    Valor salvo: <span className="text-blue-400">{name || 'vazio'}</span>
                </p>
            </div>

            <div className="border-t border-white/10 pt-6">
                <h4 className="text-white font-semibold mb-3">useDebounce</h4>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white/10 rounded-xl px-4 py-3 text-white mb-2"
                    placeholder="Digite para ver o debounce..."
                />
                <p className="text-sm text-gray-400">
                    Valor com debounce: <span className="text-blue-400">{debouncedSearch || 'aguardando...'}</span>
                </p>
            </div>
        </div>
    );
};

export default DemoSection;