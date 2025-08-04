import React from "react";
import Footer from "../../../fragments/footer/Footer";
import Background2 from "../../../fragments/background/Background2";
import HobbiePages from "./HobbiePages";
import useMediaQuery from "beautiful-react-hooks/useMediaQuery";
import styles from "../../../../../css/Hobbie.module.css";
import style from "../../../../../css/Footer.module.css";
import "react-confirm-alert/src/react-confirm-alert.css";

const Hobbie = () => {
  const isColumnBasedSmall = useMediaQuery("(max-width: 900px)");
  console.log(isColumnBasedSmall);

  return (
    <>
      <main
        className={
          isColumnBasedSmall ? styles.hobbie_main_small : styles.hobbie_main
        }
      >
        <HobbiePages />
      </main>

      <Footer class={style.footer_hobbie_details} />
      <Background2 />
    </>
  );
};

export default Hobbie;
