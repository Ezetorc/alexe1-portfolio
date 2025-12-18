import { useLanguage } from "../../hooks/useLanguage";
import "./About.css";

export function About() {
  const { texts } = useLanguage();

  return (
    <section id="about">
      <div className="about__info">
        <h2 className="about__title">{texts.aboutMe}</h2>
        <p>{texts.aboutInfo1}</p>
        <p>{texts.aboutInfo2}</p>
      </div>
    </section>
  );
}
