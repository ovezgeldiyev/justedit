import React from "react";
import styles from "../landing.module.scss";
import shape from "@/assets/images/process/shape.svg";
import image1 from "@/assets/images/process/1.webp";
import image2 from "@/assets/images/process/2.webp";
import image3 from "@/assets/images/process/3.webp";
import image4 from "@/assets/images/process/4.webp";
import { uploadIcon } from "@/constants/SVG";

const Process = () => {
  return (
    <section className={styles["process"]}>
      <div className="auto__container">
        <div className={styles["process__inner"]}>
          <div className={styles["process__inner-title"]}>
            <h2>Edit an image with AI</h2>
            <p>
              Edit your image with a text prompt in seconds. Just upload a
              photo, enter a prompt and the AI will modify and edit the photo
              automatically.
            </p>
          </div>
          <div className={styles["process__inner-col"]}>
            <div className={styles["processUpload"]}>
              <button type="button" className="button">
                {uploadIcon}
                Choose image
                <input type="file" />
              </button>
              <h6>or drop a file,</h6>
              <p>
                paste image or <a href="#">URL</a>
              </p>
              <div className={styles["processUpload__shape"]}>
                <img src={shape} alt="shape" />
              </div>
            </div>
            <div className={styles["processMain"]}>
              <p>
                No image? <br />
                Try one of these
              </p>
              <div className={styles["processMain__row"]}>
                <a href="#">
                  <img src={image1} alt="image" />
                </a>
                <a href="#">
                  <img src={image2} alt="image" />
                </a>
                <a href="#">
                  <img src={image3} alt="image" />
                </a>
                <a href="#">
                  <img src={image4} alt="image" />
                </a>
              </div>
            </div>
            <div className={styles["process__inner-foot"]}>
              <p>
                By uploading an image, you agree to our{" "}
                <a href="#">Terms of Use.</a> Further information about how
                justedit.ai handles your personal data can be found in our{" "}
                <a href="#">Privacy Policy.</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Process;
