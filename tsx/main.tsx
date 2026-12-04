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

  useEffect(() => {
    async function loadCoins() {
      try {
        const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=250&page=1");
     
        if(!response.ok){
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data: CoinItem[] = await response.json();
        setCoins(data);
      }catch(e){
        setError(e instanceof Error ? e.message : "Неизвестная ошибка");
      }finally{
        setLoading(false);
      }
    }

    loadCoins();
  }, []);

  if(loading) return <p>Загрузка...</p>
  if(error) return <p>Не удалось загрузить данные: {error}</p>

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase()) || coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center p-4 w-full">
      
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Найти монету"
        className="mb-6 w-full max-w-[300px] border-2 border-black rounded-lg p-2"
      />

      {filteredCoins.length === 0 ? (
        <p className="text-center text-gray-500">Монеты не найдены</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-4 w-full">
          {filteredCoins.map((coin) => (
            <div
              key={coin.id}
              className="card-text w-full max-w-[200px] border-2 border-black rounded-lg p-4 flex flex-col items-center"
            >
              <img src={coin.image} alt={coin.name} className="w-12 h-12 mb-2" />
              <p className="font-bold">{coin.name}</p>
              <p className="uppercase text-sm">{coin.symbol}</p>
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
