import { useContext } from 'react';
import AppContext from './context';

const Info = ({ title, description, img }) => {
  const { setCardOpened } = useContext(AppContext);
  return (
    <div className='cartEmpty d-flex align-center justify-center flex-column flex'>
      <img
        src={img}
        alt=''
        className='mb-20'
        width={120}
        height={120}
      />
      <h2>{title}</h2>
      <p className='opacity-6'>{description}</p>
      <button
        onClick={() => setCardOpened(false)}
        className='greenButton'
      >
        <img
          src='/img/arrow.svg'
          alt='arrow'
        />
        Вернуться назад
      </button>
    </div>
  );
};

export default Info;
