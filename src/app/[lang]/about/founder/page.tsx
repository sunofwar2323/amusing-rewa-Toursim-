import type { Metadata } from "next";
import { Closing } from "@/components/site/Closing";
import { Slot } from "@/components/site/Slot";
import { slot } from "@/lib/slots";
import { pageMeta } from "@/i18n/meta";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta({ path: "/about/founder", title: "About the Founder", description: "Meet Trasel Tashi Dema, founder of Amusing Rewa Travels, and Karma Chophel, its Chief Executive Officer." });
}

/** Source: "Founder.pdf". Only spelling, spacing and punctuation were corrected. */
const JOURNEY = [
  { shot: "timelineChina", place: "Xiamen, China", title: "Learning Mandarin", text: ["My journey in tourism began with a deep curiosity about different cultures, languages, and people. I pursued my Mandarin Chinese studies at Huaqiao University in Xiamen, China, where I developed a strong appreciation for cultural exchange and international connections."] },
  { shot: "timelineBhutan", place: "Bhutan", title: "Guiding in Mandarin", text: ["Upon returning to Bhutan, I began my career as a professional Mandarin-speaking tour executive, welcoming Chinese-speaking travellers and introducing them to the extraordinary beauty, traditions, and spiritual heritage of my country."] },
  { shot: "timelineHospitality", place: "Luxury hospitality", title: "Learning the detail of service", text: ["Throughout my career, I have had the privilege of working with renowned luxury hospitality brands, including Six Senses, Aman, COMO Uma, Novotel, the Accor group and Atlantis, The Palm, as well as various local travel agencies.", "These experiences strengthened my passion for hospitality and taught me the importance of thoughtful service, attention to detail, and creating unforgettable experiences for every traveller."] },
  { shot: "timelineAustralia", place: "Australia", title: "A business degree and chef’s training", text: ["Driven by my passion for professional growth, I continued my education in Australia, where I completed a Bachelor of Business, majoring in Hospitality Management. I am also a certified chef in Australia, with qualifications in Commercial Cookery and Kitchen Management.", "My academic background, culinary training, and international hospitality experience have given me a broader understanding of tourism, business operations, guest satisfaction, and service excellence."] },
] as const;
const COMPASSION = [
  "Beyond my professional journey in tourism, I have always believed in the importance of kindness, compassion, and giving back to those in need.",
  "During a visit to a remote monastery in the mountains of Bhutan, I witnessed the challenging living conditions of young monks. That experience touched my heart and inspired me to take action.",
  "Since then, I have been personally involved in supporting these young monks by providing food and clothing to help improve their daily lives. What began as a simple act of compassion has become a meaningful part of my life’s journey.",
];
const DREAM = [
  "One of my greatest dreams is to establish a charitable foundation dedicated to supporting orphaned and underprivileged young monks in Bhutan.",
  "I envision Amusing Rewa Travels as more than a successful tourism business. I hope it will also become a sustainable source of support for my future charitable initiatives, allowing me to continue giving back to my community.",
];
const VISION = [
  "I believe that travelling is not simply about visiting beautiful destinations. It is about experiencing different cultures, connecting with local communities, discovering new perspectives, and creating memories that remain with us long after the journey ends.",
  "With my background in Mandarin Chinese, professional tour guiding, and international hospitality, I am particularly passionate about creating personalised journeys for Chinese-speaking travellers while warmly welcoming guests from around the world.",
  "At Amusing Rewa Travels, every journey is thoughtfully designed with genuine care, local knowledge, and a deep respect for Bhutan’s culture, traditions, and natural beauty.",
];
const MESSAGE = [
  "Bhutan is more than the country where I was born. It is my home, my inspiration, and a place that has shaped who I am today.",
  "Through Amusing Rewa Travels, I hope to share the beauty of my homeland with the world while building something that carries a deeper meaning.",
  "My dream is to create a company where tourism and compassion can grow together, where unforgettable journeys create lasting memories, and where the success of my business helps me continue supporting those in need.",
  "Every traveller who chooses Amusing Rewa Travels becomes part of a journey that means so much more to me.",
];
const CEO = [
  { title: "", text: ["At Amusing Rewa Travels, we believe that exceptional travel experiences are created through thoughtful planning, reliable service, and genuine Bhutanese hospitality.", "As the Chief Executive Officer of Amusing Rewa Travels, Karma Chophel brings valuable experience in tourism transportation management, logistics coordination, and travel operations.", "Having worked as a Tourism Transport Manager, Karma has developed practical expertise in organising transportation services, coordinating travel logistics, and ensuring that arrangements are carefully managed to provide travellers with a comfortable and seamless journey.", "His hands-on experience in the tourism industry has given him a strong understanding of the importance of reliability, punctuality, attention to detail, and effective coordination."] },
  { title: "Leadership and commitment", text: ["Karma believes that a successful journey begins long before travellers arrive at their destination. From transportation arrangements to the coordination of essential travel services, every detail contributes to an enjoyable and memorable experience.", "Working alongside the founder, Trasel Tashi Dema, he is committed to strengthening Amusing Rewa Travels through professional management, teamwork, and a guest-focused approach.", "His operational experience complements the founder’s background in Mandarin-speaking tourism, luxury hospitality, and business management, bringing together personalised travel experiences and dependable logistical planning."] },
  { title: "Our commitment to every traveller", text: ["At Amusing Rewa Travels, Karma’s goal is to help ensure that every guest experiences the beauty of Bhutan with comfort, confidence, and peace of mind.", "With his practical knowledge of tourism operations and dedication to service excellence, he plays an important role in supporting the company’s mission to deliver authentic, well-organised, and unforgettable journeys."] },
];

export default async function Page() {
  const t = await getT();
  const [portrait, monastery, monks, ceo, ...stops] = await Promise.all([slot("founderPortrait"), slot("compassionMonastery"), slot("compassionMonks"), slot("ceoPortrait"), ...JOURNEY.map((j) => slot(j.shot))]);
  const paras = (list: readonly string[]) => list.map((p) => <p key={p}>{t(p)}</p>);
  return (
    <>
      <section className="photo-hero night founder-hero">
        <div className="contours" />
        <div className="wrap inner">
          <div className="founder-words">
            <h1>Trasel Tashi Dema</h1>
            <p className="founder-role">{t("Founder, Amusing Rewa Travels")}</p>
            <blockquote><p>{t("“A Journey Born from Passion, Guided by Compassion.”")}</p></blockquote>
          </div>
          <div className="founder-photo"><div data-parallax="6"><Slot shot={portrait} sizes="(max-width: 860px) 92vw, 40vw" preload /></div></div>
        </div>
      </section>

      <section className="section wrap"><p className="statement" data-reveal>{t("My name is Trasel Tashi Dema, and I am the proud founder of Amusing Rewa Travels, a Bhutanese travel company born from my passion for tourism, my love for my homeland, and a dream that reaches far beyond travel.")}</p></section>

      <section className="section deep"><div className="wrap">
        <h2 data-reveal>{t("The journey so far")}</h2>
        <div className="path">
          <span className="path-line" data-draw aria-hidden="true" />
          <ol>{JOURNEY.map((j, i) => (
            <li key={j.place} data-reveal>
              <div className="path-pic"><Slot shot={stops[i]} sizes="(max-width: 860px) 90vw, 42vw" /></div>
              <div className="path-text"><p className="path-place">{t(j.place)}</p><h3>{t(j.title)}</h3>{paras(j.text)}</div>
            </li>
          ))}</ol>
        </div>
        <p className="path-end" data-reveal>{t("Yet, no matter how far life takes me, my heart remains deeply connected to Bhutan.")}</p>
      </div></section>

      <section className="section wrap">
        <div className="head"><h2 data-reveal>{t("More than a travel company")}</h2><p className="lead" data-reveal>{t("Amusing Rewa Travels is more than just a business to me. It is a dream built with love, passion, and a purpose that is deeply personal.")}</p></div>
        <div className="care">
          <div className="care-wide" data-reveal="clip"><Slot shot={monastery} sizes="(max-width: 860px) 100vw, 58vw" /></div>
          <div className="prose" data-reveal>{paras(COMPASSION)}</div>
          <div className="care-tall" data-reveal="clip"><Slot shot={monks} sizes="(max-width: 860px) 100vw, 36vw" /></div>
          <div className="care-dream" data-reveal><h3>{t("A foundation for young monks")}</h3><div className="prose">{paras(DREAM)}</div></div>
        </div>
      </section>

      <section className="section night"><div className="contours" /><div className="wrap" style={{ position: "relative" }}><blockquote className="statement" data-reveal><p>{t("For me, true success is not measured only by what we achieve for ourselves, but also by the difference we make in the lives of others.")}</p></blockquote></div></section>

      <section className="section wrap split wide-right">
        <h2 className="sticky" data-reveal>{t("My vision for Amusing Rewa Travels")}</h2>
        <div><p className="vision" data-reveal>{t("My vision is to create meaningful, authentic, and unforgettable travel experiences that allow visitors to discover the true essence of Bhutan.")}</p><div className="prose" data-reveal>{paras(VISION)}</div></div>
      </section>

      <section className="section deep"><div className="wrap"><div className="letter" data-reveal>
        <h2>{t("A personal message from our founder")}</h2>
        <div className="prose">{paras(MESSAGE)}</div>
        <p className="signed"><strong>Trasel Tashi Dema</strong><span>{t("Founder, Amusing Rewa Travels")}</span></p>
      </div></div></section>

      <section className="section night" id="leadership"><div className="contours" /><div className="wrap" style={{ position: "relative" }}>
        <h2 data-reveal>{t("Leadership")}</h2>
        <div className="leader">
          <div className="leader-photo"><div data-reveal="clip"><Slot shot={ceo} sizes="(max-width: 860px) 92vw, 34vw" /></div></div>
          <div>
            <h3 className="leader-name" data-reveal>Karma Chophel</h3>
            <p className="founder-role" data-reveal>{t("Chief Executive Officer, Amusing Rewa Travels")}</p>
            <blockquote className="vision" data-reveal><p>{t("“Behind Every Memorable Journey Is Careful Planning and Dedication.”")}</p></blockquote>
            {CEO.map((s) => <div key={s.title} className="leader-part" data-reveal>{s.title && <h4>{t(s.title)}</h4>}{paras(s.text)}</div>)}
            <blockquote className="leader-last" data-reveal><p>{t("“A truly memorable journey is not only about the places you visit, but also about the care and attention given to every detail along the way.”")}</p></blockquote>
          </div>
        </div>
      </div></section>
      <Closing title={"Explore the Unseen.\nTravel with Heart."} image="hero-paro" />
    </>
  );
}
