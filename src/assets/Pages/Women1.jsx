import React from 'react';
import Womens from '../Data/Womens';
import ProductCard from '../../component/ProductCard';

function Women1() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Women's Collection</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {Womens.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}
      </div>
    </div>
  );
}

export default Women1;