import React from "react";
import "./Footer.css";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="lavender-footer">
      <div className="footer-top">

        <div className="footer-column">
          <h4>ABOUT</h4>
          <ul>
            <li><Link href="/contactus">Contact Us</Link></li>
            <li><Link href="/aboutus">About Us</Link></li>
            <li>Careers</li>
            <li>Lavora Stories</li>
            <li>Press</li>
            <li>Corporate Information</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>GROUP COMPANIES</h4>
          <ul>
            <li>Myntra</li>
            <li>Cleartrip</li>
            <li>Shopsy</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>HELP</h4>
          <ul>
            <li>Payments</li>
            <li>Shipping</li>
            <li>Cancellation & Returns</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>CONSUMER POLICY</h4>
          <ul>
            <li>Terms Of Use</li>
            <li>Security</li>
            <li>Privacy</li>
            <li>Sitemap</li>
          </ul>
        </div>

        <div className="footer-column address">
          <h4>Mail Us</h4>
          <p>
            Lavora Internet Private Limited,<br />
            Embassy Tech Village,<br />
            Bengaluru, Karnataka
          </p>

          <h4>Social</h4>
          <div className="social-icons">
            <Image src="/Images/facebook.svg" alt="fb" width={26} height={26} />
            <Image src="/Images/insta.svg" alt="insta" width={26} height={26} />
            <Image src="/Images/youtube.svg" alt="yt" width={26} height={26} />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <span>🛒 Become a Seller</span>
        <span>📢 Advertise</span>
        <span>🎁 Gift Cards</span>
        <span>❓ Help Center</span>
        <span>© 2007–2025 Lavora</span>

        <Image src="/Images/visa.webp" alt="visa" width={36} height={24} />
      </div>
    </footer>
  );
}
