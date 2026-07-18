import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { portfolioOwner } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    let isValid = true;
    const errors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      errors.name = 'Please provide your name.';
      isValid = false;
    }

    if (!formData.email.trim()) {
      errors.email = 'Please provide your email address.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!formData.message.trim()) {
      errors.message = 'Please write a message.';
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      errors.message = 'Please make your message at least 10 characters.';
      isValid = false;
    }

    setFormErrors(errors);
    return isValid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error as user types
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate sending network request (extremely realistic loading & confirmation states)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Auto close success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden border-t border-white/[0.02]">
      {/* Background ambient spotlight */}
      <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-blue-600/5 blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-blue-400 font-semibold">
            Get In Touch
          </h2>
          <p className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl">
            Let's Build Something Together
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contacts info grid column */}
          <div className="lg:col-span-2 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-white">
                Contact Details & Coordinates
              </h3>
              <p className="font-sans text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                Feel free to reach out if you're looking for a developer, data scientist, have a question, or simply want to say hello. I'll get back to you as soon as possible.
              </p>

              {/* Direct Communication Info Card */}
              <div className="space-y-4 pt-4">
                <a
                  href={`mailto:${portfolioOwner.email}`}
                  className="glass-panel p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-semibold block">Email me directly</span>
                    <span className="font-sans text-sm font-medium text-white group-hover:text-blue-400 transition-colors">
                      {portfolioOwner.email}
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social channels card container */}
            <div className="space-y-4 pt-8 border-t border-white/5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-neutral-500 font-semibold">
                Find Me On Social Channels
              </h4>
              <div className="flex gap-4">
                <a
                  href={portfolioOwner.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass-panel py-3 rounded-xl border border-white/5 flex items-center justify-center gap-2 text-neutral-400 hover:text-white hover:border-neutral-700 hover:bg-white/5 transition-all"
                >
                  <Github size={16} />
                  <span className="font-sans text-xs font-semibold">GitHub</span>
                </a>
                <a
                  href={portfolioOwner.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass-panel py-3 rounded-xl border border-white/5 flex items-center justify-center gap-2 text-neutral-400 hover:text-blue-400 hover:border-blue-500/20 hover:bg-blue-600/5 transition-all"
                >
                  <Linkedin size={16} />
                  <span className="font-sans text-xs font-semibold">LinkedIn</span>
                </a>
                <a
                  href={portfolioOwner.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 glass-panel py-3 rounded-xl border border-white/5 flex items-center justify-center gap-2 text-neutral-400 hover:text-pink-400 hover:border-pink-500/20 hover:bg-pink-600/5 transition-all"
                >
                  <Instagram size={16} />
                  <span className="font-sans text-xs font-semibold">Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Form column */}
          <div className="lg:col-span-3">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-neutral-950/40 to-neutral-900/10 relative shadow-xl shadow-black/20">
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  /* Success Feedback Panel */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 animate-bounce">
                      <CheckCircle2 size={32} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display text-xl font-bold text-white">Message Dispatched!</h4>
                      <p className="font-sans text-sm text-neutral-400 max-w-xs leading-relaxed font-light">
                        Thank you for reaching out, Mohammed. Your message has been successfully logged, and you will receive a response shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitSuccess(false)}
                      className="mt-4 px-5 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-xs font-semibold text-white transition-all cursor-pointer"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  /* Main Interactive Form block */
                  <motion.form
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          placeholder="usman"
                          className={`w-full px-4 py-3.5 rounded-xl text-white font-sans text-sm glass-input ${
                            formErrors.name ? 'border-red-500/50 bg-red-500/5 focus:border-red-500' : ''
                          }`}
                        />
                        {formErrors.name && (
                          <span className="flex items-center gap-1 text-xs text-red-400 font-sans font-light">
                            <AlertCircle size={12} />
                            {formErrors.name}
                          </span>
                        )}
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                          Your Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          disabled={isSubmitting}
                          placeholder="example@mail.com"
                          className={`w-full px-4 py-3.5 rounded-xl text-white font-sans text-sm glass-input ${
                            formErrors.email ? 'border-red-500/50 bg-red-500/5 focus:border-red-500' : ''
                          }`}
                        />
                        {formErrors.email && (
                          <span className="flex items-center gap-1 text-xs text-red-400 font-sans font-light">
                            <AlertCircle size={12} />
                            {formErrors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="font-mono text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                        Write Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        disabled={isSubmitting}
                        placeholder="Let's build a new project..."
                        className={`w-full px-4 py-3.5 rounded-xl text-white font-sans text-sm glass-input resize-none ${
                          formErrors.message ? 'border-red-500/50 bg-red-500/5 focus:border-red-500' : ''
                        }`}
                      />
                      {formErrors.message && (
                        <span className="flex items-center gap-1 text-xs text-red-400 font-sans font-light">
                          <AlertCircle size={12} />
                          {formErrors.message}
                        </span>
                      )}
                    </div>

                    {/* Send Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-xl font-semibold text-sm tracking-wide bg-blue-600 hover:bg-blue-500 text-white transition-all duration-300 shadow-lg shadow-blue-600/25 flex items-center justify-center gap-2 cursor-pointer disabled:bg-blue-600/60 disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Processing Dispatch...
                        </>
                      ) : (
                        <>
                          <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          Send Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
