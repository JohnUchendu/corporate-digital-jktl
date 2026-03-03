import Link from "next/link";
import { Mail, Phone, Linkedin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-corporate-navy border-t border-corporate-slate py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-display font-bold text-xl mb-4">
              <span className="text-corporate-accent">JK Technology Limited </span>
            </h3>
            <p className="text-sm text-gray-400">
              Corporate digital positioning for established Nigerian enterprises.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-corporate-accent">Home</Link></li>
              <li><Link href="#framework" className="hover:text-corporate-accent">How It Works</Link></li>
              <li><Link href="#faq" className="hover:text-corporate-accent">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#packages" className="hover:text-corporate-accent">Authority Website</a></li>
              <li><a href="#packages" className="hover:text-corporate-accent">Digital Upgrade</a></li>
              <li><a href="#packages" className="hover:text-corporate-accent">Authority System</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:hello@strategyvault.com" className="hover:text-corporate-accent">
                  info@jktl.com.ng
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+2348000000000" className="hover:text-corporate-accent">
                  +234 703 658 0994
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Linkedin size={16} />
                {/* <a href="#" className="hover:text-corporate-accent">
                  LinkedIn
                </a> */}
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-corporate-slate pt-8 flex justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} JK Technology Limited. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-corporate-accent">Privacy</a>
            <a href="#" className="hover:text-corporate-accent">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
