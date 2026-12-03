import Coingecko from '@coingecko/coingecko-typescript';
import ReactDOM from 'react-dom/client';
import React, { useState, useEffect } from 'react';

// const client = new Coingecko({
//   demoAPIKey: 'CG-smzCq38wXMvD4KybgPKqLvJS',
//   environment: 'demo',
// });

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

  useEffect(() => {
    async function loadCoins() {
      try {
        const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page=1");
     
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

  if(loading){
    return <p>Загрузка...</p>
  }

  if(error){
    return <p>Не удалось загрузить данные: {error}</p>
  }

  if(coins.length === 0){
    return <p>Монеты не найдены</p>
  }

  return (
    <div>
      {coins.map((coin) => (
        <div key={coin.id} className="card-text">
          <p>Монета: {coin.name}</p>
          <p>Символ: {coin.symbol}</p>
          <p>Цена в USDT: {coin.current_price}</p>
          <img src={coin.image} alt="" />
        </div>
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<CoinList />);
