import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell">
        <div className="footer-top">
          <p className="footer-mark">Jimmy&apos;s Space</p>
          <a href="#home" className="back-to-top" aria-label="返回顶部">
            <ArrowUp size={18} />
          </a>
        </div>
        <blockquote>
          “You can&apos;t control the wind,
          <br />
          but you can adjust your sails.”
        </blockquote>
        <div className="footer-meta">
          <span>© 2026 Jimmy Deng</span>
          <span>Made with curiosity + AI</span>
        </div>
      </div>
    </footer>
  );
}
