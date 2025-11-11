import React, { useState } from 'react';
import { SERVICES } from '../constants';
import { PaperAirplaneIcon } from './Icons';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.service || !formData.message) {
      setError('All fields are required.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('');
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsLoading(false);
    setSuccess("Thank you for your message! We'll get back to you shortly.");
    setFormData({ name: '', email: '', service: '', message: '' }); // Reset form
  };

  if (success) {
    return (
        <div className="max-w-4xl mx-auto p-6 sm:p-8 bg-slate-800/50 rounded-xl border border-green-500/50 shadow-2xl shadow-slate-950/30 text-center">
            <h3 className="text-2xl font-bold text-green-400 mb-4">Message Sent!</h3>
            <p className="text-slate-300">{success}</p>
        </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-8 bg-slate-800/50 rounded-xl border border-slate-700/50 shadow-2xl shadow-slate-950/30">
        <p className="text-slate-400 text-center mb-6">
            Fill out the form below to start a conversation about your project. We're excited to hear your ideas!
        </p>
        <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="service" className="block text-sm font-medium text-slate-300 mb-2">Service of Interest</label>
                    <select name="service" id="service" value={formData.service} onChange={handleChange} required className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition">
                        <option value="" disabled>Select a service...</option>
                        {SERVICES.map(service => (
                            <option key={service.title} value={service.title}>{service.title}</option>
                        ))}
                         <option value="Other">Other</option>
                    </select>
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Project Details</label>
                    <textarea name="message" id="message" value={formData.message} onChange={handleChange} required rows={5} placeholder="Tell us about your project, your vision, and any specific requirements..." className="w-full p-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 placeholder-slate-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"></textarea>
                </div>
            </div>
            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            <div className="mt-6 text-center">
                 <button
                    type="submit"
                    disabled={isLoading}
                    className="flex items-center justify-center gap-3 w-full sm:w-auto mx-auto px-8 py-3 bg-gradient-to-r from-cyan-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:from-cyan-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isLoading ? (
                        <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                        </>
                    ) : (
                        <>
                        <PaperAirplaneIcon className="w-5 h-5" />
                        Send Message
                        </>
                    )}
                </button>
            </div>
        </form>
    </div>
  );
};

export default ContactForm;
