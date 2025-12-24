import { MailchimpForm } from "./MailchimpForm";
import { Logo } from "./Logo";
import { Linkedin, Github, Envelope } from "react-bootstrap-icons";
import './Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="row align-items-center">
                    <MailchimpForm />
                    <div className="footer-logo-col">
                        <Logo />
                    </div>
                    <div className="footer-text-col">
                        <div className="social-icon">
                            <a href="https://www.linkedin.com/in/tahira-tufail/"><Linkedin /></a>
                            <a href="https://github.com/TahiraTufail"><Github /></a>
                            <a href="mailto:tahiratufail.62@gmail.com"><Envelope /></a>
                        </div>
                        <p>Copyright 2026. All Rights Reserved to Tahira Tufail</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
