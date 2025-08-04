// src/components/Image.js
import React from 'react';
import product from '../product';
import Card from 'react-bootstrap/Card';

function Image() {
  return <Card.Img variant="top" src={product.image} alt="product" style={{ objectFit: 'cover', height: '250px' }} />;
}

export default Image;

