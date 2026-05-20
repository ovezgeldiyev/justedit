import React from "react";
import styles from "../landing.module.scss";
import { infoList } from "@/constants/modul";


const Info = () => {
  return (
    <section className={styles["info"]}>
      <div className="auto__container">
        <div className={styles["info__inner"]}>
          <div className={styles["info__inner-title"]}>
            <h2>
              Our image edit AI can <span>do it all</span>
            </h2>
            <p>
              Tweak every detail until it's perfect. With our AI image editing
              tool, you can simply write a prompt to edit your image. Try the
              best online AI image editing platform today.
            </p>
          </div>
          <div className={styles["info__inner-row"]}>
            {infoList.map((item, index) => {
              return <InfoItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__image"]}>
        <img src={itemData.image} alt="image" />
      </div>
      <div className={styles["infoItem__content"]}>
        <h6>{itemData.title}</h6>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
export default Info;
