import Coingecko from '@coingecko/coingecko-typescript';
import ReactDOM from 'react-dom/client';

const client = new Coingecko({
  demoAPIKey: 'CG-smzCq38wXMvD4KybgPKqLvJS',
  environment: 'demo',
});

interface CoinItem {
  id: string;
  symbol: string;
  price: number;
}

const response = await client.coins.markets.get({
  vs_currency: 'usd',
  ids: 'bitcoin,ethereum,solana',
});

const coinsArray: CoinItem[] = response.map((coin) => ({
  id: coin.id,
  symbol: coin.symbol.toUpperCase(),
  price: coin.current_price,
}));

function CoinList(props) {
  return (
    <div>
      {props.coinArray.map((coin) => (
        <div key={coin.id}>
          <p>{coin.id}</p>
          <p>{coin.symbol}</p>
          <p>{coin.price}</p>
        </div>
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CoinList coinArray={coinsArray} />);
