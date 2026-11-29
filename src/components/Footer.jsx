import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="container-wide py-14 grid md:grid-cols-[1.4fr_1fr_1fr] gap-10">

        {/* Brand */}
        <div>
          <div className="font-display text-3xl">
            <span>Daily</span>{' '}
            <span className="text-gold">Choice</span>
          </div>

          <p className="text-white/65 text-sm mt-4 max-w-sm leading-7">
            Quality You Can Trust, Every Day. Thoughtful grocery essentials
            for homes and businesses.
          </p>

          <button
            onClick={() =>
              openWhatsApp(
                'Hello Daily Choice, I would like to know more about your products.'
              )
            }
            className="mt-5 inline-flex items-center gap-2 text-gold font-semibold text-sm"
          >
            <MessageCircle size={17} />
            Chat with our team
          </button>
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-bold mb-4">Explore</h3>

          <div className="grid gap-3 text-sm text-white/70">
            <Link to="/about">About Daily Choice</Link>
            <Link to="/products">Products</Link>
            <Link to="/business">Business & Wholesale</Link>
            <Link to="/faq">Frequently asked questions</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold mb-4">Get in touch</h3>

          <p className="text-sm text-white/70 leading-6 flex gap-2">
            <MapPin
              size={17}
              className="shrink-0 text-gold mt-1"
            />
            Nizamabad, Telangana, India
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm text-gold mt-4"
          >
            Contact us
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {/* Copyright and legal links */}
      <div className="border-t border-white/15">
        <div className="container-wide py-5 flex flex-col sm:flex-row gap-3 justify-between text-xs text-white/55">

          <span>
            © {new Date().getFullYear()} Daily Choice. All rights reserved.
          </span>

          <div className="flex flex-wrap gap-4">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/shipping">Shipping</Link>
            <Link to="/refunds">Cancellation & Refunds</Link>
          </div>

          <a
            href="https://dreamladders.github.io/Main/"
            target="_blank"
            rel="noreferrer"
          >
            Designed & Developed by Dream Ladders ↗
          </a>

        </div>
      </div>
    </footer>
  );
}
