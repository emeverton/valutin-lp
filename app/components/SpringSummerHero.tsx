"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PageContent } from "../lib/editor/content";
import { heroPortraits, nextPortrait } from "../lib/hero-slideshow";
import styles from "./SpringSummerHero.module.css";

const poster = "/media/valutin-spring-summer-carousel-poster.jpg";
const christmasBanner = "/media/valutin-natal.jpg";
const christmasVideo = "/media/valutin-natal-vinheta.mp4";
const christmasMobileVideo = "/media/valutin-natal-vinheta-mobile.mp4";
const christmasDuration = 9000;
const christmasFrameDuration = 2000;
const portraitDuration = 5000;

export default function SpringSummerHero({ content, christmasFirst = false }: { content: PageContent; christmasFirst?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const christmasVideoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [desktop, setDesktop] = useState(false);
  const [christmasVideoFailed, setChristmasVideoFailed] = useState(false);
  const [christmasVideoEnded, setChristmasVideoEnded] = useState(false);
  const [fadingChristmas, setFadingChristmas] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<"christmas" | "film" | null>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const hasFilm = Boolean(content.heroVideo);
  const filmSlide = christmasFirst ? 1 : 0;
  const firstPortrait = filmSlide + (hasFilm ? 1 : 0);
  const slideCount = firstPortrait + heroPortraits.length;
  const showingChristmas = christmasFirst && slide === 0;
  const christmasVideoSource = desktop ? christmasVideo : christmasMobileVideo;
  const showingChristmasVideo = showingChristmas && motionAllowed && !christmasVideoFailed;
  const holdingChristmasFrame = showingChristmasVideo && christmasVideoEnded;
  const showingFilm = slide === filmSlide && hasFilm;
  const showingPhotos = slide >= firstPortrait;
  const currentPortrait = slide - firstPortrait;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopViewport = window.matchMedia("(min-width: 768px)");
    const syncMotion = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches) {
        setPlayingVideo(null);
        setChristmasVideoEnded(false);
        setFadingChristmas(false);
        if (!christmasFirst) setSlide((current) => Math.max(firstPortrait, current));
      }
    };
    const syncViewport = () => {
      setDesktop(desktopViewport.matches);
      setPlayingVideo((current) => current === "christmas" ? null : current);
      setChristmasVideoFailed(false);
      setChristmasVideoEnded(false);
    };
    const syncVisibility = () => setPageVisible(!document.hidden);
    syncMotion();
    syncViewport();
    syncVisibility();
    preference.addEventListener("change", syncMotion);
    desktopViewport.addEventListener("change", syncViewport);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      preference.removeEventListener("change", syncMotion);
      desktopViewport.removeEventListener("change", syncViewport);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, [christmasFirst, firstPortrait]);

  useEffect(() => {
    const element = showingChristmasVideo ? christmasVideoRef.current : videoRef.current;
    if ((!showingFilm && !showingChristmasVideo) || !element || !motionAllowed || holdingChristmasFrame) return;
    if (paused || !pageVisible) { element.pause(); return; }
    let cancelled = false;
    void element.play().catch(() => {
      if (cancelled || document.hidden) return;
      if (showingChristmasVideo) setChristmasVideoFailed(true);
      else setSlide(firstPortrait);
    });
    return () => { cancelled = true; };
  }, [christmasVideoSource, firstPortrait, holdingChristmasFrame, motionAllowed, paused, pageVisible, showingChristmasVideo, showingFilm]);

  useEffect(() => {
    if ((showingChristmasVideo && !holdingChristmasFrame) || showingFilm || paused || !motionAllowed || !pageVisible) return;
    const duration = showingChristmas ? (holdingChristmasFrame ? christmasFrameDuration : christmasDuration) : portraitDuration;
    const timer = window.setTimeout(() => {
      if (holdingChristmasFrame) {
        setChristmasVideoEnded(false);
        setPlayingVideo(null);
        setFadingChristmas(hasFilm);
      }
      setSlide(slide + 1 < slideCount ? slide + 1 : christmasFirst ? 0 : firstPortrait);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [slide, slideCount, christmasFirst, firstPortrait, hasFilm, showingChristmas, showingChristmasVideo, holdingChristmasFrame, showingFilm, paused, motionAllowed, pageVisible]);

  function navigate(direction: number) {
    setPlayingVideo(null);
    setChristmasVideoEnded(false);
    setFadingChristmas(false);
    setSlide((current) => {
      if (christmasFirst) return (current + direction + slideCount) % slideCount;
      const portrait = current >= firstPortrait ? current - firstPortrait : direction > 0 ? -1 : 0;
      return firstPortrait + nextPortrait(portrait, direction);
    });
  }

  function finishFilm() {
    setPlayingVideo(null);
    setSlide(firstPortrait);
  }

  return (
    <section aria-label="Destaques do catálogo Valutin" aria-roledescription="carrossel" className={`${styles.hero} ${showingChristmas ? styles.christmasActive : ""} ${showingPhotos ? styles.photosActive : ""}`}>
      {(showingChristmas || fadingChristmas) && (
        <div
          className={`${styles.christmas} ${fadingChristmas ? styles.christmasLeaving : ""}`}
          aria-hidden={fadingChristmas}
          onAnimationEnd={() => setFadingChristmas(false)}
        >
          <h1 className="sr-only">O Natal chegou na Valutin</h1>
          <picture className={styles.christmasPicture}>
            <source media="(min-width: 768px)" srcSet="/media/valutin-natal-desktop.jpg" />
            <Image src={christmasBanner} alt="Ilustração de Papai Noel com crianças e presentes da Valutin" fill unoptimized loading="eager" fetchPriority="high" sizes="100vw" className={styles.christmasImage} />
          </picture>
          {(showingChristmasVideo || fadingChristmas) && (
            <video ref={christmasVideoRef} src={christmasVideoSource} muted playsInline preload="auto" aria-hidden="true"
              onPlaying={() => setPlayingVideo("christmas")} onEnded={() => setChristmasVideoEnded(true)}
              onError={() => setChristmasVideoFailed(true)}
              className={`${styles.christmasVideo} ${playingVideo === "christmas" || fadingChristmas ? "opacity-100" : "opacity-0"}`} />
          )}
        </div>
      )}
      <div className={styles.intro} aria-hidden={!showingFilm}>
        {content.heroVideo && <Image src={content.heroPoster || poster} alt="" fill priority={!christmasFirst} unoptimized sizes="100vw" className="object-cover object-center" />}
        {showingFilm && motionAllowed && (
          <video ref={videoRef} muted playsInline preload="metadata" poster={content.heroPoster || poster} aria-hidden="true"
            onPlaying={() => setPlayingVideo("film")} onPause={() => setPlayingVideo(null)} onEnded={finishFilm} onError={finishFilm}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${playingVideo === "film" ? "opacity-100" : "opacity-0"}`}>
            <source src={content.heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#13273a]/85 via-[#13273a]/45 to-[#13273a]/10" />
      </div>
      <div className={styles.portraits} aria-hidden={!showingPhotos}>
        {heroPortraits.map((photo, index) => {
          const companion = heroPortraits[nextPortrait(index)];
          return <div key={photo.src} aria-hidden={index !== currentPortrait} className={`${styles.portrait} ${index === currentPortrait ? styles.active : ""}`}>
            <div className={styles.photoFrame}><Image src={photo.src} alt={photo.alt} fill unoptimized sizes="(max-width: 767px) 100vw, 36vw" loading={index < 2 ? "eager" : "lazy"} className={styles.photo} /></div>
            <div className={`${styles.photoFrame} ${styles.companion}`}><Image src={companion.src} alt={companion.alt} fill unoptimized sizes="36vw" className={styles.photo} /></div>
          </div>;
        })}
      </div>
      {!showingChristmas && <div className={styles.copy}>
        <p className={styles.eyebrow}>{content.heroEyebrow}</p>
        <h1 className={styles.title}>{showingPhotos ? "A delicadeza de ser criança." : content.heroTitle}</h1>
        <p className={styles.description}>{showingPhotos ? "Bordados, cores suaves e sorrisos que vestem a infância." : content.heroDescription}</p>
        <a href={content.heroCtaHref} className={styles.cta}>{showingPhotos ? "Conheça a coleção" : content.heroCta} <span aria-hidden="true">→</span></a>
      </div>}
      <div className={styles.controls}>
        <div className={styles.arrows}>
          <button type="button" onClick={() => navigate(-1)} aria-label="Slide anterior">←</button>
          <button type="button" onClick={() => navigate(1)} aria-label="Próximo slide">→</button>
          {motionAllowed && <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Retomar apresentação" : "Pausar apresentação"} aria-pressed={paused}>{paused ? "▶" : "Ⅱ"}</button>}
        </div>
        <span className={styles.counter} aria-live={paused || !motionAllowed ? "polite" : "off"}>{showingChristmas ? "Natal na Valutin" : showingFilm ? "Filme da coleção" : `${String(currentPortrait + 1).padStart(2, "0")} / ${String(heroPortraits.length).padStart(2, "0")}`}</span>
      </div>
    </section>
  );
}
