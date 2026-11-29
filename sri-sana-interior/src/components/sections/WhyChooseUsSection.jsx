import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { WHY_US } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function WhyChooseUsSection() {
  const { language } = useApp();
  const isTe = language === 'te';

  const differentiators = [
    {
      num: '01',
      title: isTe ? 'పూర్తి టర్న్‌కీ బాధ్యత' : 'End-to-End Turn-key Execution',
      desc: isTe
        ? 'ప్రారంభ సంప్రదింపు, 3D ప్లానింగ్ నుండి తుది హ్యాండోవర్ వరకు — మొత్తం పనులను ఒకే క్రమశిక్షణతో కూడిన బాధ్యతతో నిర్వహిస్తాం.'
        : 'From initial spatial planning and 3D simulations to factory joinery and final handover, we manage every trade under single-point accountability.',
      highlight: 'Single Point of Contact',
    },
    {
      num: '02',
      title: isTe ? 'ఉన్నతమైన పనితనం & మెటీరియల్స్' : 'Premium Craftsmanship & Hardware',
      desc: isTe
        ? 'ప్రీమియం ప్లైవుడ్, హై-గ్లాస్ యాక్రిలిక్స్, సహజ వెనీర్లు మరియు బ్లమ్ (Blum) సాఫ్ట్-క్లోజ్ యూరోపియన్ హార్డ్‌వేర్ మాత్రమే ఉపయోగిస్తాం.'
        : 'Precision factory-pressed modular shutters, termite-treated calibrated marine ply, natural veneers, and certified European soft-close hardware.',
      highlight: 'Factory-Finished Quality',
    },
    {
      num: '03',
      title: isTe ? 'స్పష్టమైన 3D విజువలైజేషన్' : 'Photorealistic 3D Visualisation',
      desc: isTe
        ? 'పని ప్రారంభించే ముందే మీ ఇంటిని వాస్తవ 3Dలో చూసి ఆమోదించండి — ఖర్చులలో లేదా డిజైన్‌లో ఎటువంటి ఊహించని మార్పులు ఉండవు.'
        : 'Explore and approve your space in detailed 3D photorealistic renderings before a single nail is hammered — ensuring zero execution surprises.',
      highlight: 'Accurate 3D Previews',
    },
    {
      num: '04',
      title: isTe ? 'సమయానికి ప్రాజెక్ట్ అప్పగింత' : 'Committed On-Time Handover',
      desc: isTe
        ? 'ముందుగానే నిర్ణయించిన మైలురాళ్లు మరియు పారదర్శక కమ్యూనికేషన్‌తో ప్రాజెక్ట్‌లను సకాలంలో పూర్తి చేస్తాం.'
        : 'Structured project schedules, disciplined daily milestones, and transparent communication to guarantee delivery on or ahead of time.',
      highlight: 'Zero Unnecessary Delays',
    },
    {
      num: '05',
      title: isTe ? 'హైదరాబాద్‌లో స్థానిక అనుభవం' : 'Locally Rooted in Hyderabad',
      desc: isTe
        ? 'ప్రగతి నగర్, బాచుపల్లి, నిజాంపేట, మియాపూర్ మరియు హైటెక్ సిటీ పరిసరాల్లోని అపార్ట్‌మెంట్లు మరియు విల్లాల ఆర్కిటెక్చర్‌పై పూర్తి అవగాహన.'
        : 'Deep understanding of Hyderabad residential layouts, gated communities, Vaastu orientations, and regional climatic nuances.',
      highlight: 'Pragathi Nagar Studio',
    },
    {
      num: '06',
      title: isTe ? 'వ్యక్తిగత పర్యవేక్షణ & శ్రద్ధ' : 'Direct Founder Supervision',
      desc: isTe
        ? 'మా ప్రధాన డిజైనర్ ప్రతి ప్రాజెక్ట్‌ను స్వయంగా పర్యవేక్షిస్తారు — నాణ్యతలో ఎక్కడా రాజీ పడకుండా అత్యున్నత ప్రమాణాలు పాటిస్తాం.'
        : 'Every project is personally coordinated by our experienced design leads, ensuring rigorous on-site quality checks at every phase.',
      highlight: 'Personal Attention',
    },
  ];

  return (
    <section className="bg-[#FAF7F2] section-padding border-b border-[#E8E2D7]" aria-labelledby="why-us-heading">
      <div className="container-luxury">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#C7A45D]" />
              <span className="text-[0.68rem] tracking-[0.2em] uppercase font-semibold text-[#A98260]">
                {isTe ? 'మెటీరియల్ & నిర్మాణ ప్రమాణాలు' : 'Material & Craftsmanship Standards'}
              </span>
            </div>
            <h2
              id="why-us-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#252B35] leading-tight"
              style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
            >
              {isTe ? 'నాణ్యమైన మెటీరియల్స్ & నిపుణులైన పనితనం' : 'Material & Craftsmanship Highlights'}
            </h2>
          </div>

          <a
            href="#book-consultation"
            className="btn-outline self-start md:self-auto shrink-0"
          >
            <span>{isTe ? 'ప్రాజెక్ట్ ప్రారంభించండి' : 'Start Your Interior Project'}</span>
            <span className="text-xs">→</span>
          </a>
        </div>

        {/* 6-Grid Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white border border-[#E8E2D7] p-8 flex flex-col justify-between hover:border-[#C7A45D] hover:shadow-[0_12px_32px_rgba(37,43,53,0.08)] transition-all duration-300 group rounded-xs relative"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="font-serif text-3xl font-light text-[#C7A45D] group-hover:text-[#A98260] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.num}
                  </span>
                  <span className="text-[0.62rem] uppercase tracking-wider font-bold text-[#252B35] bg-[#C7A45D]/15 px-2.5 py-1 rounded-xs border border-[#C7A45D]/40">
                    {item.highlight}
                  </span>
                </div>

                <h3
                  className="font-serif text-xl font-medium text-[#252B35] mb-3 group-hover:text-[#A98260] transition-colors"
                  style={{ fontFamily: isTe ? "'Noto Sans Telugu', sans-serif" : "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>

                <p className="text-sm text-[#5C5549] leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0EAE1] flex items-center gap-2 text-[0.68rem] uppercase tracking-wider font-semibold text-[#252B35] opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Verified Quality Standard</span>
                <span className="text-[#C7A45D]">✓</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
