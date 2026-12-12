import React from 'react';
import { siteConfig } from '../data/config';
import { Mail, Send, Github, MapPin, Copy, Check } from 'lucide-react';

export const Contact: React.FC = () => {
  const { profile, socials } = siteConfig;
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error('Failed to copy email');
    }
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Github': return <Github className="w-5 h-5" />;
      case 'Send': return <Send className="w-5 h-5" />;
      case 'Mail': return <Mail className="w-5 h-5" />;
      default: return <Mail className="w-5 h-5" />;
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="space-y-16">
          {/* Header */}
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm font-mono text-zinc-500">Get in touch</p>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100">Contact</h2>
            <p className="text-lg text-zinc-400 max-w-3xl">
              Feel free to reach out for collaborations, questions, or just to say hello.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6 animate-slide-up">
              <div className="glass-card rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-800/50 text-zinc-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500">Email</p>
                    <p className="text-zinc-200">{profile.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/50 transition-all"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>

              <div className="glass-card rounded-xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-zinc-800/50 text-zinc-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500">Location</p>
                    <p className="text-zinc-200">{profile.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-xl p-6 space-y-4 animate-slide-up">
              <h3 className="text-lg font-semibold text-zinc-200">Connect With Me</h3>
              <div className="grid gap-3">
                {socials.map(social => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/30 hover:bg-zinc-800/60 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-zinc-800/50 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                      {getSocialIcon(social.icon)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-zinc-200">{social.platform}</p>
                      <p className="text-xs text-zinc-500">{social.username}</p>
                    </div>
                    <Send className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
