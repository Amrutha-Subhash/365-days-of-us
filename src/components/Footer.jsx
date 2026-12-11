import config from "../config.js";
import { Divider, HeartLine, Rose } from "./Floral.jsx";
import { HiddenHeart } from "./Secrets.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <Rose className="footer__rose" />
      <Divider className="footer__divider" />
      <p className="footer__line">
        {config.footer.line} <HeartLine className="footer__heart" filled />
      </p>
      <p className="footer__small">
        {config.footer.small}
        <HiddenHeart index={4} />
      </p>
    </footer>
  );
}
