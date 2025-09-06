import axios from "axios";
import { Route, Routes } from 'react-router-dom';
import Header from "./components/Header";
import Drawer from "./components/Drawer";
import { useEffect, useState } from "react";
import AppContext from "./components/context";
import Home from "./components/pages/Home";
import Favorites from "./components/pages/Favorites";
import Orders from "./components/pages/Orders";



function App() {

  const [items, setItems] = useState([]);
  const [cardItems, setCardItems] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchValue, setSearchValue] = useState('');
  const [cardOpened, setCardOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(true);


  useEffect(() => {
    // fetch('https://68943e4ebe3700414e126aa4.mockapi.io/items')
    //   .then(res => res.json())
    //   .then(json => setItems(json))
    //   .catch(err => console.error("Ошибка при получении данных:", err));

    // axios.get('https://68943e4ebe3700414e126aa4.mockapi.io/items').then((res) => {
    //   setItems(res.data)
    // });
    // axios.get('https://68943e4ebe3700414e126aa4.mockapi.io/cart').then((res) => {
    //   setCardItems(res.data)
    // });
    // axios.get('https://68b1e78aa860fe41fd5feb60.mockapi.io/favorites').then((res) => {
    //   setFavorites(res.data)
    // })

    async function fetchData() {
      setIsLoading(true);
      const cartResponse = await axios.get('https://68943e4ebe3700414e126aa4.mockapi.io/cart');
      const favoritesResponse = await axios.get('https://68b1e78aa860fe41fd5feb60.mockapi.io/favorites');
      const itemsResponse = await axios.get('https://68943e4ebe3700414e126aa4.mockapi.io/items');

      setIsLoading(false);

      setCardItems(cartResponse.data)
      setFavorites(favoritesResponse.data)
      setItems(itemsResponse.data)
    }
    fetchData();
  }, []);

  const onAddToCard = async (obj) => {
    try {
      const findItem = cardItems.find((item) => Number(item.parentId) === Number(obj.id));
      if (findItem) {
        setCardItems(prev => prev.filter(item => Number(item.parentId) !== Number(obj.id)));
        axios.delete(`https://68943e4ebe3700414e126aa4.mockapi.io/cart/${findItem.id}`)
      } else {
        const { data } = await axios.post('https://68943e4ebe3700414e126aa4.mockapi.io/cart', obj);
        setCardItems(prev => [...prev, data]);
      }
    } catch (error) {
      alert("Ошибка");
    }
    console.log(cardItems);
  }

  const onRemoveItem = (id) => {
    axios.delete(`https://68943e4ebe3700414e126aa4.mockapi.io/cart/${id}`);
    setCardItems(prev => prev.filter(item => item.id !== id));
  }

  const onAddToFavorite = async (obj) => {
    try {
      if (favorites.find(faObj => Number(faObj.id) === Number(obj.id))) {
        axios.delete(`https://68b1e78aa860fe41fd5feb60.mockapi.io/favorites/${obj.id}`);
        setFavorites(prev => prev.filter((item) => Number(item.id) !== Number(obj.id)));
      } else {
        const { data } = await axios.post('https://68b1e78aa860fe41fd5feb60.mockapi.io/favorites', obj);
        setFavorites(prev => [...prev, data]);
      }
    } catch (error) {
      alert("Не удалось");
    }

  }

  const onChangeSearchInput = (event) => {
    setSearchValue(event.target.value);
  }

  const removeItemOnCard = (id) => {
    setCardItems(prevItems => prevItems.filter(item => item.id !== id));
  }

  const isItemAdded = (id) => {
    return cardItems.some((obj) => Number(obj.parentId) === Number(id))
  }

  return (
    <AppContext.Provider value={{ items, cardItems, favorites, isItemAdded, onAddToFavorite, setCardOpened, setCardItems, onAddToCard }}>
      <div className="wrapper clear">
        {cardOpened && <Drawer items={cardItems} onClose={() => setCardOpened(false)} onRemove={onRemoveItem} />}
        <Header onClickCard={() => setCardOpened(true)} />
        <Routes>
          <Route
            path="/"
            exact
            element={
              <Home
                items={items}
                cardItems={cardItems}
                searchValue={searchValue}
                setSearchValue={setSearchValue}
                onChangeSearchInput={onChangeSearchInput}
                onAddToFavorite={onAddToFavorite}
                onAddToCard={onAddToCard}
                removeItemOnCard={removeItemOnCard}
                isLoading={isLoading}
              />
            }>
          </Route>
          <Route path="/favorites" exact element={<Favorites onAddToFavorite={onAddToFavorite} />}></Route>
          <Route path="/orders" exact element={<Orders />}></Route>
        </Routes>
      </div >
    </AppContext.Provider>
  );
}

export default App;
