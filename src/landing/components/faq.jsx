import React, { useState } from "react";
import styles from "../landing.module.scss";
import { faqList } from "@/constants/modul";
import FadeIn from "@/constants/FadeIn";
import classNames from "classnames";
import { chevronBottom } from "@/constants/SVG";

const Faq = () => {
  const [faq, setFaq] = useState(null);

  return (
    <section className={styles["faq"]}>
      <div className="auto__container">
        <div className={styles["faq__inner"]}>
          <div className={styles["faq__inner-title"]}>
            <h2>You asked, we answered</h2>
            <p>
              Have a question about our AI image editor? Find an answer below!
            </p>
          </div>
          <div className={styles["faq__inner-col"]}>
            {faqList.map((item, index) => {
              return (
                <FaqItem
                  itemData={item}
                  key={index}
                  setFaq={setFaq}
                  faq={faq}
                  id={item.id}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const FaqItem = ({ itemData, setFaq, faq, id }) => {
  return (
    <div className={styles["faqItem"]}>
      <div
        className={classNames(
          styles["faqItem__head"],
          faq === id && styles["active"]
        )}
        onClick={() => {
          if (faq !== id) {
            setFaq(id);
          } else {
            setFaq(null);
          }
        }}
      >
        <h5>{itemData.question}</h5>
        <span>
          {chevronBottom}
        </span>
        
      </div>

      {faq === id ? (
        <FadeIn className={styles["faqItem__body"]}>
          <p>{itemData.answer}</p>
        </FadeIn>
      ) : (
        ""
      )}
    </div>
  );
};

export default Faq;
