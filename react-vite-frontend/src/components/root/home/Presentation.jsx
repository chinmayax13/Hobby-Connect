import React from "react";
import { Link } from "react-router-dom";
import styles from "../../../css/Presentation.module.css";

const Presentation = () => {
  return (
    <section className={styles.presentation}>
      <section className={styles.introduction}>
        <article className={styles.intro_text}>
          <h1>Ready to have fun?</h1>
          <p>
            Find out the best activities for you in your area. 
            <br />Take our personalised hobbie-test and help us to help you 
            <br />discover your new
            passion.
          </p>
        </article>

        <article className={styles.buttons}>
            <Link to="signup" className={styles.btn_link}>
            <button className={styles.btn_first} method="POST">
              Sign up
            </button>
            </Link>
        </article>
      </section>
    </section>
  );
};

export default Presentation;
