import { useEffect, useState } from "react";
import config from "./config.js";
import Welcome from "./components/Welcome.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Timeline from "./components/Timeline.jsx";
import Gallery from "./components/Gallery.jsx";
import BucketList from "./components/BucketList.jsx";
import Reasons from "./components/Reasons.jsx";
import StickmanStory from "./components/StickmanStory.jsx";
import FinalLetter from "./components/FinalLetter.jsx";
import Footer from "./components/Footer.jsx";
import Petals from "./components/Petals.jsx";
import LoveHeart from "./components/LoveHeart.jsx";
import Interlude from "./components/Interlude.jsx";
import { SecretsProvider } from "./components/Secrets.jsx";
import MusicToggle, { startMusic } from "./components/Music.jsx";

export default function App() {
  const [entered, setEntered] = useState(false);
  const notes = config.interludes || {};

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    if (entered) window.scrollTo(0, 0);
  }, [entered]);

  return (
    <SecretsProvider>
      <Petals />
      {!entered && <Welcome onEnter={() => { startMusic(); setEntered(true); }} />}
      {entered && (
        <div className="world">
          <Nav />
          <main>
            <Hero />
            <Interlude text={notes.afterHero} />
            <Timeline />
            <Interlude text={notes.afterStory} />
            <Gallery />
            <Interlude text={notes.afterMemories} />
            <BucketList />
            <Reasons />
            <StickmanStory />
            <Interlude text={notes.afterReasons} />
            <FinalLetter />
          </main>
          <Footer />
          <LoveHeart />
          <MusicToggle />
        </div>
      )}
    </SecretsProvider>
  );
}
