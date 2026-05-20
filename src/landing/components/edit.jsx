import React from "react";
import styles from "../landing.module.scss";
import { uploadIcon } from "@/constants/SVG";
import image1 from "@/assets/images/edit/1.webp";
import image2 from "@/assets/images/edit/2.webp";
import arrow from "@/assets/images/edit/arrow.svg";

const Edit = () => {
  return (
    <section className={styles["edit"]}>
      <div className="auto__container">
        <div className={styles["edit__inner"]}>
          <div className={styles["edit__inner-title"]}>
            <h2>
              Edit your image in <br />
              <span>10 seconds</span>
              with AI
            </h2>
            <p className="big">
              Now everyone can edit images. Just upload a photo and tell the AI
              what to change. Photo editor AI makes it possible.
            </p>
          </div>
          <div className={styles["edit__inner-row"]}>
            <div className={styles["editItem"]}>
              <div className={styles["editItem__image"]}>
                <img src={image1} alt="image" />
              </div>
              <p>
                {" "}
                <b>Original</b>{" "}
              </p>
            </div>
            <div className={styles["editItem"]}>
              <div className={styles["editItem__image"]}>
                <img src={image2} alt="image" />
              </div>
              <p>“Turn the car into a silver Lamborghini”</p>
            </div>
          </div>
          <div className={styles["edit__inner-foot"]}>
            <div className={styles["edit__inner-arrow"]}>
              <img src={arrow} alt="arrow" />
            </div>
            <button type="button" className="button">
              {uploadIcon}
              Choose image to edit
              <input type="file" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Edit;
