import React from 'react';
import Kids from '../Data/Kids';
import ProductCard from '../../component/ProductCard';

function Kids1() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Kids Collection</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {Kids.map((item) => (
          <ProductCard   
          key={item.id}
          product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Kids1;