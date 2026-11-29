import React from 'react';
import './GoodsCard.css';

function GoodsCard(props) {
  return (
    <div className='goods-card'>
      <img src={props.image} alt={props.name} />
      <h4>{props.name}</h4>
      <p>Ціна: {props.price} грн</p>
    </div>
  );
}

export default GoodsCard;
