import React from "react";
import styles from "../landing.module.scss";
import image from "@/assets/images/join/1.webp";

const Join = () => {
  return (
    <section className={styles["join"]}>
      <div className="auto__container">
        <div className={styles["join__inner"]}>
          <div className={styles["join__inner-row"]}>
            <div className={styles["join__inner-content"]}>
              <h3>
                Worlds #1 AI image editor: Edit anything with a text prompt
              </h3>
              <p className="big">
                Thanks to the AI of justedit.ai, you can easily modify and edit
                any image. Just upload a photo, enter the prompt, and the AI
                will do the rest.
                <br /> <br />
                It only takes a few seconds to edit an image with our automated
                AI image modifier.
              </p>
            </div>
            <div className={styles["join__inner-image"]}>
              <img src={image} alt="image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Join;
