import { SOCIAL_LINKS } from '../constants';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <a href="#" className="text-2xl font-bold font-display tracking-tighter">
              EKD<span className="text-accent">.</span>
            </a>
            <p className="text-sm text-slate-500 mt-2">
              Building the future of healthcare through AI.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-white transition-colors"
                title={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-600">
            Copyright {new Date().getFullYear()} Emmanuel Kofi Dugbatey. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
