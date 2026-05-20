import React from "react";
import styles from "../landing.module.scss";
import { uploadIcon } from "@/constants/SVG";
import image1 from "@/assets/images/edit/3.webp";
import image2 from "@/assets/images/edit/4.webp";
import image3 from "@/assets/images/edit/5.webp";
import classNames from "classnames";

const Edit2 = () => {
  return (
    <section className={classNames(styles["edit"], styles["big"])}>
      <div className="auto__container">
        <div className={styles["edit__inner"]}>
          <div className={styles["edit__inner-title"]}>
            <h2>
              If you can type it, you <span>can edit it</span>
            </h2>
            <p>
              Tweak every detail until it's perfect. With our AI image editing
              tool, you can simply write a prompt to edit your image. Try the
              best online AI image editing platform today.
            </p>
          </div>
          <div className={styles["edit__inner-row"]}>
            <div className={styles["editItem"]}>
              <div className={styles["editItem__image"]}>
                <img src={image1} alt="image" />
              </div>
              <p>
                <b>Original</b>{" "}
              </p>
            </div>
            <div className={styles["editItem"]}>
              <div className={styles["editItem__image"]}>
                <img src={image2} alt="image" />
              </div>
              <p>“Remove the mess”</p>
            </div>
            <div className={styles["editItem"]}>
              <div className={styles["editItem__image"]}>
                <img src={image3} alt="image" />
              </div>
              <p>“At a rooftop bar”</p>
            </div>
          </div>
          <div className={styles["edit__inner-foot"]}>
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

export default Edit2;
