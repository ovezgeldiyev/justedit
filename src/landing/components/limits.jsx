import React, { useState } from "react";
import styles from "../landing.module.scss";
import image1 from "@/assets/images/limits/1.webp";
import image2 from "@/assets/images/limits/2.webp";
import FadeIn from "@/constants/FadeIn"; 

const tabs = [
  { id: "replaceText", label: "Replace text" },
  { id: "changeStyle", label: "Change style" },
  { id: "consistentCharacter", label: "Consistent character" },
  { id: "photoRestoration", label: "Photo restoration" },
];

const tabContent = {
  replaceText: [
    { image: image1, caption: "Original" },
    { image: image2, caption: '“Change the text to “AI is dangerous””' },
  ],
  changeStyle: [
    { image: image1, caption: "Original" },
    { image: image2, caption: "New style applied" },
  ],
  consistentCharacter: [
    { image: image2, caption: "Character version 1" },
    { image: image1, caption: "Character version 2" },
  ],
  photoRestoration: [
    { image: image2, caption: "Damaged photo" },
    { image: image1, caption: "Restored photo" },
  ],
};

const Limits = () => {
  const [activeTab, setActiveTab] = useState("replaceText");

  return (
    <section className={styles["limits"]}>
      <div className="auto__container">
        <div className={styles["limits__inner"]}>
          <div className={styles["limits__inner-title"]}>
            <h2>
              There are <span>no limits</span>
            </h2>
            <p className="big">
              Tweak every detail until it's perfect. With our AI image editing
              tool, you can simply write a prompt to edit your image. Try the
              best online AI image editing platform today.
            </p>
          </div>
          <div className={styles["limits__inner-tabs"]}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? styles["active"] : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <FadeIn className={styles["limits__inner-row"]} key={activeTab}>
            {tabContent[activeTab].map((item, index) => (
              <div className={styles["limitsItem"]} key={index}>
                <div className={styles["limitsItem__image"]}>
                  <img src={item.image} alt={item.caption} />
                </div>
                <p>{item.caption}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Limits;
