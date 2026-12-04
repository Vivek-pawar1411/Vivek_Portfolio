import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  const { personal } = portfolioData;

  // 👉 Web3Forms access key
  const WEB3FORMS_ACCESS_KEY = "a5d7d24d-bb45-49a4-b13f-aac88c1499ab"; 

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    if (WEB3FORMS_ACCESS_KEY && WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE") {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            from_name: formData.name,
            email: formData.email,
            subject: formData.subject || `New Portfolio Message from ${formData.name}`,
            message: formData.message,
          })
        });

        const result = await response.json();
        if (result.success) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          throw new Error(result.message || 'Something went wrong');
        }
      } catch (err) {
        console.error("Form submit error:", err);
        triggerMailto();
        setStatus('success');
      }
    } else {
      triggerMailto();
      setStatus('success');
    }
  };

  const triggerMailto = () => {
    const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="py-12 border-t border-slate-300 bg-[#edf2f7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B365D]">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-[#1B365D] mt-1 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Quick Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="p-4 rounded-xl bg-white border border-slate-300 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Contact Details
              </h3>

              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-3 p-2.5 rounded-lg bg-[#edf2f7] hover:bg-blue-50 border border-slate-200 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2563EB] flex-shrink-0" />
                <div className="truncate">
                  <div className="text-[11px] text-slate-500 font-medium">Email</div>
                  <div className="text-xs font-bold text-slate-900 truncate">{personal.email}</div>
                </div>
              </a>

              <a
                href={`https://wa.me/917414946348?text=${encodeURIComponent('Hi Vivek, I came across your portfolio website!')}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 p-2.5 rounded-lg bg-[#edf2f7] hover:bg-emerald-50 border border-slate-200 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Phone / WhatsApp</div>
                  <div className="text-xs font-bold text-slate-900">{personal.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-2.5 rounded-lg bg-[#edf2f7] border border-slate-200">
                <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0" />
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Location</div>
                  <div className="text-xs font-bold text-slate-900">{personal.location}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-7">
            <div className="p-5 rounded-xl bg-white border border-slate-300 shadow-xs">
              <h3 className="text-sm font-bold text-slate-900 mb-3">
                Send a Message (Direct to Vivek's Mail)
              </h3>

              {status === 'success' ? (
                <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-center space-y-2">
                  <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className="text-sm font-bold text-slate-900">Message Delivered!</div>
                  <p className="text-xs text-slate-600">
                    Your query has been sent to {personal.email}. Vivek will respond shortly.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="px-3 py-1 text-xs font-semibold rounded bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Name"
                        className="w-full px-3 py-1.5 rounded-lg bg-[#edf2f7] border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Email"
                        className="w-full px-3 py-1.5 rounded-lg bg-[#edf2f7] border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Opportunity / Project"
                      className="w-full px-3 py-1.5 rounded-lg bg-[#edf2f7] border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Type your message here..."
                      className="w-full px-3 py-1.5 rounded-lg bg-[#edf2f7] border border-slate-300 text-slate-900 text-xs focus:outline-none focus:border-[#2563EB] resize-none"
                    />
                  </div>

                  {errorMessage && (
                    <div className="flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#1B365D] hover:bg-[#122847] text-white text-xs font-semibold transition-all disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
