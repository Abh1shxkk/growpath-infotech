import React from 'react';
import { ArrowLeft } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary text-slate-300 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <a href="#" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-accent hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Back
        </a>
        
        <h1 className="text-4xl font-bold text-white mb-8">Privacy Notice</h1>
        <p className="text-slate-400 mb-6">Last updated: December 26, 2025</p>

        <div className="space-y-8 text-slate-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out a contact form, request a quote, or communicate with us. This may include your name, email address, phone number, and project details.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to provide, maintain, and improve our services, communicate with you about projects and inquiries, send you technical notices and updates, and respond to your comments and questions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">3. Information Sharing</h2>
            <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as necessary to provide our services or as required by law.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">4. Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">5. Cookies</h2>
            <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some functionality.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">6. Your Rights</h2>
            <p>You have the right to access, correct, or delete your personal information. You may also opt out of receiving promotional communications from us at any time.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">7. Contact Us</h2>
            <p>If you have questions about this Privacy Notice, please contact us at privacy@growpathinfotech.com</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
