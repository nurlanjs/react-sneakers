import { useState, useContext } from 'react';
import ContentLoader from "react-content-loader"
import styles from './Card.module.scss';
import AppContext from '../context';

function Card({ id, name, img, price, onFavorite, onPlus, favorited = false, loading = false }) {

    const { isItemAdded } = useContext(AppContext);
    const [isFavorite, setIsFavorite] = useState(favorited);
    const itemObj = { id, parentId: id, name, img, price }

    const onClickPlus = () => {
        onPlus(itemObj);
    }

    const onClickFavorte = () => {
        onFavorite(itemObj);
        setIsFavorite(!isFavorite);
    }

    return (

        <div className={styles.card}>

            {loading ? <ContentLoader
                speed={2}
                width={150}
                height={187}
                viewBox="0 0 150 187"
                backgroundColor="#f3f3f3"
                foregroundColor="#ecebeb"
            >
                <rect x="0" y="0" rx="10" ry="10" width="150" height="90" />
                <rect x="0" y="106" rx="3" ry="3" width="150" height="15" />
                <rect x="0" y="125" rx="3" ry="3" width="93" height="15" />
                <rect x="0" y="162" rx="8" ry="8" width="80" height="24" />
                <rect x="114" y="154" rx="8" ry="8" width="32" height="32" />
            </ContentLoader> : <>
                <div className={styles.favorite}>
                    <img src={isFavorite ? "/img/heart-liked.svg" : "/img/heart-unliked.svg"} alt="Unliked" width={32} height={32} onClick={onClickFavorte} />
                </div>
                <img src={img} alt="" width={133} height={112} />
                <h5>{name}</h5>
                <div className="d-flex justify-between align-center">
                    <div className="d-flex flex-column">
                        <span>Цена:</span>
                        <b>{price} руб.</b></div>
                    {onPlus && (<img
                        className="plus"
                        src={isItemAdded(id) ? "/img/btn-checked.svg" : "/img/btn-plus.svg"}
                        alt=""
                        onClick={onClickPlus} />)}
                </div>
            </>
            }
        </div>
    )
}

export default Card;