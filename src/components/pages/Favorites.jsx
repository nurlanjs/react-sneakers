import { useContext } from 'react';
import Card from '../Card/Card';
import AppContext from '../context';

function Favorites({ onAddToFavorite }) {
  const { favorites } = useContext(AppContext);

  return (
    <div className='content p-40'>
      <div className='d-flex align-center mb-40 justify-between'>
        <h1>Мои закладки</h1>
      </div>
      <div className='d-flex flex-wrap'>
        {favorites.map((item) => {
          return (
            <Card
              key={item.id}
              {...item}
              favorited={true}
              onFavorite={onAddToFavorite}
            />
          );
        })}
      </div>
    </div>
  );
}

export default Favorites;
