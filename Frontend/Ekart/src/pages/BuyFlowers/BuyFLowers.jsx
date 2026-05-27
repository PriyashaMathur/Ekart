import React from "react";
import flowers from "../../data/flower.js";
import Card from "../../components/Cards/Card";
import Styles from "./buyflowers.module.css";
import Navbar from "../../components/Navbar/Navbar"
const BuyFLowers = (props) => {
  return (
    <div className={Styles.page}>
      <Navbar/>
      {flowers.map((flower) => (
        <Card
          key={flower.id}
          id={flower.id}
          name={flower.name}
          price={flower.price}
          image={flower.image}
          flower={flower}
          addToCart={props.addToCart}
          handleCartAccess={props.handleCartAccess}
        />
      ))}
    </div>
  );
};

export default BuyFLowers;
