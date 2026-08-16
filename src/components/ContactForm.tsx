import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // In production, connect this to your backend or email service
      console.log('Form submitted:', formData);
      setSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="border border-white/[0.06] bg-white/[0.02] p-8 text-center"
      >
        <CheckCircle className="w-8 h-8 text-emerald-400/60 mx-auto mb-4" />
        <h4 className="text-lg text-white font-light mb-2">Message Sent</h4>
        <p className="text-sm text-white/40">Thank you for reaching out. I'll get back to you soon.</p>
      </motion.div>
    );
  }

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-white/[0.03] border ${
      errors[field] ? 'border-red-400/30' : 'border-white/[0.06]'
    } px-4 py-3 text-sm text-white/80 placeholder-white/20
    focus:outline-none focus:border-white/20 transition-colors font-mono text-xs`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className={inputClass('name')}
          aria-label="Your name"
        />
        {errors.name && (
          <p className="text-[10px] text-red-400/60 mt-1 font-mono">{errors.name}</p>
        )}
      </div>
      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={inputClass('email')}
          aria-label="Your email"
        />
        {errors.email && (
          <p className="text-[10px] text-red-400/60 mt-1 font-mono">{errors.email}</p>
        )}
      </div>
      <div>
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClass('message')} resize-none`}
          aria-label="Your message"
        />
        {errors.message && (
          <p className="text-[10px] text-red-400/60 mt-1 font-mono">{errors.message}</p>
        )}
      </div>
      <button
        type="submit"
        data-cursor
        data-cursor-label="SEND"
        className="group flex items-center gap-2 bg-white text-black px-8 py-3.5
          font-mono text-xs tracking-[0.15em] uppercase hover:bg-white/90 transition-colors"
      >
        SEND MESSAGE
        <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </form>
  );
}
