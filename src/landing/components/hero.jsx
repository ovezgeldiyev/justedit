import styles from "../landing.module.scss";
import textBg from "@/assets/images/hero/textBg.svg";
import image from "@/assets/images/hero/1.webp";
import shape1 from "@/assets/images/hero/shape-1.svg";
import shape2 from "@/assets/images/hero/shape-2.svg";
import triangle from "@/assets/images/hero/triangle.svg";
import { uploadIcon } from "@/constants/SVG";
import classNames from "classnames";

const Hero = () => {
  return (
    <section className={styles["hero"]}>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-shape"]}>
            <img src={shape1} alt="shape" />
          </div>
          <div
            className={classNames(styles["hero__inner-shape"], styles["left"])}
          >
            <img src={shape2} alt="shape" />
          </div>
          <div className={styles["hero__inner-row"]}>
            <div className={styles["hero__inner-content"]}>
              <div className={styles["heroImage"]}>
                <div className={styles["heroImage__inner"]}>
                  <img src={image} alt="image" />
                </div>
              </div>
              <div className={styles["hero__inner-text"]}>
                <h1>AI Image Editor: Edit images with words</h1>
                <p className="big">
                  Edit images with text prompts{" "}
                  <span>
                    in seconds <img src={textBg} alt="textBg" />{" "}
                  </span>
                </p>
              </div>
            </div>
            <div className={styles["heroUpload"]}>
              <div className={styles["heroUpload__icon"]}>{uploadIcon}</div>
              <button type="button" className="button">Upload to edit
              <input type="file" />

              </button>
              <h6>or drop a file,</h6>
              <p>
                paste image or <a href="#">URL</a>
              </p>
              <div className={styles["heroUpload__shape"]}>
                <img src={triangle} alt="shape" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
