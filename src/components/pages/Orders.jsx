import { useContext, useEffect, useState } from 'react';
import Card from '../Card/Card';
import axios from 'axios';
import AppContext from '../context';

function Orders() {
  const { onAddToFavorite, onAddToCard } = useContext(AppContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get('https://68b1e78aa860fe41fd5feb60.mockapi.io/orders');
        setOrders(data.reduce((prev, obj) => [...prev, ...obj.items], []));
        setIsLoading(false);
      } catch (error) {
        alert('Ошибка');
      }
    })();
  }, []);
  return (
    <div className='content p-40'>
      <div className='d-flex align-center mb-40 justify-between'>
        <h1>Мои заказы</h1>
      </div>
      <div className='d-flex flex-wrap'>
        {(isLoading ? [...Array(6)] : orders).map((item, index) => {
          return (
            <Card
              key={index}
              onFavorite={(obj) => onAddToFavorite(obj)}
              loading={isLoading}
              {...item}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Orders;
