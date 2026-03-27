import { motion } from 'motion/react';
import { Award, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import dukeCertificatePreview from '../assets/certificates/duke-machine-learning.jpg';
import medicalInnovationCertificate from '../assets/certificates/medical-innovation-certificate.jpg';

const certificates = [
  {
    title: 'Introduction to Machine Learning',
    issuer: 'Duke University via Coursera',
    date: 'September 7, 2023',
    summary:
      'A foundational certificate demonstrating structured study in machine learning concepts, practical reasoning, and applied AI fundamentals.',
    preview: dukeCertificatePreview,
    pdf: '/certificates/emmanuel-kofi-dugbatey-certificate.pdf',
    badge: 'Verified Credential',
  },
  {
    title: 'Medical Innovation Expo Presentation',
    issuer: 'Academic City University, Northeastern University, and 4GBI',
    date: 'October 13-15, 2025',
    summary:
      'Recognition for presenting a poster at the Medical Innovation Expo 2025 and contributing original ideas to healthcare innovation.',
    preview: medicalInnovationCertificate,
    pdf: null,
    badge: 'Presentation Certificate',
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-accent-teal/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-accent font-bold mb-4"
          >
            Professional Proof
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Professional <span className="text-gradient">Certificates</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500"
          >
            Selected credentials and presentation recognitions that reinforce verified learning, originality, and confidence in applied healthcare innovation.
          </motion.p>
        </div>

        <div className="grid xl:grid-cols-2 gap-10">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] gap-8 items-center glass-card p-4 md:p-5"
            >
              <div className="overflow-hidden rounded-[1.5rem]">
                <img
                  src={certificate.preview}
                  alt={`${certificate.title} certificate preview`}
                  className="w-full object-cover"
                />
              </div>

              <div className="p-4 md:p-6">
                <div className="flex items-center gap-3 text-accent mb-5">
                  <Award className="w-6 h-6" />
                  <span className="text-xs uppercase tracking-[0.25em] font-bold">{certificate.badge}</span>
                </div>

                <h4 className="text-2xl md:text-3xl font-bold mb-4">{certificate.title}</h4>
                <p className="text-slate-400 leading-relaxed mb-8">{certificate.summary}</p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3 text-slate-300">
                    <ShieldCheck className="w-5 h-5 text-accent-teal mt-0.5" />
                    <span>{certificate.issuer}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-300">
                    <FileText className="w-5 h-5 text-accent-teal" />
                    <span>{certificate.date}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  {certificate.pdf ? (
                    <>
                      <a
                        href={certificate.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center justify-center gap-2"
                      >
                        View Certificate
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        href={certificate.pdf}
                        download
                        className="btn-secondary inline-flex items-center justify-center gap-2 text-[var(--text-main)] border-[var(--glass-border)]"
                      >
                        Download PDF
                        <FileText className="w-4 h-4" />
                      </a>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-accent/20 bg-accent/10 px-4 py-3 text-sm text-slate-300">
                      Presented as part of a recognized medical innovation platform.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
