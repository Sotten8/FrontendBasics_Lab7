import React from 'react';
import GoodsCard from './GoodsCard';
import goods from '../data/goods';
import './GoodsList.css';

function GoodsList() {
  return (
    <section>
      <h2 className='goods-title'>Галерея товарів:</h2>
      <div className='goods-gallery'>
        {goods.map((item) => (
          <GoodsCard
            key={item.id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
}

export default GoodsList;
