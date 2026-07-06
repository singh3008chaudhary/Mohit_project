import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-section">
                    <h2>HotelBooking</h2>
                    <p>
                        Find the best hotels at the best prices. Book your dream stay with
                        comfort and confidence.
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/search">Hotels</a></li>
                        <li><a href="/wishlist">Wishlist</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Contact</h3>
                    <p>📍 New Delhi, India</p>
                    <p>📧 support@hotelbooking.com</p>
                    <p>📞 +91 9876543210</p>
                </div>

                <div className="footer-section">
                    <h3>Follow Us</h3>
                    <div className="social-icons">
                        <a href="#"><FaFacebook /></a>
                        <a href="#"><FaInstagram /></a>
                        <a href="#"><FaTwitter /></a>
                        <a href="#"><FaLinkedin /></a>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>©️ 2026 HotelBooking. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;