import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionHeading from '@components/ui/SectionHeading';
import { BRAND, STATS, PLACEHOLDER_IMAGES } from '@constants/brand';
import { useApp } from '@context/AppContext';

export default function About() {
  const { language } = useApp();
  const isTe = language === 'te';

  return (
    <div className="page-enter pt-20">
      {/* ── HERO BANNER ── */}
      <section className="relative h-[340px] sm:h-[420px] lg:h-[480px] overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg)` }}
        />
        <div className="absolute inset-0 bg-[#06102B]/80 backdrop-blur-[2px]" />
        <div className="relative z-10 container-luxury pb-10 sm:pb-16">
          <p className="eyebrow mb-1 text-[#C2A477]">{isTe ? 'మా చరిత్ర మరియు దృష్టి' : 'Our Story & Philosophy'}</p>
          <span className="w-12 h-0.5 bg-[#C2A477] block mb-3" />
          <h1
            className="font-serif text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-semibold text-white mt-2 max-w-3xl leading-[1.18] sm:leading-[1.12]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {isTe
              ? 'శిల్పకళ, విలాసం మరియు నివాసయోగ్యత'
              : 'Sculpting Modern Luxury With Intention & Integrity'
            }
          </h1>
        </div>
      </section>

      {/* ── THE STUDIO STORY ── */}
      <section className="section-padding bg-[#F5F0E8]">
        <div className="container-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-6 space-y-5">
              {/* Official Brand Emblem Badge */}
              <div className="inline-flex items-center gap-3.5 p-3 bg-[#06102B] rounded-lg border border-[#38BDF8]/35 shadow-[0_4px_20px_rgba(6,16,43,0.18)] mb-2">
                <div className="h-12 w-auto aspect-[1024/659] rounded overflow-hidden">
                  <img
                    src="/images/logo/sri-sana-logo.jpg"
                    alt="SRI SANA Interiors — Designing Dreams"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-[#F5F1E9] text-sm leading-tight">SRI SANA Interiors</h4>
                  <p className="text-[0.58rem] font-semibold tracking-[0.18em] uppercase text-[#38BDF8] mt-0.5">
                    Designing Dreams
                  </p>
                </div>
              </div>

              <p className="eyebrow">{isTe ? 'హైదరాబాద్‌లో మా మూలాలు' : 'Rooted in Hyderabad'}</p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#242424]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {isTe
                  ? 'ప్రగతి నగర్ నుండి లగ్జరీ ఇంటీరియర్ ఆర్కిటెక్చర్ వరకు'
                  : 'From Pragathi Nagar to Hyderabad’s Most Distinguished Addresses'
                }
              </h2>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                {isTe
                  ? 'SRI SANA Interiors అనేది సమకాలీన ఆర్కిటెక్చర్, కళ మరియు సహజ మెటీరియల్స్ పట్ల అంకితభావంతో స్థాపించబడిన ఒక ప్రీమియం డిజైన్ స్టూడియో. మేము హైదరాబాద్‌లోని జూబ్లీహిల్స్, బంజారాహిల్స్, గచ్చిబౌలి మరియు నిజాంపేట పరిసరాల్లో విల్లాలు మరియు అపార్ట్‌మెంట్‌లను తీర్చిదిద్దుతున్నాము.'
                  : 'SRI SANA Interiors was founded with a singular conviction: that a luxury interior must transcend fleeting decorative trends to become an enduring architectural portrait of its owners.'}
              </p>
              <p className="text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
                {isTe
                  ? 'మా పనితీరులో ప్రతి డ్రాయింగ్, ప్రతి రాయి ఎంపిక, మరియు ప్రతి లైటింగ్ లెవెల్ మీ రోజువారీ జీవనశైలిని మెరుగుపరచడానికి శాస్త్రీయంగా లెక్కించబడుతుంది.'
                  : 'Operating from our studio in Pragathi Nagar, Nizampet, we bring together spatial architects, lighting engineers, stone artisans, and master carpenters to deliver turn-key residential and executive corporate environments.'}
              </p>
              <div className="pt-2">
                <Link to="/contact#book-consultation" className="btn-primary text-xs w-full sm:w-auto text-center justify-center">
                  {isTe ? 'స్టూడియోను కలవండి' : 'Schedule a Studio Consultation'}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative mt-6 lg:mt-0">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <img
                  src="/images/projects/commercial/sri-sana-design-studio-consultation.jpg"
                  alt="Sri Sana Studio Experience Centre"
                  className="w-full h-56 sm:h-80 object-cover shadow-lg rounded-sm"
                  loading="lazy"
                />
                <img
                  src="/images/projects/living-rooms/luxury-living-room-tv-unit-arch.jpg"
                  alt="Completed Living Room Execution"
                  className="w-full h-56 sm:h-80 object-cover mt-6 sm:mt-8 shadow-lg rounded-sm"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#242424] text-white px-5 sm:px-8 py-3 sm:py-4 shadow-xl border border-white/10 text-center w-[90%] max-w-[280px] sm:max-w-none rounded-sm">
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#C5A46D] block">
                  Hyderabad – 500090
                </span>
                <span className="text-[0.62rem] sm:text-[0.65rem] tracking-widest uppercase text-white/70">
                  Pragathi Nagar, Nizampet
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── CORE DESIGN PRINCIPLES ── */}
      <section className="section-padding bg-white">
        <div className="container-luxury">
          <SectionHeading
            eyebrow={isTe ? 'మా సూత్రాలు' : 'Core Architectural Pillars'}
            title={isTe ? 'డిజైన్ తత్వశాస్త్రం' : 'Principles That Define Our Work'}
            subtitle={isTe ? 'ప్రతి ప్రాజెక్ట్‌లో మేము పాటించే ప్రాథమిక విలువలు.' : 'The guiding standards behind every space we conceive and craft.'}
            align="center"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: isTe ? 'స్థల సహజ ప్రవాహం' : 'Spatial Flow & Volume',
                desc: isTe
                  ? 'గదుల మధ్య సహజమైన కదలిక, సరైన సీలింగ్ ఎత్తులు మరియు గాలి-వెలుతురు సమతుల్యత.'
                  : 'We prioritize intuitive spatial zoning, generous sightlines, and effortless human circulation before layering decorative elements.',
              },
              {
                num: '02',
                title: isTe ? 'నిజమైన సహజ మెటీరియల్స్' : 'Material Integrity',
                desc: isTe
                  ? 'కృత్రిమ పదార్థాల కంటే సహజ ఇటాలియన్ మార్బుల్, నైపుణ్యపు కలప మరియు చేతితో తయారుచేసిన ప్లాస్టర్ వాడకం.'
                  : 'Authentic stone, solid veneers, unlacquered brass, and artisan lime stucco that gain character and patina over decades.',
              },
              {
                num: '03',
                title: isTe ? 'ఖచ్చితత్వంతో కూడిన అమలు' : 'Rigorous Engineering',
                desc: isTe
                  ? 'మిల్లీమీటర్ ఖచ్చితత్వంతో వర్కింగ్ డ్రాయింగ్స్, నాణ్యమైన యూరోపియన్ హార్డ్‌వేర్ మరియు సమయపాలన.'
                  : 'Full technical MEP plans, 3D simulations, and on-site daily quality inspections so what is designed is precisely what is built.',
              },
            ].map((col, idx) => (
              <motion.div
                key={col.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-8 border border-[#E8E0D6] bg-[#FAF7F2] hover:border-[#C5A46D] transition-colors"
              >
                <span className="font-serif text-3xl font-bold text-[#C5A46D] block mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {col.num}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#242424] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {col.title}
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  {col.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDIO STATS ── */}
      <section className="bg-[#242424] py-16 text-white">
        <div className="container-luxury">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
            {STATS.map((s, i) => (
              <div key={i} className="pt-4 md:pt-0">
                <span className="font-serif text-4xl lg:text-5xl font-bold text-[#C5A46D] block" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {s.value}
                </span>
                <span className="text-xs text-white/70 tracking-widest uppercase mt-2 block">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
