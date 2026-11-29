import React, { useState } from 'react';
import './Image.css';

const CITY_URL = 'https://yaremcha-miskrada.gov.ua/';
const IMAGE_URL =
  'https://tourinform.org.ua/media/posts/d276d28f-6668-4080-b7a5-7461dc7638d3/1776096626868-sv9uj080tra.jpg';

function Image() {
  const [widths, setWidths] = useState([960]);

  const addImage = () => {
    const lastWidth = widths[widths.length - 1] || 960;
    setWidths([...widths, lastWidth]);
  };

  const increaseImages = () => {
    setWidths(widths.map((width) => width + 30));
  };

  const decreaseImages = () => {
    setWidths(widths.map((width) => Math.max(width - 30, 30)));
  };

  const deleteImage = () => {
    setWidths(widths.slice(0, -1));
  };

  return (
    <div>
      {widths.map((width, index) => (
        <a key={index} href={CITY_URL} target='_blank' rel='noreferrer'>
          <img
            className='city-img'
            src={IMAGE_URL}
            alt='Яремче'
            style={{ width: width }}
          />
        </a>
      ))}

      <div id='button-container'>
        <button id='add-button' type='button' onClick={addImage}>
          Додати
        </button>
        <button id='increase-button' type='button' onClick={increaseImages}>
          Збільшити
        </button>
        <button id='decrease-button' type='button' onClick={decreaseImages}>
          Зменшити
        </button>
        <button id='delete-button' type='button' onClick={deleteImage}>
          Видалити
        </button>
      </div>
    </div>
  );
}

export default Image;
