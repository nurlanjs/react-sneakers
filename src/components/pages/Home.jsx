import Card from '../Card/Card';

function Home({
  items,
  searchValue,
  onChangeSearchInput,
  onAddToCard,
  onAddToFavorite,
  removeItemOnCard,
  isLoading,
}) {
  const renderItems = () => {
    const filtredItems = items.filter((item) =>
      item.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    return (isLoading ? [...Array(12)] : filtredItems).map((item, index) => (
      <Card
        key={index}
        // id={item.id}
        // parentId={item.id}
        // name={item.name}
        // price={item.price}
        // img={item.img}

        onFavorite={(obj) => onAddToFavorite(obj)}
        onPlus={(obj) => onAddToCard(obj)}
        notOnPlus={(id) => removeItemOnCard(id)}
        loading={isLoading}
        {...item}
      />
    ));
  };

  return (
    <div className='content p-40'>
      <div className='d-flex align-center mb-40 justify-between'>
        <h1>Все кровссовки</h1>
        <div className='search-block d-flex align-center'>
          <img
            src='/img/search.svg'
            alt='Search'
            width={14}
            height={14}
          />
          <input
            onChange={onChangeSearchInput}
            value={searchValue}
            type='text'
            placeholder='Поиск...'
          />
        </div>
      </div>
      <div className='d-flex flex-wrap'>{renderItems()}</div>
    </div>
  );
}

export default Home;
