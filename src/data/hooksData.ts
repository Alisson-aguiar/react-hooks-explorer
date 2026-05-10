export interface HookData {
    name: string;
    description: string;
    usage: string;
    example: string;
    category: 'state' | 'effect' | 'context' | 'ref' | 'performance' | 'custom';
    difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export const hooksData: HookData[] = [
    {
        name: 'useState',
        description: 'Gerencia estados locais em componentes funcionais',
        usage: 'Contador, formulários, toggles, estados de UI',
        category: 'state',
        difficulty: 'beginner',
        example: `const [count, setCount] = useState<number>(0);
const [user, setUser] = useState<User | null>(null);
const [isLoading, setIsLoading] = useState(false);`
    },
    {
        name: 'useEffect',
        description: 'Executa efeitos colaterais após renderização',
        usage: 'APIs, subscriptions, DOM manipulations',
        category: 'effect',
        difficulty: 'beginner',
        example: `useEffect(() => {
  fetchData();
  const subscription = subscribe();
  
  return () => {
    subscription.unsubscribe();
  };
}, [dependency]);`
    },
    {
        name: 'useContext',
        description: 'Compartilha dados entre componentes sem prop drilling',
        usage: 'Temas, autenticação, idioma',
        category: 'context',
        difficulty: 'intermediate',
        example: `const ThemeContext = createContext<Theme>('light');
const theme = useContext(ThemeContext);`
    },
    {
        name: 'useRef',
        description: 'Mantém valores mutáveis entre renderizações',
        usage: 'Referências DOM, timers, valores anteriores',
        category: 'ref',
        difficulty: 'intermediate',
        example: `const inputRef = useRef<HTMLInputElement>(null);
const previousValue = useRef<string>();

useEffect(() => {
  inputRef.current?.focus();
}, []);`
    },
    {
        name: 'useMemo',
        description: 'Memoriza valores computados pesados',
        usage: 'Cálculos complexos, filtros, ordenações',
        category: 'performance',
        difficulty: 'intermediate',
        example: `const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);`
    },
    {
        name: 'useCallback',
        description: 'Memoriza funções para evitar recriações',
        usage: 'Handlers otimizados, callbacks memoizados',
        category: 'performance',
        difficulty: 'intermediate',
        example: `const memoizedCallback = useCallback(
  () => {
    doSomething(a, b);
  },
  [a, b],
);`
    },
    {
        name: 'useReducer',
        description: 'Gerencia estados complexos com reducers',
        usage: 'Formulários complexos, carrinhos, wizards',
        category: 'state',
        difficulty: 'advanced',
        example: `const [state, dispatch] = useReducer(reducer, {
  count: 0,
  items: []
});

dispatch({ type: 'ADD_ITEM', payload: newItem });`
    },
    {
        name: 'Custom Hooks',
        description: 'Encapsula lógica reutilizável em hooks próprios',
        usage: 'useLocalStorage, useDebounce, useFetch',
        category: 'custom',
        difficulty: 'advanced',
        example: `function useDebounce<T>(value: T, delay: number) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  
  return debouncedValue;
}`
    }
];