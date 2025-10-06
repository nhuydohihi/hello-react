import React from 'react';
import './index.css';
import Header from './components/Header';
import Banner from './components/Banner';
import About from './components/About';
import Categories from './components/Categories';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <Banner />
      <About />
      <Categories />
      <Footer />
    </div>
  );
}

export default App;
