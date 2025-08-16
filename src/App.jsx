// src/App.jsx
import React from "react";
import ProductCard from "./ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTGO-qpcPo3_gmpEc62wPoJCoCbOXKpSK5Gd_e7UNs4hv5nvEf-yamXDCkZkwFIEmkvUn4FDYD0tbQn94eOb3wIkOxnNcwpKpTi1HzFM7qNZrkUJ7NvEvTQcPw",
      name: "foundation",
      price: 731,
      description: "Para mo white imong feys",
    },
    {
      id: 2,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSUlZ6x9OVdxLRHUE8Evy4tzhVkBBgKw5tpRbi6cistHOl65458SHfdFnwcmRWUpAC4uVxFfIomSVjZVCj1c-k4Ou49hKg6eC9eroc5izWlBFZIc1GbMxwBKg",
      name: "Concealer",
      price: 631,
      description: "Matago ang eyebags",
    },
    {
      id: 3,
      image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTTgHmQrPqJihXDydKldLhnjaa3-w0iUuBk-QW0ctmSVfjKbmncBPjUXLCCszaqY-6MAfUfdHyLdK6yXxJzVLd9M8epn_k2dzgGerAd48D4Tc2GS4TNwLS1",
      name: "Lipstick",
      price: 1000,
      description: "Smooth & Beautiful Lipstick",
    },
    {
      id: 4,
      image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQ_SS0betOHRumS-pptIp9PADz6kOFwAMqD62OMSJtGDvqIG_Kirtea_PiQB0lU6bSZwz5o24YXj4Fv9lk0fUPHswh4TLDT3VM-US1-ncBh",
      name: "Brush",
      price: 279,
      description: "For make up brushes",
    },
    {
      id: 5,
      image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcT_0HXQRpuZ6LvxGUmwmnAxUPbCpmkgLCEweyahu4HxYeFLdB4e4-mxdzBKMNq08lHRmgh5X251_zqVTHCcT7MpFGYF03tJAQPtydpiwSZAxPkdQKY21Mw8",
      name: "Mascara",
      price: 900,
      description: "Para nays imong pilok",
    },
    {
      id: 6,
      image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSRYu9mIoVZgqs8R6IymoHlO2M6_FPEsyw9F2rCiVhqbRHsI1xauUZNqDgTfjT8XfIuYXIqJGVfY38gjOzrhwO11vOPDZMgNreGMBVPF6EB95Re7cSErvPdU4I",
      name: "Face Powder",
      price: 237,
      description: "Para wala sa oily",
    },
    {
      id: 7,
      image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRA4NK_2Ou7-3bspaRNHiInhyj4jrnyE6AagOHoqV4uuxQmrVzqtGOPx4p-YFVM8rm-pUqTbRTcxKUgka1araXM0XiwbamPNKOGUXqakmfpWIxCjsPEF_Ci",
      name: "Eye Shadow Palette",
      price: 3000,
      description: "Para naay kabuhay buhay imong mata hihi",
    },
    {
      id: 8,
      image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcT11OF-4Scg5bKio6jjcYeZrEok-8cTlbDTxSUwLcCk_Gjp5zvNYEEVjbSsPPNKw__MaBuNRqe7NUtdVTvOlEjej-IKKGEgh4I6sqh0fwSj96NJv3ibln8u",
      name: "Blush",
      price: 950,
      description: "Para fink fink imong aping",
    },
  ];

  return (
    <div className="app">
      <h1 className="title">Make up ni Telay</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;