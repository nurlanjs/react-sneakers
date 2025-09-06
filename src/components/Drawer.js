import { useState } from "react";
import Info from "./Info";
import axios from "axios";
import { useCart } from "./hooks/useCart";

function Drawer({ onClose, onRemove, items = [] }) {
    const { cardItems, setCardItems, totalPrice } = useCart();

    const [orderId, setOrderID] = useState(0);
    const [isOrderComlete, setIsOrderComlete] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const onClickOrder = async () => {
        try {
            setIsLoading(true);
            const { data } = await axios.post('https://68b1e78aa860fe41fd5feb60.mockapi.io/orders', {
                items: cardItems
            });

            setOrderID(data.id)
            setIsOrderComlete(true);
            setCardItems([]);

            for (let i = 0; i < cardItems.length; i++) {
                const item = cardItems[i];
                await axios.delete('https://68943e4ebe3700414e126aa4.mockapi.io/cart/' + item.id);
                await delay(1000);
            }


        } catch (error) {
            alert("Не удалось создать заказ!");
        }
        setIsLoading(false);
    }

    return (
        <div className="overlay">
            <div className="drawer">
                <h2 className="d-flex justify-between mb-30">
                    Корзина <img onClick={onClose} className="cu-p" src="/img/btn-remove.svg" alt="Remove" width={32} height={32} />
                </h2>

                {
                    items.length > 0 ? (
                        <>
                            <div className="items">
                                {
                                    items.map((item) => (
                                        <div key={item.id} className="cartItem d-flex align-center mb-20">
                                            <div className="cartItemImg" style={{ backgroundImage: `url(${item.img})` }}></div>
                                            <div className="mr-20 flex" >
                                                <p className="mb-5">{item.name}</p>
                                                <b>{item.price} руб.</b>
                                            </div>
                                            <img onClick={() => onRemove(item.id)} className="removeBtn" src="/img/btn-remove.svg" alt="Remove" width={32} height={32} />
                                        </div>
                                    ))
                                }
                            </div>
                            <div className="cartTotalBlock">
                                <ul className="">
                                    <li>
                                        <span>Итого: </span>
                                        <div></div>
                                        <b>{totalPrice} руб.</b>
                                    </li>
                                    <li>
                                        <span>Налог 5%: </span>
                                        <div></div>
                                        <b>{Math.round(totalPrice * 0.05)} руб.</b>
                                    </li>
                                </ul>
                                <button disabled={isLoading} className="greenButton" onClick={onClickOrder} >Оформить заказ <img src="/img/arrow.svg" alt="" /></button>
                            </div>
                        </>

                    ) : (
                        <Info
                            title={isOrderComlete ? "Заказ оформлен!" : "Корзина пустая"}
                            description={isOrderComlete ? `Ваш заказ №${orderId} скоро будет передан курьерской доставке` : "Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ."}
                            img={isOrderComlete ? "/img/complete-order.jpg" : '/img/empty-cart.jpg'}
                        />
                    )
                }
            </div>
        </div >
    );
}

export default Drawer;