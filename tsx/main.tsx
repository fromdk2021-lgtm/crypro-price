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
        const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=100&page=1");
     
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
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Найти монету"
      />
  
      {filteredCoins.length === 0 ? (
        <p>Монеты не найдены</p>
      ) : (
        filteredCoins.map((coin) => (
          <div key={coin.id} className="card-text">
            <p>Монета: {coin.name}</p>
            <p>Символ: {coin.symbol}</p>
            <p>Цена в USDT: {coin.current_price}</p>
            <img src={coin.image} alt={coin.name} />
          </div>
        ))
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<CoinList />);
