import React from 'react';

function Categories() {
  const categories = [
    { name: 'Technology', description: 'Latest tech news and tutorials.' },
    { name: 'Lifestyle', description: 'Tips for a healthy and productive life.' },
    { name: 'Education', description: 'Learning resources and study tips.' }
  ];

  return (
    <section id="categories" className="categories">
      <h2>Categories</h2>
      <div className="category-list">
        {categories.map((cat, index) => (
          <div key={index} className="category-card">
            <h3>{cat.name}</h3>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
