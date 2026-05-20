import React from "react";
import logo from "@/assets/images/logo.svg";
import styles from "./header.module.scss";
import { Link } from "react-router-dom";
export default function Header() {
  return (
    <header className={styles["header"]}>
      <div className="auto__container ex">
        <div className={styles["header__inner"]}>
          <Link to="/" className={styles["header__inner-logo"]}>
            <span>
              <img src={logo} alt="logo" />
            </span>
            <p>
              <b>justedit</b>.ai
            </p>
          </Link>
        </div>
      </div>
    </header>
  );
}
