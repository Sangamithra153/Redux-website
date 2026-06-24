import React from 'react';
import Mens from '../Data/Mens';
import ProductCard from '../../component/ProductCard';

function Mens1() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Men's Collection</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {Mens.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Mens1;