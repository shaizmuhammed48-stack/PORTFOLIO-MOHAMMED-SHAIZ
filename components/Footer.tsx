import { site } from "@/data/content";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <span>{site.footerText}</span>
        <a href="#top">{site.backToTop}</a>
      </div>
    </footer>
  );
}
