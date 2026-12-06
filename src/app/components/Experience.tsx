import { motion } from 'motion/react';
import { Briefcase, GraduationCap, Languages, MapPin, Calendar, Award } from 'lucide-react';

const experiences = [
  {
    role: 'Desenvolvedor Full Stack',
    company: 'Escort InRoad',
    location: 'São Paulo, SP',
    period: '03/2025 - Atual',
    color: 'from-orange-500 to-amber-500'
  },
  {
    role: 'Web Designer',
    company: 'Escort InRoad',
    location: 'São Paulo, SP',
    period: '03/2025 - Atual',
    color: 'from-purple-500 to-pink-500'
  },
  {
    role: 'Game Developer',
    company: 'Myarena',
    location: 'São Paulo, SP',
    period: '03/2025 - Atual',
    color: 'from-green-500 to-emerald-500'
  }
];

const education = [
  {
    course: 'Técnico em Desenvolvimento de Sistemas',
    institution: 'SENAI',
    location: 'São Paulo, SP',
    period: '02/2025 - 12/2026',
    color: 'from-[#00b4d8] to-[#0096c7]'
  },
  {
    course: 'Eletricista Automotivo de Veículos Leves',
    institution: 'SENAI',
    location: 'São Paulo, SP',
    period: '07/2023 - 11/2024',
    color: 'from-amber-500 to-yellow-500'
  }
];

const certifications = [
  'Desenvolvimento de Aplicações com IA Generativa (Google Antigravity)',
  'Empreender SENAI',
  'Gestão do Tempo',
  'Fundamentos da Gestão de Projetos Aplicados na Indústria',
  'Compliance: Prevenir, Identificar e Corrigir',
  'Geração de Valor Circular e Modelos de Negócios',
  'Excel Básico',
  'Ética na Inteligência Artificial',
  'Fluência: Fundamentos da Inteligência Artificial',
  'Por dentro da Segurança Cibernética'
];

const languages = [
  { name: 'Português', level: 'Nativo', value: 100 },
  { name: 'Inglês', level: 'Avançado', value: 85 },
  { name: 'Espanhol', level: 'Avançado', value: 85 }
];

function Blob({ color, index, children }: { color: string; index: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 1 : -1 }}
      className="relative group"
    >
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${color} p-8`}
        style={{
          borderRadius: index % 2 === 0
            ? '30% 70% 60% 40% / 50% 60% 40% 50%'
            : '70% 30% 40% 60% / 60% 40% 60% 40%',
        }}
      >
        <div className="relative z-10">{children}</div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <div className="relative min-h-screen py-32 px-6 overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 -right-40 w-96 h-96 bg-gradient-to-br from-[#72EDF2]/15 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-[#00b4d8] via-[#72EDF2] to-[#00b4d8] bg-clip-text text-transparent">
              EXPERIÊNCIA
            </span>
          </h2>
          <motion.div
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-[#72EDF2] to-transparent"
            style={{ borderRadius: '50%' }}
          />
        </motion.div>

        {/* Experiência profissional */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Briefcase className="text-[#72EDF2]" size={32} />
            <h3 className="text-3xl font-black text-[#72EDF2]">Experiência Profissional</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {experiences.map((exp, index) => (
              <Blob key={index} color={exp.color} index={index}>
                <h4 className="text-2xl font-black text-white mb-2">{exp.role}</h4>
                <p className="font-bold text-white/90 mb-4">{exp.company}</p>
                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                  <MapPin size={16} /> {exp.location}
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Calendar size={16} /> {exp.period}
                </div>
              </Blob>
            ))}
          </div>
        </div>

        {/* Formação */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <GraduationCap className="text-[#72EDF2]" size={32} />
            <h3 className="text-3xl font-black text-[#72EDF2]">Formação Acadêmica</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <Blob key={index} color={edu.color} index={index}>
                <h4 className="text-2xl font-black text-white mb-2">{edu.course}</h4>
                <p className="font-bold text-white/90 mb-4">{edu.institution}</p>
                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                  <MapPin size={16} /> {edu.location}
                </div>
                <div className="flex items-center gap-2 text-white/80 text-sm">
                  <Calendar size={16} /> {edu.period}
                </div>
              </Blob>
            ))}
          </div>
        </div>

        {/* Certificações */}
        <div className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Award className="text-[#72EDF2]" size={32} />
            <h3 className="text-3xl font-black text-[#72EDF2]">Certificações e Cursos</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, type: 'spring' }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                className="bg-white/10 backdrop-blur-sm border-2 border-[#72EDF2]/30 px-5 py-3 text-sm font-bold text-white/90"
                style={{ borderRadius: index % 2 === 0 ? '50% 50% 50% 50% / 60% 60% 40% 40%' : '40% 60% 50% 50% / 50% 40% 60% 50%' }}
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Idiomas */}
        <div>
          <div className="flex items-center gap-3 mb-10">
            <Languages className="text-[#72EDF2]" size={32} />
            <h3 className="text-3xl font-black text-[#72EDF2]">Idiomas</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.15, type: 'spring' }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-[#1a1f3a] to-[#0a0e27] border-2 border-[#00b4d8]/40 p-8 rounded-[40px]"
              >
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-2xl font-black text-white">{lang.name}</span>
                  <span className="text-[#72EDF2] font-bold">{lang.level}</span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.value}%` }}
                    transition={{ duration: 1.2, delay: index * 0.15 + 0.3 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-[#00b4d8] to-[#72EDF2] rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
