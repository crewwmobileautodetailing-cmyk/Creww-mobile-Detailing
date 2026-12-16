import React from 'react';
import { ArrowRight, Shield, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import {
  CHRISTMAS_HERO_IMAGE,
  CHRISTMAS_INTERIOR_EXTERIOR_ORIGINAL_PRICE,
  CHRISTMAS_INTERIOR_EXTERIOR_PRICE,
  CHRISTMAS_INTERIOR_ONLY_ORIGINAL_PRICE,
  CHRISTMAS_INTERIOR_ONLY_PRICE,
  CountdownRemaining,
} from '../config/christmasConfig';
import { OptimizedImage } from './OptimizedImage';
import { ChristmasCountdown } from './ChristmasCountdown';

interface HeroProps {
  onBookService: (serviceId?: string) => void;
  onViewServices: () => void;
  isChristmasActive?: boolean;
  countdown?: CountdownRemaining;
}

export const Hero: React.FC<HeroProps> = ({
  onBookService,
  onViewServices,
  isChristmasActive = false,
  countdown,
}) => {
  const heroImageSrc = isChristmasActive
    ? CHRISTMAS_HERO_IMAGE
    : BUSINESS_CONFIG.assets.heroCar;

  const heroImageAlt = isChristmasActive
    ? 'Sleek black luxury sports coupe with mirror-gloss detailing finish and subtle Christmas lighting on a dark driveway'
    : 'Luxury black sports coupe with mirror-gloss paint after mobile auto detailing by CREWW';

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#06070a] border-b border-neutral-800"
    >
      {/* Subtle Top Christmas Promotional Strip (non-sticky, automatic removal after Dec 25) */}
      {isChristmasActive && (
        <div className="bg-gradient-to-r from-[#1a080d] via-[#0c1424] to-[#1a080d] border-b border-rose-500/25 py-2 px-4 text-center relative z-10">
          <p className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-neutral-100 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-rose-300 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>Christmas Event</span>
            </span>
            <span className="text-neutral-500 hidden sm:inline" aria-hidden="true">·</span>
            <span>
              Interior + Exterior{' '}
              <strong className="text-sky-300 font-mono">${CHRISTMAS_INTERIOR_EXTERIOR_PRICE}</strong>
            </span>
            <span className="text-neutral-500" aria-hidden="true">|</span>
            <span>
              Interior-Only{' '}
              <strong className="text-sky-300 font-mono">${CHRISTMAS_INTERIOR_ONLY_PRICE}</strong>
            </span>
            <span className="text-neutral-500 hidden sm:inline" aria-hidden="true">·</span>
            <span className="text-rose-200/90 text-[10px] sm:text-[11px]">
              Ends Dec 25 at 11:59 PM EST
            </span>
          </p>
        </div>
      )}

      <div className="relative pt-6 pb-14 sm:pt-10 sm:pb-20 md:py-24">
        {/* Background Volumetric Glow */}
        <div
          className={`absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] blur-[150px] rounded-full pointer-events-none ${
            isChristmasActive ? 'bg-sky-500/12' : 'bg-sky-500/10'
          }`}
          aria-hidden="true"
        />
        {isChristmasActive && (
          <div
            className="absolute bottom-1/4 right-1/4 w-[480px] h-[280px] bg-rose-600/10 blur-[140px] rounded-full pointer-events-none"
            aria-hidden="true"
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Editorial Typography & Direct Action */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
              {/* Domain Kicker */}
              {isChristmasActive ? (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/40 border border-rose-500/35 text-[11px] sm:text-xs text-neutral-200 font-semibold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse" />
                  <span className="text-rose-300 font-bold">Limited-Time Christmas Offer</span>
                  <span aria-hidden="true" className="text-neutral-500">·</span>
                  <span className="text-sky-300">Mobile Detailing Fleet</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/40 border border-sky-500/30 text-[11px] sm:text-xs text-neutral-300 font-semibold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  <span className="text-sky-300 font-bold">Mobile Detailing Fleet</span>
                  <span aria-hidden="true" className="text-neutral-500">·</span>
                  <span>Direct To Your Door</span>
                </div>
              )}

              {/* Main Headline */}
              {isChristmasActive ? (
                <div className="space-y-2">
                  <h1 className="font-heading text-[36px] sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-[1.02] break-words">
                    CHRISTMAS{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-sky-300 to-cyan-400">
                      SPECIAL
                    </span>
                  </h1>
                  <p className="font-heading text-xl sm:text-3xl font-extrabold text-sky-300 uppercase tracking-wide leading-tight">
                    Give Your Ride The Christmas Treatment!
                  </p>
                </div>
              ) : (
                <h1 className="font-heading text-[28px] sm:text-5xl md:text-6xl xl:text-7xl font-black text-white uppercase tracking-tight leading-[1.1] break-words">
                  PRECISION AUTOMOTIVE RESTORATION.{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 block sm:inline">
                    WHEREVER YOU ARE PARKED.
                  </span>
                </h1>
              )}

              {/* Promotional Price Highlights (Active during Christmas Campaign) */}
              {isChristmasActive && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onBookService('full-detailing')}
                    className="group text-left rounded-2xl p-4 bg-gradient-to-br from-[#130d16] via-[#0e1424] to-[#080b12] border border-rose-500/45 hover:border-sky-400 transition-all shadow-lg shadow-rose-950/30 hover:shadow-sky-500/20 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-rose-300">
                        INTERIOR + EXTERIOR DETAILING
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-500/20 text-rose-200 border border-rose-500/30 shrink-0">
                        Best Value
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-base sm:text-lg font-bold text-neutral-500 line-through decoration-rose-500/80 decoration-2">
                          ${CHRISTMAS_INTERIOR_EXTERIOR_ORIGINAL_PRICE}
                        </span>
                        <span className="font-heading text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                          ${CHRISTMAS_INTERIOR_EXTERIOR_PRICE} ONLY
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookService('interior-detailing')}
                    className="group text-left rounded-2xl p-4 bg-gradient-to-br from-[#0d111b] to-[#080a10] border border-sky-500/40 hover:border-rose-400/70 transition-all shadow-lg shadow-sky-950/25 hover:shadow-rose-500/15 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-sky-300">
                        INTERIOR-ONLY DETAILING
                      </span>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-200 border border-sky-400/30 shrink-0">
                        Holiday Rate
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-base sm:text-lg font-bold text-neutral-500 line-through decoration-rose-500/80 decoration-2">
                          ${CHRISTMAS_INTERIOR_ONLY_ORIGINAL_PRICE}
                        </span>
                        <span className="font-heading text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                          ${CHRISTMAS_INTERIOR_ONLY_PRICE} ONLY
                        </span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-sky-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    </div>
                  </button>
                </div>
              )}

              {/* Supporting Copy */}
              {isChristmasActive ? (
                <p className="text-xs sm:text-base text-neutral-300 max-w-2xl leading-relaxed font-normal">
                  <strong className="text-white">
                    Limited-Time Christmas Offer. Book Your Appointment Today!
                  </strong>{' '}
                  CREWW delivers mobile auto detailing directly to your driveway or workplace—pressure washing, foam hand wash, machine buffing, and deep cabin restoration.
                </p>
              ) : (
                <p className="text-xs sm:text-base md:text-lg text-neutral-300 max-w-2xl leading-relaxed font-normal">
                  CREWW delivers professional mobile auto detailing directly to your home driveway or workplace parking—performing exterior car detailing, interior car detailing, pressure washing, foam hand washing, and machine buffing right at your location.
                </p>
              )}

              {/* Mobile Car Visual Snapshot - Visible only on mobile */}
              <div
                className={`lg:hidden relative rounded-2xl overflow-hidden bg-[#0d0f17] shadow-xl my-3 border ${
                  isChristmasActive ? 'border-rose-500/35' : 'border-neutral-800'
                }`}
              >
                <OptimizedImage
                  src={heroImageSrc}
                  alt={heroImageAlt}
                  width={1376}
                  height={768}
                  className="w-full h-48 sm:h-64 object-cover"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-black/30 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-left">
                  <div>
                    <span
                      className={`text-[10px] tracking-wider uppercase font-bold block ${
                        isChristmasActive ? 'text-rose-300' : 'text-sky-400'
                      }`}
                    >
                      {isChristmasActive ? 'Christmas Showroom Standard' : 'Showroom Standard'}
                    </span>
                    <span className="text-xs font-bold text-white font-heading">
                      Deep Gloss &amp; Interior Sanitation
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-sky-300 px-2 py-0.5 bg-sky-500/20 rounded border border-sky-400/30">
                    On-Site Detailing
                  </span>
                </div>
              </div>

              {/* Live Christmas Countdown Timer */}
              {isChristmasActive && countdown && <ChristmasCountdown countdown={countdown} />}

              {/* Primary Action Row */}
              <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onBookService()}
                  className={`w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-xs sm:text-base font-bold tracking-wider uppercase text-white active:scale-[0.98] transition-all shadow-xl cursor-pointer min-h-[48px] ${
                    isChristmasActive
                      ? 'bg-gradient-to-r from-rose-600 via-sky-500 to-blue-600 hover:from-rose-500 hover:via-sky-400 hover:to-blue-500 shadow-rose-500/20 border border-rose-400/40'
                      : 'bg-gradient-to-r from-sky-500 via-sky-400 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-sky-500/25 border border-sky-300/40'
                  }`}
                >
                  <span>
                    {isChristmasActive ? 'BOOK YOUR DETAILING NOW' : 'BOOK ON-SITE DETAILING'}
                  </span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </button>

                <button
                  type="button"
                  onClick={onViewServices}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl text-xs sm:text-base font-semibold text-neutral-200 hover:text-white bg-[#0e111a] hover:bg-neutral-800 active:scale-[0.98] border border-neutral-700/80 transition-all cursor-pointer min-h-[48px]"
                >
                  <span>VIEW 3 PACKAGES</span>
                </button>
              </div>

              {/* Key Operational Differentiators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-2 text-xs sm:text-sm text-neutral-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>On-site water &amp; electricity required (manual check if unavailable)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Commercial pressure rinse &amp; foam hand wash</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Dual-action machine buffer clear coat wax</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Pay only after personal walkthrough inspection</span>
                </div>
              </div>

              {/* Trust Evidence Strip */}
              <div className="pt-2 border-t border-neutral-800/80 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-neutral-400">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-sky-400" />
                  <span className="text-neutral-300 font-medium">100% Mobile Fleet</span>
                </div>
                <span className="text-neutral-700 hidden sm:inline">·</span>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-sky-400" />
                  <span className="text-neutral-300 font-medium">Transparent Published Rates</span>
                </div>
                <span className="text-neutral-700 hidden sm:inline">·</span>
                <span className="text-sky-400 font-medium">Zero Travel Fees</span>
              </div>
            </div>

            {/* Right Column: Creative Automotive Visual Frame (Desktop only) */}
            <div className="hidden lg:block lg:col-span-5 relative">
              <div
                className={`relative rounded-3xl overflow-hidden bg-[#0d0f17] shadow-2xl group border ${
                  isChristmasActive ? 'border-rose-500/40 shadow-rose-950/30' : 'border-neutral-800/90'
                }`}
              >
                <OptimizedImage
                  src={heroImageSrc}
                  alt={heroImageAlt}
                  width={1376}
                  height={768}
                  className="w-full h-[380px] sm:h-[460px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070a] via-black/25 to-transparent" />

                {/* Lower Overlay Card */}
                <div
                  className={`absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#090b10]/90 backdrop-blur-md border text-left ${
                    isChristmasActive ? 'border-rose-500/35' : 'border-neutral-700/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span
                        className={`text-[10px] tracking-wider uppercase font-bold ${
                          isChristmasActive ? 'text-rose-300' : 'text-sky-400'
                        }`}
                      >
                        {isChristmasActive ? 'Christmas Special Finish' : 'Signature Finish'}
                      </span>
                      <p className="text-base font-bold text-white font-heading tracking-wide">
                        Flawless Clear Coat Depth
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-sky-400 px-2.5 py-1 bg-sky-500/10 rounded-md border border-sky-500/30">
                      At Your Location
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-1">
                    Gentle foam hand wash, paint decontamination, machine buffer wax &amp; deep cabin extraction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
