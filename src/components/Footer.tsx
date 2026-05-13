import { Github, Linkedin, Mail } from "lucide-react";
import logo from "@/assets/logo.png";
import whatsappIcon from "@/assets/whatsapp.png";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Anurag Tiwari Logo" className="h-8 w-auto" />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Anurag Tiwari. All rights reserved.
        </p>
      </div>
      <div className="flex items-center gap-4">
        {[
          { icon: Github, href: "https://github.com/anuragtiwari881" },
          { icon: Linkedin, href: "https://linkedin.com/in/anurag-tiwari-0228at" },
          { icon: Mail, href: "mailto:anuragtiwariy3086@gmail.com" },
        ].map(({ icon: Icon, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
          >
            <Icon size={16} />
          </a>
        ))}
        <a
          href="https://wa.me/918881927493"
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary/10 transition-all"
        >
          <img src={whatsappIcon} alt="WhatsApp" className="w-4 h-4 opacity-60 hover:opacity-100 dark:invert transition-opacity" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
