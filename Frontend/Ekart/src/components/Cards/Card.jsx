import React from "react";
import Button from "../Button/Button";
import Styles from "./card.module.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Card = (props) => {
  const navigate=useNavigate()
  return (
    <div className={Styles.Card}>
      <div className={Styles.imageHolder}>
        <Link to={`/description/${props.id}`}>
          <img src={props.image} alt="" />
        </Link>
      </div>
      <div className={Styles.content}>
        <p>Name:{props.name}</p>
        <p>Price:{props.price}</p>
      </div>
      <div className={Styles.button}>
        <Button
          text="Add to Cart"
          onClick={() => {
            const success = props.handleCartAccess(
              props.flower,
              props.addToCart,
            );

            if (success) {
              navigate("/login");
            }
          }}
        />
      </div>
    </div>
  );
};

export default Card;
