import React from "react";
import Button from "../../components/Button/Button";
import flowers from "../../data/flower.js";
import image from "../../images/lily.avif";
import Style from "./description.module.css";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Description = (props) => {
  const navigate = useNavigate();
  const { id } = useParams();
  console.log(id);
  console.log(flowers);

  const flower = flowers.find((item) => item.id == Number(id));
  return (
    <div className={Style.page}>
      <div className={Style.image}>
        <img src={flower.image} alt="" />
      </div>
      <div className={Style.content}>
        <p>{flower.description}</p>
        <Button
          text="Add to Cart"
          onClick={() => {
            props.addToCart(flower);
            navigate("/cart");
          }}
        />
      </div>
    </div>
  );
};

export default Description;
