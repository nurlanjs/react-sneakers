import { useContext } from "react"
import AppContext from "../context"

export const useCart = () => {
    const { cardItems, setCardItems } = useContext(AppContext);
    const totalPrice = cardItems.reduce((sum, obj) => obj.price + sum, 0);

    return { cardItems, setCardItems, totalPrice }
}
