import ReactDOM from 'react-dom/client';
import React, { useState, useEffect } from 'react';

interface CoinItem {
    id: string;
    symbol: string;
    name: string;
    image: string;
    current_price: number;
}

function CoinList() {
  const [coins, setCoins] = useState<CoinItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(60);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  async function loadCoins() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=250&page=1");
   
      if(!response.ok){
        throw new Error(`Ошибка сервера: ${response.status}`);
      }

      const data: CoinItem[] = await response.json();
      setCoins(data);
      setSecondsLeft(60);
    }catch(e){
      setError(e instanceof Error ? e.message : "Неизвестная ошибка");
    }finally{
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCoins();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          loadCoins();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if(loading) return <p>Загрузка...</p>
  if(error) return <p>Не удалось загрузить данные: {error}</p>

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()) || coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center p-4 w-full">
      <div className="mb-6 flex items-center justify-center gap-3 w-full max-w-[400px]">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Найти монету"
          className="w-full border-2 border-black dark:border-slate-500 rounded-lg p-2 bg-white dark:bg-slate-800 text-black dark:text-white"
        />

        <button
            onClick={() => setDarkMode(!darkMode)}
            className="shrink-0 border-2 border-black dark:border-slate-500 rounded-lg px-4 py-2 font-medium bg-gray-100 dark:bg-slate-800 hover:opacity-80 cursor-pointer"
          >
            {darkMode ? "🌙" : "☀️"}
        </button>

        <button
          onClick={loadCoins}
          disabled={loading}
          className="border-2 border-black dark:border-slate-500 rounded-lg px-4 py-2 font-medium bg-gray-100 dark:bg-slate-800 hover:opacity-80 disabled:opacity-50 cursor-pointer"
        >
          {loading ? "⏳ Обновляем..." : "🔄 Обновить"}
        </button>

      </div>

      {error && <p className="text-red-500 mb-4">Не удалось загрузить данные: {error}</p>}

      {filteredCoins.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">Монеты не найдены</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-4 w-full">
          {filteredCoins.map((coin) => (
            <div
              key={coin.id}
              className="w-full max-w-[200px] border-2 border-black dark:border-slate-600 bg-white dark:bg-slate-800 rounded-lg p-4 flex flex-col items-center text-center"
            >
              <img src={coin.image} alt={coin.name} className="w-12 h-12 mb-2" />
              <p className="font-bold">{coin.name}</p>
              <p className="uppercase text-sm text-gray-600 dark:text-gray-400">{coin.symbol}</p>
              <p className="mt-1">${coin.current_price}</p>
            </div>
          ))}
        </div>
      )}
      
    </div>
  );  
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<CoinList />);
