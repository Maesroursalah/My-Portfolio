import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { z } from 'zod';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Send, Phone, MapPin, CheckCircle2, AlertCircle, ArrowUpRight, Github, Linkedin, Building2 } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const Contact: React.FC = () => {
  const { t, language } = useLanguage();

  const contactSchema = z.object({
    name: z.string().min(2, language === 'ar' ? 'يجب أن يكون الاسم حرفين على الأقل' : language === 'fr' ? 'Le nom doit comporter au moins 2 caractères' : 'Name must be at least 2 characters'),
    email: z.string().email(language === 'ar' ? 'يرجى إدخال بريد إلكتروني صالح' : language === 'fr' ? 'Veuillez saisir une adresse e-mail valide' : 'Please enter a valid work email address'),
    company: z.string().optional(),
    engagementType: z.string().min(1, language === 'ar' ? 'يرجى اختيار نوع التعاقد' : language === 'fr' ? 'Veuillez sélectionner un type de collaboration' : 'Please select an engagement type'),
    projectType: z.string().min(1, language === 'ar' ? 'يرجى اختيار مجال الاهتمام' : language === 'fr' ? 'Veuillez sélectionner un domaine principal' : 'Please select an area of interest'),
    message: z.string().min(10, language === 'ar' ? 'يجب أن تكون الرسالة 10 أحرف على الأقل' : language === 'fr' ? 'Le message doit comporter au moins 10 caractères' : 'Message must be at least 10 characters long'),
  });

  type FormData = z.infer<typeof contactSchema>;

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    engagementType: 'full-time',
    projectType: 'Senior Product Designer & Frontend Lead',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setFormData((prev) => ({
          ...prev,
          projectType: customEvent.detail,
        }));
      }
    };

    window.addEventListener('select-service', handleSelectService);
    return () => window.removeEventListener('select-service', handleSelectService);
  }, []);

  const engagementOptions = [
    { id: 'full-time', label: language === 'ar' ? 'وظيفة بدوام كامل' : language === 'fr' ? 'Poste à Temps Plein (CDI)' : 'Full-Time Position' },
    { id: 'senior-role', label: language === 'ar' ? 'منصب مصمم / مطور رئيسي' : language === 'fr' ? 'Rôle Senior Designer / Dev' : 'Senior Design / Dev Role' },
    { id: 'contract', label: language === 'ar' ? 'عقد عمل مباشر' : language === 'fr' ? 'Contrat Direct / Mission' : 'Direct Contract' },
    { id: 'remote-hybrid', label: language === 'ar' ? 'عمل عن بعد / هجين' : language === 'fr' ? 'Télétravail / Hybride' : 'Remote / Hybrid Role' },
  ];

  const projectTypeOptions = [
    { value: 'Senior Product Designer & Frontend Lead', label: language === 'ar' ? 'مصمم منتجات رقمية ومطور واجهات أمامي' : language === 'fr' ? 'Lead Designer Produit & Frontend' : 'Senior Product Designer & Frontend Lead' },
    { value: 'Atomic Design System Engineering', label: language === 'ar' ? 'هندسة أنظمة التصميم ورموز Figma' : language === 'fr' ? 'Ingénierie Design System Atomique' : 'Atomic Design System Engineering' },
    { value: 'Next.js & React 19 Web Architecture', label: language === 'ar' ? 'معمارية تطبيقات Next.js و React' : language === 'fr' ? 'Architecture Web Next.js & React 19' : 'Next.js & React 19 Web Architecture' },
    { value: 'Core Web Vitals & SLA Performance Tuning', label: language === 'ar' ? 'تحسين سرعة ومؤشرات Core Web Vitals' : language === 'fr' ? 'Optimisation Core Web Vitals & Vitesse' : 'Core Web Vitals & SLA Performance Tuning' },
    { value: 'Enterprise Digital Product Overhaul', label: language === 'ar' ? 'تطوير وتحديث منصات وتطبيقات المؤسسات' : language === 'fr' ? 'Refonte de Plateforme Web Entreprise' : 'Enterprise Digital Product Overhaul' },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitSuccess(null);
    setServerError(null);

    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof FormData, string>> = {};
      validation.error.issues.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof FormData] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitSuccess(
          language === 'ar'
            ? 'تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.'
            : language === 'fr'
            ? 'Message envoyé avec succès ! Je vous répondrai sous peu.'
            : data.message || 'Inquiry sent successfully!'
        );
        setFormData({
          name: '',
          email: '',
          company: '',
          engagementType: 'full-time',
          projectType: 'Senior Product Designer & Frontend Lead',
          message: '',
        });

        confetti({
          particleCount: 70,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#629F96', '#4E8A81', '#BCE0DA'],
        });
      } else {
        setServerError(
          language === 'ar'
            ? 'تعذر إرسال الرسالة. يرجى المحاولة مرة أخرى أو التواصل عبر واتساب.'
            : language === 'fr'
            ? 'Échec de l’envoi. Veuillez réessayer ou utiliser WhatsApp.'
            : data.error || 'Failed to send message. Please try again.'
        );
      }
    } catch {
      setServerError(
        language === 'ar'
          ? 'حدث خطأ في الشبكة. يرجى التواصل مباشرة عبر البريد الإلكتروني أو واتساب.'
          : language === 'fr'
          ? 'Une erreur réseau est survenue. Veuillez contacter directement par e-mail.'
          : 'An unexpected network error occurred. Please try contacting directly via email.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 z-10 relative">
      {/* Clean Sage-Mint Container Banner matching reference */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-[#EDF6F5] via-[#F5FAFA] to-[#FFFFFF] border border-[#DCECE9] shadow-[0_6px_28px_rgba(24,32,38,0.04)] space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#182026]">
            {t('contact_title')}
          </h2>
          <p className="text-[#55626B] max-w-xl text-sm sm:text-base">
            {t('contact_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-colors shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-[#EDF6F5] text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-[#7A8790] block">
                    {t('contact_email_label')}
                  </span>
                  <span className="text-sm font-semibold text-[#182026] group-hover:text-[#629F96] transition-colors">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#E3ECEA] hover:border-[#629F96] transition-colors shadow-sm"
              >
                <div className="p-2.5 rounded-xl bg-[#EDF6F5] text-[#629F96] group-hover:bg-[#629F96] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-[#7A8790] block">
                    {t('contact_phone_label')}
                  </span>
                  <span className="text-sm font-semibold text-[#182026] group-hover:text-[#629F96] transition-colors">
                    Discussion WhatsApp · {PERSONAL_INFO.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#E3ECEA] shadow-sm">
                <div className="p-2.5 rounded-xl bg-[#EDF6F5] text-[#629F96]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-medium text-[#7A8790] block">
                    {t('contact_location_label')}
                  </span>
                  <span className="text-sm font-semibold text-[#182026]">
                    {PERSONAL_INFO.location} (UTC+1)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E3ECEA] text-xs font-semibold text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] flex items-center gap-1.5 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E3ECEA] text-xs font-semibold text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.socials.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E3ECEA] text-xs font-semibold text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] flex items-center gap-1.5 transition-colors"
              >
                <span>Behance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={PERSONAL_INFO.socials.dribbble}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-white border border-[#E3ECEA] text-xs font-semibold text-[#55626B] hover:border-[#629F96] hover:text-[#629F96] flex items-center gap-1.5 transition-colors"
              >
                <span>Dribbble</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E3ECEA] shadow-sm space-y-5"
            >
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-[#EDF6F5] border border-[#629F96] text-[#2F635B] text-sm font-medium flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#629F96]" />
                  <span>{submitSuccess}</span>
                </motion.div>
              )}

              {serverError && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-500" />
                  <span>{serverError}</span>
                </motion.div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#182026]">
                    {t('contact_form_name')} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={language === 'ar' ? 'مثال: محمد العمري' : 'Votre nom complet'}
                    className={`w-full px-4 py-2.5 rounded-xl bg-[#F8FBFA] border ${
                      errors.name ? 'border-red-400' : 'border-[#DCE7E5]'
                    } focus:outline-none focus:border-[#629F96] text-sm text-[#182026] placeholder:text-[#8A979E]`}
                  />
                  {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#182026]">
                    {t('contact_form_email')} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Votre adresse e-mail"
                    className={`w-full px-4 py-2.5 rounded-xl bg-[#F8FBFA] border ${
                      errors.email ? 'border-red-400' : 'border-[#DCE7E5]'
                    } focus:outline-none focus:border-[#629F96] text-sm text-[#182026] placeholder:text-[#8A979E]`}
                  />
                  {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#182026] flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#629F96]" />
                  <span>{t('contact_form_company')}</span>
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Entreprise / Organisation"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFA] border border-[#DCE7E5] focus:outline-none focus:border-[#629F96] text-sm text-[#182026] placeholder:text-[#8A979E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#182026]">
                  {t('contact_form_engagement')} *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {engagementOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, engagementType: opt.id }))}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        formData.engagementType === opt.id
                          ? 'bg-[#629F96] text-white border-[#629F96]'
                          : 'bg-[#F8FBFA] border-[#DCE7E5] text-[#55626B] hover:border-[#629F96]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#182026]">
                  {t('contact_form_interest')} *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#F8FBFA] border border-[#DCE7E5] focus:outline-none focus:border-[#629F96] text-sm text-[#182026]"
                >
                  {projectTypeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#182026]">
                  {t('contact_form_message')} *
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t('contact_form_placeholder_msg')}
                  className={`w-full px-4 py-2.5 rounded-xl bg-[#F8FBFA] border ${
                    errors.message ? 'border-red-400' : 'border-[#DCE7E5]'
                  } focus:outline-none focus:border-[#629F96] text-sm text-[#182026] placeholder:text-[#8A979E]`}
                />
                {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-7 py-3 rounded-full bg-[#629F96] hover:bg-[#4E8A81] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>{t('contact_btn_sending')}</span>
                ) : (
                  <>
                    <span>{t('contact_btn_send')}</span>
                    <Send className="w-4 h-4 rtl:-scale-x-100" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
