import React from 'react';
import { ArrowLeft } from 'lucide-react';

const TermsAndConditions: React.FC = () => {
  return (
    <div className="min-h-screen bg-primary text-slate-300 py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <a href="#" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-accent hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Back
        </a>
        
        <h1 className="text-4xl font-bold text-white mb-8">Terms and Conditions</h1>
        <p className="text-slate-400 mb-6">Last updated: December 26, 2025</p>

        <div className="space-y-8 text-slate-400 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
            <p>By accessing and using GrowPath InfoTech's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">2. Services</h2>
            <p>GrowPath InfoTech provides software development, web design, UI/UX design, and related technology services. We reserve the right to modify, suspend, or discontinue any service at any time without prior notice.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">3. Intellectual Property</h2>
            <p>All content, designs, code, and materials created by GrowPath InfoTech remain our intellectual property until full payment is received and ownership is explicitly transferred to the client as per the project agreement.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">4. Payment Terms</h2>
            <p>Payment terms are specified in individual project agreements. Late payments may result in project delays or suspension of services. All fees are non-refundable unless otherwise stated in writing.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">5. Confidentiality</h2>
            <p>Both parties agree to maintain confidentiality of proprietary information shared during the course of the project. This obligation survives the termination of any agreement.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">6. Limitation of Liability</h2>
            <p>GrowPath InfoTech shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-4">7. Contact</h2>
            <p>For questions about these Terms, contact us at legal@growpathinfotech.com</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
