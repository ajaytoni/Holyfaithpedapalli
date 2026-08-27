import { useState } from "react";

// =====================================================
// IMPORT EXISTING IMAGES
// =====================================================

import schoolLogo from "./WhatsApp Image 2026-08-25 at 3.56.10 PM.jpeg";
import classroomImage from "./Image - 1786347378535 (1).jpeg";
import bathukammaImage from "./h23.avif";
import krishnashtamiImage from "./ChatGPT Image Aug 14, 2026, 12_01_36 PM.png";

// =====================================================
// FACILITIES IMAGES
// =====================================================

import cctvImage from "./cctv.jpeg";
import playgroundImage from "./playgrounds.jpeg";
import learningImage from "./learning.jpeg";
import personalityImage from "./personal.jpeg";

// =====================================================
// GALLERY PHOTOS
// =====================================================

import photo1 from "./Photo1.jpeg";
import photo2 from "./Photo2.jpeg";
import photo3 from "./Photo3.jpeg";
import photo4 from "./Photo4.jpeg";
import photo5 from "./Photo5.jpeg";
import photo6 from "./Photo6.jpeg";
import photo7 from "./Photo7.jpeg";
import photo8 from "./Photo8.jpeg";
import photo9 from "./Photo9.jpeg";
import photo10 from "./Photo10.jpeg";
import photo11 from "./Photo11.jpeg";
import photo12 from "./Photo12.jpeg";
import photo13 from "./Photo13.jpeg";
import photo14 from "./Photo14.jpeg";
import photo15 from "./Photo15.jpeg";
import photo16 from "./Photo16.jpeg";
import photo17 from "./Photo17.jpeg";
import photo18 from "./Photo18.jpeg";
import photo19 from "./Photo19.jpeg";
import photo20 from "./Photo20.jpeg";
import photo21 from "./Photo21.jpeg";
import photo22 from "./Photo22.jpeg";
import photo23 from "./Photo23.jpeg";
import photo24 from "./Photo24.jpeg";
import photo25 from "./Photo25.jpeg";
import photo26 from "./Photo26.jpeg";
import photo27 from "./Photo27.jpeg";
import photo28 from "./Photo28.jpeg";
import photo29 from "./Photo29.jpeg";
import photo30 from "./Photo30.jpeg";
import photo31 from "./Photo31.jpeg";
import photo32 from "./Photo32.jpeg";

// =====================================================
// SELECTED GALLERY PHOTOS
// =====================================================

const galleryPhotos = [
  photo5,
  photo7,
  photo8,
  photo9,
  photo10,
  photo13,
  photo14,
  photo15,
  photo19,
  photo20,
  photo22,
  photo32,
];

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // =====================================================
  // WHATSAPP
  // =====================================================

  const sendWhatsApp = () => {
    const phoneNumber = "916304480283";

    const text = `Hello Holy Faith Pedapalli,

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text
    )}`;

    window.open(url, "_blank");
  };

  // =====================================================
  // NAVIGATION
  // =====================================================

  const navItems = [
    ["Home", "home"],
    ["About", "about"],
    ["Programs", "programs"],
    ["Facilities", "facilities"],
    ["Admission", "admission"],
    ["Gallery", "gallery"],
    ["Contact", "contact"],
  ];

  const footerLinks = [
    ["Home", "home"],
    ["About Us", "about"],
    ["Programs", "programs"],
    ["Facilities", "facilities"],
    ["Admissions", "admission"],
    ["Gallery", "gallery"],
    ["Contact", "contact"],
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div
      style={{
        color: "#f3f4f6",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#6084ba",
        margin: 0,
        padding: 0,
        overflowX: "hidden",
      }}
    >

      {/* =====================================================
          RESPONSIVE CSS - EXTRA TIGHT VERSION
      ===================================================== */}

      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          padding: 0;
        }

        section {
          margin: 0 !important;
        }

        .section-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          margin: 0 0 7px !important;
        }

        .section-description {
          max-width: 850px;
          margin: 0 auto;
          line-height: 1.5;
        }

        /* =====================================================
           DESKTOP NAV
        ===================================================== */

        .desktop-nav {
          display: flex;
        }

        .mobile-menu-button {
          display: none;
        }

        .mobile-menu-popup {
          display: none;
        }

        .mobile-overlay {
          display: none;
        }

        .desktop-logo-image {
          display: block;
        }

        .school-logo-mobile {
          display: none;
        }

        /* =====================================================
           HOME
        ===================================================== */

        .home-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 28px;
        }

        .home-left {
          width: 100%;
        }

        .home-image-column {
          width: 100%;
        }

        .home-image-wrapper {
          width: 100%;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        .home-main-image {
          width: 100%;
          height: 310px;
        }

        .home-mobile-popups {
          display: none;
        }

        /* =====================================================
           ABOUT
        ===================================================== */

        .about-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
        }

        /* =====================================================
           PROGRAMS
        ===================================================== */

        .program-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .program-card {
          min-height: 0 !important;
          padding: 20px !important;
        }

        .program-card h3 {
          margin-top: 0 !important;
          margin-bottom: 8px !important;
        }

        .program-card p {
          line-height: 1.5 !important;
        }

        /* =====================================================
           FACILITIES
        ===================================================== */

        .facility-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          width: 100%;
          margin-top: 18px;
        }

        .facility-card {
          background-color: #ffffff;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
          overflow: hidden;
          padding: 0;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .facility-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 9px 22px rgba(0, 0, 0, 0.1);
        }

        .facility-image {
          display: block;
          width: 100%;
          height: 180px;
          object-fit: cover;
          object-position: center;
          margin: 0;
          padding: 0;
          cursor: pointer;
          background-color: #f7f9f2;
        }

        .facility-content {
          padding: 15px 18px 18px;
        }

        .facility-content h3 {
          font-size: 18px;
          color: #1f2937;
          margin: 0 0 7px;
          font-weight: 700;
        }

        .facility-content p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.5;
          text-align: left;
          margin: 0;
        }

        /* =====================================================
           ADMISSION
        ===================================================== */

        .admission-intro {
          max-width: 900px;
          margin: 0 auto 20px;
          text-align: center;
        }

        .admission-steps {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 10px;
        }

        .admission-step {
          min-height: 0 !important;
          padding: 15px 10px !important;
        }

        .admission-step > div {
          margin-bottom: 8px !important;
        }

        .admission-step h4 {
          line-height: 1.35 !important;
        }

        /* =====================================================
           GALLERY
        ===================================================== */

        .school-gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          column-gap: 8px;
          row-gap: 8px;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0;
          align-items: start;
        }

        .school-gallery-photo {
          display: block;
          width: 100%;
          height: auto;
          margin: 0;
          padding: 0;
          object-fit: contain;
          object-position: center;
          background: transparent;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .school-gallery-photo:hover {
          transform: scale(1.015);
        }

        /* =====================================================
           CONTACT
        ===================================================== */

        .contact-container {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          align-items: stretch;
        }

        .contact-card {
          margin-bottom: 0 !important;
          height: 100%;
          padding: 25px !important;
        }

        /* =====================================================
           FOOTER
        ===================================================== */

        .footer-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1.2fr;
          gap: 25px;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* =====================================================
           DESKTOP EXTRA TIGHTNESS
        ===================================================== */

        @media (min-width: 769px) {

          #home {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          #about {
            padding-top: 35px !important;
            padding-bottom: 35px !important;
          }

          #programs {
            padding-top: 35px !important;
            padding-bottom: 35px !important;
          }

          #facilities {
            padding-top: 35px !important;
            padding-bottom: 35px !important;
          }

          #admission {
            padding-top: 35px !important;
            padding-bottom: 35px !important;
          }

          #gallery {
            padding-top: 35px !important;
            padding-bottom: 35px !important;
          }

          #contact {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }

          .home-title {
            margin-bottom: 10px !important;
          }

          .home-description {
            margin-bottom: 14px !important;
            line-height: 1.55 !important;
          }

          .about-content {
            gap: 25px !important;
          }

          .about-text {
            line-height: 1.6 !important;
          }

          .about-content img {
            height: 300px !important;
          }

          .section-heading {
            margin-bottom: 15px !important;
          }

          .section-heading p {
            line-height: 1.5 !important;
          }

          .facility-grid {
            margin-top: 15px !important;
          }

          .facility-image {
            height: 170px !important;
          }

          .facility-content {
            padding: 13px 17px 16px !important;
          }

          .admission-intro h3 {
            margin-bottom: 8px !important;
          }

          .admission-intro p {
            margin-bottom: 8px !important;
            line-height: 1.5 !important;
          }

          .admission-steps {
            gap: 8px !important;
          }

          .admission-step {
            padding: 13px 9px !important;
          }

          .admission-step > div {
            width: 46px !important;
            height: 46px !important;
            margin-bottom: 7px !important;
            font-size: 19px !important;
          }

          #gallery > div:first-child {
            margin-bottom: 18px !important;
          }

          #gallery > div:first-child p {
            line-height: 1.5 !important;
          }

          .contact-card {
            padding: 25px !important;
          }

          footer {
            padding-top: 35px !important;
            padding-bottom: 15px !important;
          }

          .footer-container {
            gap: 25px !important;
          }
        }

        /* =====================================================
           TABLET
        ===================================================== */

        @media (max-width: 1000px) {

          .facility-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }

          .admission-steps {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .school-gallery-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .contact-container {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 900px) {

          .school-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .home-content {
            gap: 22px;
          }
        }

        /* =====================================================
           MOBILE
        ===================================================== */

        @media (max-width: 768px) {

          .main-navbar {
            padding: 8px 14px !important;
            min-height: 64px;
            height: 64px;
          }

          .desktop-logo-image {
            display: none !important;
          }

          .school-logo-mobile {
            display: flex !important;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            flex-shrink: 0;
          }

          .school-logo-mobile img {
            width: 48px;
            height: 48px;
            object-fit: contain;
            border-radius: 7px;
            background-color: white;
            padding: 2px;
            display: block;
          }

          .school-title {
            font-size: 18px !important;
            color: #ffffff !important;
            letter-spacing: 0 !important;
          }

          .desktop-nav {
            display: none !important;
          }

          .mobile-menu-button {
            display: flex !important;
            align-items: center;
            justify-content: center;
            width: 45px;
            height: 45px;
            font-size: 27px !important;
            border-radius: 8px;
          }

          .mobile-menu-popup {
            display: block !important;
            position: fixed !important;
            top: 74px !important;
            left: 12px !important;
            right: 12px !important;
            background: linear-gradient(
              135deg,
              #123b5d,
              #075985
            ) !important;
            border: 1px solid #38bdf8 !important;
            border-radius: 16px !important;
            padding: 10px !important;
            box-shadow:
              0 20px 50px rgba(0, 0, 0, 0.45),
              0 0 20px rgba(56, 189, 248, 0.15) !important;
            z-index: 9999 !important;
            animation: popupSlide 0.2s ease-out;
          }

          .mobile-menu-link {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            color: white !important;
            text-decoration: none !important;
            font-size: 16px !important;
            font-weight: 600 !important;
            padding: 13px 16px !important;
            border-radius: 10px !important;
          }

          .mobile-link-arrow {
            color: #67e8f9;
            font-size: 18px;
          }

          .mobile-overlay {
            display: block !important;
            position: fixed !important;
            inset: 0 !important;
            background-color: rgba(0, 0, 0, 0.4) !important;
            z-index: 9998 !important;
          }

          .section-container {
            width: 100%;
          }

          /* =====================================================
             HOME MOBILE
          ===================================================== */

          #home {
            padding: 38px 20px !important;
          }

          .home-content {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 22px !important;
          }

          .home-left {
            width: 100% !important;
            max-width: 100% !important;
          }

          .home-title {
            font-size: 32px !important;
            margin-bottom: 10px !important;
          }

          .home-description {
            font-size: 15px !important;
            line-height: 1.55 !important;
            margin-bottom: 14px !important;
          }

          .home-image-column {
            width: 100% !important;
          }

          .home-image-wrapper {
            width: 100% !important;
            max-width: 100% !important;
          }

          .home-main-image {
            height: 240px !important;
          }

          .home-mobile-popups {
            display: flex !important;
            flex-direction: column !important;
            gap: 8px !important;
            margin-top: 10px !important;
          }

          /* =====================================================
             ALL MOBILE SECTIONS
          ===================================================== */

          #about,
          #programs,
          #facilities,
          #admission,
          #gallery,
          #contact {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }

          #about {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          #programs {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          #facilities {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          #admission {
            padding-top: 38px !important;
            padding-bottom: 38px !important;
          }

          #gallery {
            padding: 35px 12px !important;
          }

          #contact {
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }

          .section-heading {
            margin-bottom: 20px !important;
          }

          .section-heading h2 {
            font-size: 29px !important;
            margin-bottom: 7px !important;
          }

          .section-description {
            font-size: 15px !important;
            line-height: 1.55 !important;
          }

          /* =====================================================
             ABOUT MOBILE - SAME TIGHT ALIGNMENT AS OTHER PAGES
          ===================================================== */

          #about {
            padding: 30px 20px !important;
            margin: 0 !important;
          }

          #about .section-container {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          #about .section-heading {
            margin: 0 0 14px !important;
            padding: 0 !important;
          }

          #about .section-heading h2 {
            font-size: 29px !important;
            line-height: 1.2 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          #about .about-content {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            justify-content: flex-start !important;
            gap: 14px !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          #about .about-content > div:first-child {
            width: 100% !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          #about .about-title {
            font-size: 23px !important;
            line-height: 1.25 !important;
            margin: 0 0 8px !important;
            padding: 0 !important;
          }

          #about .about-text {
            font-size: 14px !important;
            line-height: 1.5 !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          #about .about-content > div:last-child {
            width: 100% !important;
            min-width: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            display: block !important;
          }

          #about .about-content img {
            width: 100% !important;
            max-width: 100% !important;
            height: 220px !important;
            object-fit: cover !important;
            object-position: center !important;
            display: block !important;
            margin: 0 !important;
            border-radius: 12px !important;
          }

          #about p {
            margin-top: 0 !important;
            margin-bottom: 0 !important;
          }

          #about + section {
            margin-top: 0 !important;
          }

          /* =====================================================
             PROGRAMS MOBILE
          ===================================================== */

          .program-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }

          .program-card {
            min-height: auto !important;
            padding: 18px !important;
          }

          .program-card h3 {
            font-size: 21px !important;
          }

          .program-card p {
            font-size: 14px !important;
            line-height: 1.55 !important;
          }

          /* =====================================================
             FACILITIES MOBILE
          ===================================================== */

          .facility-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            margin-top: 18px !important;
          }

          .facility-card {
            min-height: auto !important;
          }

          .facility-image {
            height: 200px !important;
          }

          .facility-content {
            padding: 14px 17px 17px !important;
          }

          /* =====================================================
             ADMISSION MOBILE
          ===================================================== */

          .admission-intro {
            width: 100% !important;
            margin: 0 auto 22px !important;
            text-align: left !important;
          }

          .admission-intro h3 {
            font-size: 24px !important;
            line-height: 1.35 !important;
            margin-bottom: 10px !important;
          }

          .admission-intro p {
            font-size: 15px !important;
            line-height: 1.6 !important;
          }

          .admission-intro br {
            display: none !important;
          }

          #admission > .section-container > h3 {
            font-size: 25px !important;
            margin-bottom: 18px !important;
          }

          .admission-steps {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 10px !important;
            width: 100% !important;
          }

          .admission-step {
            min-height: 75px !important;
            width: 100% !important;
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            gap: 13px !important;
            padding: 13px !important;
            text-align: left !important;
            border-radius: 12px !important;
          }

          .admission-step > div {
            width: 48px !important;
            height: 48px !important;
            min-width: 48px !important;
            max-width: 48px !important;
            margin: 0 !important;
            flex-shrink: 0 !important;
          }

          .admission-step h4 {
            flex: 1 !important;
            width: auto !important;
            margin: 0 !important;
            text-align: left !important;
            font-size: 15px !important;
            line-height: 1.4 !important;
          }

          #admission .admission-intro + h3 {
            text-align: center !important;
          }

          #admission a[href="#contact"] {
            width: auto !important;
            min-width: 230px !important;
            text-align: center !important;
          }

          /* =====================================================
             GALLERY MOBILE
          ===================================================== */

          .school-gallery-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            column-gap: 6px !important;
            row-gap: 6px !important;
          }

          .school-gallery-photo {
            width: 100% !important;
            height: auto !important;
            border-radius: 5px !important;
          }

          /* =====================================================
             CONTACT MOBILE
          ===================================================== */

          .contact-container {
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
          }

          .contact-card {
            width: 100% !important;
            margin-bottom: 0 !important;
            padding: 22px !important;
          }

          /* =====================================================
             FOOTER MOBILE
          ===================================================== */

          footer {
            padding: 35px 20px 15px !important;
          }

          .footer-container {
            display: flex !important;
            flex-direction: column !important;
            gap: 22px !important;
          }

          /* =====================================================
             HOME BUTTONS
          ===================================================== */

          .admission-buttons {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 8px !important;
          }

          .admission-buttons a {
            width: 100% !important;
            text-align: center !important;
          }
        }

        /* =====================================================
           SMALL MOBILE
        ===================================================== */

        @media (max-width: 480px) {

          #home {
            padding: 34px 14px !important;
          }

          #about,
          #programs,
          #admission {
            padding-left: 14px !important;
            padding-right: 14px !important;
          }

          #facilities {
            padding: 34px 12px !important;
          }

          #gallery {
            padding: 32px 8px !important;
          }

          #contact {
            padding-left: 14px !important;
            padding-right: 14px !important;
          }

          .facility-grid {
            gap: 10px !important;
          }

          .facility-image {
            height: 195px !important;
          }

          .admission-step {
            gap: 12px !important;
            padding: 13px !important;
          }

          .admission-step > div {
            width: 48px !important;
            height: 48px !important;
            min-width: 48px !important;
            max-width: 48px !important;
            font-size: 20px !important;
          }

          .admission-step h4 {
            font-size: 14px !important;
          }

          .contact-card {
            padding: 20px !important;
          }
        }

        /* =====================================================
           LIGHTBOX
        ===================================================== */

        .lightbox-image {
          max-width: 80vw;
          max-height: 78vh;
          width: auto;
          height: auto;
          object-fit: contain;
          object-position: center;
          display: block;
          border-radius: 8px;
          box-shadow: 0 15px 50px rgba(0,0,0,0.55);
        }

        @media (max-width: 768px) {

          .lightbox-image {
            max-width: 94vw !important;
            max-height: 78vh !important;
          }
        }

        @keyframes popupSlide {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav
        className="main-navbar"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 50px",
          backgroundColor: "rgba(13, 15, 16, 0.99)",
          backdropFilter: "blur(10px)",
          color: "white",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          borderBottom: "1px solid rgba(109, 101, 101, 0.1)",
        }}
      >

        {/* LOGO */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >

          <img
            className="desktop-logo-image"
            src={schoolLogo}
            alt="Holy Faith School Logo"
            style={{
              width: "60px",
              height: "60px",
              objectFit: "contain",
              borderRadius: "8px",
              backgroundColor: "white",
              padding: "3px",
            }}
          />

          <div className="school-logo-mobile">
            <img
              src={schoolLogo}
              alt="Holy Faith School Logo"
            />
          </div>

          <h2
            className="school-title"
            style={{
              color: "#0ddf3a",
              margin: 0,
              fontWeight: "700",
              letterSpacing: "-0.5px",
              fontSize: "24px",
            }}
          >
            Holy Faith School
          </h2>

        </div>

        {/* DESKTOP NAV */}

        <div
          className="desktop-nav"
          style={{
            gap: "24px",
            alignItems: "center",
          }}
        >

          {navItems.map(([item, target]) => (
            <a
              key={item}
              href={`#${target}`}
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "15px",
              }}
            >
              {item}
            </a>
          ))}

        </div>

        {/* MOBILE BUTTON */}

        <button
          className="mobile-menu-button"
          onClick={() =>
            setMobileMenuOpen(!mobileMenuOpen)
          }
          aria-label="Open navigation menu"
          style={{
            display: "none",
            backgroundColor: "transparent",
            border: "none",
            color: "white",
            cursor: "pointer",
            padding: "5px",
          }}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* MOBILE OVERLAY */}

        {mobileMenuOpen && (
          <div
            className="mobile-overlay"
            onClick={closeMobileMenu}
          />
        )}

        {/* MOBILE MENU */}

        {mobileMenuOpen && (
          <div className="mobile-menu-popup">

            {navItems.map(([item, target]) => (
              <a
                key={item}
                href={`#${target}`}
                onClick={closeMobileMenu}
                className="mobile-menu-link"
              >
                <span>{item}</span>

                <span className="mobile-link-arrow">
                  →
                </span>
              </a>
            ))}

          </div>
        )}

      </nav>

      {/* =====================================================
          HOME
      ===================================================== */}

      <section
        id="home"
        style={{
          padding: "55px 50px",
          backgroundColor: "#F7F9F2",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          <div className="home-content">

            <div className="home-left">

              <h1
                className="home-title"
                style={{
                  fontSize: "42px",
                  fontWeight: "800",
                  color: "#2F8E26",
                  margin: "0 0 15px",
                  lineHeight: "1.2",
                }}
              >

                <span style={{ display: "block" }}>
                  Welcome to
                </span>

                <span
                  style={{
                    display: "block",
                    color: "#1F2937",
                  }}
                >
                  Holy Faith School
                </span>

              </h1>

              <div
                style={{
                  width: "60px",
                  height: "4px",
                  backgroundColor: "#87D132",
                  borderRadius: "10px",
                  marginBottom: "15px",
                }}
              />

              <p
                className="home-description"
                style={{
                  margin: "0 0 20px",
                  color: "#64748B",
                  fontSize: "17px",
                  lineHeight: "1.7",
                  textAlign: "left",
                }}
              >
                Holy Faith School in Moghalpura, Peddapalli is
                a prestigious educational institution committed
                to excellence in education. We provide students
                with quality learning, values, confidence,
                creativity, and holistic development.
              </p>

              <div
                className="admission-buttons"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "5px",
                }}
              >

                <a
                  href="#admission"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#DC2626",
                    color: "#FFFFFF",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontSize: "16px",
                    fontWeight: "800",
                    cursor: "pointer",
                    boxShadow:
                      "0 5px 15px rgba(220,38,38,0.20)",
                  }}
                >
                  🎓 Admissions Open
                </a>

                <a
                  href="#contact"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#2F8E26",
                    color: "#FFFFFF",
                    padding: "12px 20px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    fontSize: "16px",
                    fontWeight: "700",
                    cursor: "pointer",
                    boxShadow:
                      "0 5px 15px rgba(47,142,38,0.20)",
                  }}
                >
                  📝 Enquire Now for Admission
                </a>

              </div>

            </div>

            {/* HOME IMAGE */}

            <div className="home-image-column">

              <div className="home-image-wrapper">

                <div
                  className="home-main-image"
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: "16px",
                    overflow: "hidden",
                    border: "1px solid #E5E7EB",
                    boxShadow:
                      "0 8px 25px rgba(0,0,0,0.08)",
                  }}
                >

                  <img
                    src={photo13}
                    alt="Holy Faith School"
                    onClick={() =>
                      setSelectedImage(photo13)
                    }
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      cursor: "pointer",
                    }}
                  />

                </div>

                {/* MOBILE POPUPS */}

                <div className="home-mobile-popups">

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "13px 15px",
                      backgroundColor: "#123b5d",
                      border: "1px solid #38bdf8",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  >

                    <img
                      src={schoolLogo}
                      alt="School Logo"
                      style={{
                        width: "38px",
                        height: "38px",
                        objectFit: "contain",
                        borderRadius: "6px",
                        backgroundColor: "white",
                        padding: "2px",
                        flexShrink: 0,
                      }}
                    />

                    <div>

                      <strong
                        style={{
                          display: "block",
                          fontSize: "14px",
                        }}
                      >
                        Modern Classrooms
                      </strong>

                      <small
                        style={{
                          color: "#bae6fd",
                          fontSize: "12px",
                        }}
                      >
                        Smart learning environment
                      </small>

                    </div>

                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "13px 15px",
                      backgroundColor: "#123b5d",
                      border: "1px solid #38bdf8",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  >

                    <span style={{ fontSize: "24px" }}>
                      👩‍🏫
                    </span>

                    <div>

                      <strong
                        style={{
                          display: "block",
                          fontSize: "14px",
                        }}
                      >
                        Expert Teachers
                      </strong>

                      <small
                        style={{
                          color: "#bae6fd",
                          fontSize: "12px",
                        }}
                      >
                        Experienced teachers
                      </small>

                    </div>

                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "13px 15px",
                      backgroundColor: "#123b5d",
                      border: "1px solid #38bdf8",
                      borderRadius: "12px",
                      color: "white",
                    }}
                  >

                    <span style={{ fontSize: "24px" }}>
                      ⭐
                    </span>

                    <div>

                      <strong
                        style={{
                          display: "block",
                          fontSize: "14px",
                        }}
                      >
                        Quality Education
                      </strong>

                      <small
                        style={{
                          color: "#bae6fd",
                          fontSize: "12px",
                        }}
                      >
                        Learning with values
                      </small>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

{/* =====================================================
    ABOUT
===================================================== */}

<section
  id="about"
  style={{
    padding: "50px 50px",
    backgroundColor: "#ffffff",
    color: "#111827",
  }}
>
  <div
    className="section-container"
    style={{
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >

    {/* =====================================================
        ABOUT HEADING
    ===================================================== */}

    <div
      className="section-heading"
      style={{
        margin: 0,
        padding: 0,
      }}
    >
      <h2
        style={{
          fontSize: "36px",
          fontWeight: "700",
          color: "#111827",
          margin: "0 0 20px",
          textAlign: "center",
        }}
      >
        About Us
      </h2>
    </div>


    {/* =====================================================
        ABOUT CONTENT
    ===================================================== */}

    <div
      className="about-content"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        gap: "30px",
        margin: 0,
        padding: 0,
      }}
    >

      {/* =====================================================
          ABOUT TEXT
      ===================================================== */}

      <div
        className="about-text-column"
        style={{
          flex: "1 1 500px",
          minWidth: "280px",
          margin: 0,
          padding: 0,
        }}
      >

        <h3
          className="about-title"
          style={{
            fontSize: "30px",
            fontWeight: "800",
            color: "#2f8e26",
            margin: "0 0 12px",
            lineHeight: "1.2",
          }}
        >
          Premier Learning!
        </h3>

        <p
          className="about-text"
          style={{
            fontSize: "17px",
            lineHeight: "1.75",
            color: "#374151",
            textAlign: "left",
            margin: 0,
            padding: 0,
          }}
        >
          Holy Faith School provides quality education from Nursery to
          Class 10, combining modern teaching methods with value-based
          learning. We focus on holistic development, helping students
          build knowledge, confidence, leadership, and strong character
          to become responsible citizens of tomorrow. The primary goal
          is to groom today's young minds into leaders of tomorrow and
          thereby create a better society. The teaching methodology is
          rooted in understanding and not just academic scores alone.
        </p>

      </div>


      {/* =====================================================
          ABOUT IMAGE
      ===================================================== */}

      <div
        className="about-image-column"
        style={{
          flex: "1 1 450px",
          minWidth: "280px",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          margin: 0,
          padding: 0,
        }}
      >

        <img
          src={photo7}
          alt="Holy Faith School"
          style={{
            width: "100%",
            maxWidth: "520px",
            height: "340px",
            objectFit: "cover",
            borderRadius: "18px",
            display: "block",
            margin: 0,
            padding: 0,
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
            cursor: "pointer",
          }}
          onClick={() => setSelectedImage(photo7)}
        />

      </div>

    </div>

  </div>
</section>


{/* =====================================================
    ABOUT - MOBILE NO DEAD SPACE
===================================================== */}

<style>{`

  @media (max-width: 768px) {

    /* ==========================================
       ABOUT SECTION
    ========================================== */

    #about {
      padding: 25px 18px !important;
      margin: 0 !important;
    }


    /* ==========================================
       CONTAINER
    ========================================== */

    #about .section-container {
      width: 100% !important;
      max-width: 100% !important;
      margin: 0 auto !important;
      padding: 0 !important;
    }


    /* ==========================================
       HEADING
    ========================================== */

    #about .section-heading {
      margin: 0 !important;
      padding: 0 !important;
    }

    #about .section-heading h2 {
      font-size: 28px !important;
      line-height: 1.2 !important;
      margin: 0 0 12px !important;
      padding: 0 !important;
    }


    /* ==========================================
       CONTENT
       NO LARGE GAP
    ========================================== */

    #about .about-content {
      display: flex !important;
      flex-direction: column !important;
      flex-wrap: nowrap !important;
      align-items: stretch !important;

      gap: 0 !important;

      margin: 0 !important;
      padding: 0 !important;

      min-height: 0 !important;
      height: auto !important;
    }


    /* ==========================================
       TEXT COLUMN
    ========================================== */

    #about .about-text-column {
      width: 100% !important;
      min-width: 0 !important;

      flex: none !important;

      margin: 0 !important;
      padding: 0 !important;

      height: auto !important;
      min-height: 0 !important;
    }


    /* ==========================================
       TITLE
    ========================================== */

    #about .about-title {
      font-size: 24px !important;
      line-height: 1.2 !important;

      margin: 0 0 8px !important;
      padding: 0 !important;
    }


    /* ==========================================
       PARAGRAPH
    ========================================== */

    #about .about-text {
      font-size: 15px !important;
      line-height: 1.55 !important;

      margin: 0 !important;
      padding: 0 !important;

      height: auto !important;
      min-height: 0 !important;
    }


    /* ==========================================
       IMAGE COLUMN
       IMMEDIATELY AFTER TEXT
    ========================================== */

    #about .about-image-column {
      width: 100% !important;
      min-width: 0 !important;

      flex: none !important;

      display: flex !important;
      justify-content: center !important;
      align-items: flex-start !important;

      margin: 0 !important;
      padding: 0 !important;

      height: auto !important;
      min-height: 0 !important;
    }


    /* ==========================================
       IMAGE
    ========================================== */

    #about .about-image-column img {
      width: 100% !important;
      max-width: 100% !important;

      height: auto !important;
      max-height: none !important;

      object-fit: cover !important;

      display: block !important;

      margin: 0 !important;
      padding: 0 !important;

      border-radius: 18px !important;
    }

  }

`}</style>

      {/* =====================================================
          PROGRAMS
      ===================================================== */}

      <section
        id="programs"
        style={{
          padding: "50px 50px",
          backgroundColor: "#F7F9F2",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#2F8E26",
                margin: "0 0 8px",
              }}
            >
              Programs
            </h2>

            <div
              style={{
                width: "60px",
                height: "4px",
                backgroundColor: "#2f8e26",
                margin: "0 auto 15px",
              }}
            />

            <p
              className="section-description"
              style={{
                color: "#374151",
                fontSize: "17px",
              }}
            >
              Our programs are designed to provide children
              with a strong foundation for learning, creativity,
              confidence, discipline, and overall development.
            </p>

          </div>

          <div className="program-grid">

            {/* NURSERY */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                Nursery
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  fontWeight: "700",
                  margin: "0 0 10px",
                  color: "#ffffff",
                }}
              >
                Nursery
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  textAlign: "left",
                  margin: 0,
                }}
              >
                Hands-on learning with basic concepts like
                letters, numbers, shapes, stories, and colours.
              </p>

            </div>

            {/* LKG */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                LKG
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  fontWeight: "700",
                  margin: "0 0 10px",
                  color: "#ffffff",
                }}
              >
                LKG
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  textAlign: "left",
                  margin: 0,
                }}
              >
                Phonics reading, writing practice, motor skills,
                and basic arithmetic activities.
              </p>

            </div>

            {/* UKG */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                UKG
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  fontWeight: "700",
                  margin: "0 0 10px",
                  color: "#ffffff",
                }}
              >
                UKG
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  textAlign: "left",
                  margin: 0,
                }}
              >
                Foundation building in English, EVS, maths,
                handwriting, and discipline.
              </p>

            </div>

            {/* ACADEMIC CURRICULUM */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                Academic Curriculum
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  color: "#ffffff",
                  margin: "0 0 10px",
                }}
              >
                Classes (1st to 10th)
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.6",
                  margin: "0 0 7px",
                }}
              >
                Strong academic curriculum focusing on
                concept-based and activity-based learning.
              </p>

              <ul
                style={{
                  listStyleType: "none",
                  padding: 0,
                  margin: 0,
                  color: "#f3f4f6",
                  lineHeight: "1.7",
                }}
              >
                <li>✓ English</li>
                <li>✓ Environmental Science</li>
                <li>✓ Computers</li>
                <li>✓ Mathematics</li>
                <li>✓ General Science</li>
                <li>✓ Reading, Writing & Communication</li>
              </ul>

            </div>

            {/* HANDWRITING */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                Special Program
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  color: "#ffffff",
                  margin: "0 0 10px",
                }}
              >
                ✍️ Handwriting Improvement Program
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.6",
                  textAlign: "left",
                  margin: 0,
                }}
              >
                Our dedicated handwriting program helps children
                improve neatness and clarity, develop correct
                pencil grip, increase writing speed, strengthen
                fine motor skills, and build confidence in writing.
              </p>

            </div>

            {/* ABACUS */}

            <div
              className="program-card"
              style={{
                backgroundColor: "#2f8e26",
                padding: "25px",
                borderRadius: "16px",
                border: "1px solid #87d132",
              }}
            >

              <span
                style={{
                  display: "inline-block",
                  backgroundColor: "#87d132",
                  color: "#111827",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                Special Program
              </span>

              <h3
                style={{
                  fontSize: "23px",
                  color: "#ffffff",
                  margin: "0 0 10px",
                }}
              >
                🧮 Abacus & Mental Math Program
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.6",
                  textAlign: "left",
                  margin: 0,
                }}
              >
                Key benefits of our abacus training include fast
                calculation skills, improved concentration, sharp
                memory and focus, logical and analytical thinking,
                and a strong mathematics foundation.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          FACILITIES
      ===================================================== */}

      <section
        id="facilities"
        style={{
          padding: "50px 50px",
          backgroundColor: "#ffffff",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "36px",
                color: "#2F8E26",
                margin: "0 0 8px",
                fontWeight: "700",
              }}
            >
              Our Facilities
            </h2>

            <div
              style={{
                width: "40px",
                height: "4px",
                backgroundColor: "#87D132",
                margin: "0 auto 15px",
                borderRadius: "10px",
              }}
            />

            <p
              className="section-description"
              style={{
                color: "#64748B",
                fontSize: "17px",
              }}
            >
              We provide a safe, supportive, and modern
              learning environment with quality facilities that
              encourage academic excellence, creativity, sports,
              and overall personality development.
            </p>

          </div>

          <div className="facility-grid">

            {/* MODERN CLASSROOMS */}

            <div className="facility-card">

              <img
                src={classroomImage}
                alt="Modern Classrooms"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(classroomImage)
                }
              />

              <div className="facility-content">

                <h3>
                  Modern Classrooms
                </h3>

                <p>
                  Spacious and well-maintained classrooms designed
                  to provide students with a comfortable and focused
                  learning environment.
                </p>

              </div>

            </div>

            {/* EXPERIENCED TEACHERS */}

            <div className="facility-card">

              <img
                src={photo24}
                alt="Experienced Teachers"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(photo24)
                }
              />

              <div className="facility-content">

                <h3>
                  Experienced Teachers
                </h3>

                <p>
                  Highly skilled and experienced teachers who guide
                  students with care, encouragement, and modern
                  teaching methods.
                </p>

              </div>

            </div>

            {/* CCTV */}

            <div className="facility-card">

              <img
                src={cctvImage}
                alt="CCTV Surveillance"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(cctvImage)
                }
              />

              <div className="facility-content">

                <h3>
                  CCTV Surveillance
                </h3>

                <p>
                  CCTV surveillance helps maintain a safe and secure
                  campus environment for students, teachers, and staff.
                </p>

              </div>

            </div>

            {/* PLAYGROUND */}

            <div className="facility-card">

              <img
                src={playgroundImage}
                alt="Spacious Playground"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(playgroundImage)
                }
              />

              <div className="facility-content">

                <h3>
                  Spacious Playground
                </h3>

                <p>
                  Spacious playground facilities encourage students
                  to participate in sports, physical activities, and
                  outdoor games.
                </p>

              </div>

            </div>

            {/* LEARNING RESOURCES */}

            <div className="facility-card">

              <img
                src={learningImage}
                alt="Learning Resources"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(learningImage)
                }
              />

              <div className="facility-content">

                <h3>
                  Learning Resources
                </h3>

                <p>
                  Quality educational resources, interactive learning
                  materials, and supportive academic facilities help
                  students learn effectively.
                </p>

              </div>

            </div>

            {/* PERSONALITY DEVELOPMENT */}

            <div className="facility-card">

              <img
                src={personalityImage}
                alt="Personality Development"
                loading="lazy"
                className="facility-image"
                onClick={() =>
                  setSelectedImage(personalityImage)
                }
              />

              <div className="facility-content">

                <h3>
                  Personality Development
                </h3>

                <p>
                  We focus on communication, confidence, discipline,
                  creativity, leadership, and overall personality
                  development.
                </p>

              </div>

            </div>

          </div>

          {/* INFORMATION BOX */}

          <div
            style={{
              marginTop: "20px",
              backgroundColor: "#EAF6E5",
              padding: "20px 25px",
              borderRadius: "14px",
              borderLeft: "5px solid #2F8E26",
            }}
          >

            <p
              style={{
                color: "#374151",
                lineHeight: "1.6",
                margin: 0,
                textAlign: "left",
              }}
            >
              Holy Faith School has grown in excellence and
              reputation by providing a safe, supportive, and
              modern learning environment. Our focus is on
              quality education, modern teaching methods,
              interactive learning, and personality development
              to help students build a strong foundation for
              their future.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          ADMISSION
      ===================================================== */}

      <section
        id="admission"
        style={{
          padding: "50px 50px",
          backgroundColor: "#F7F9F2",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          {/* HEADING */}

          <div className="section-heading">

            <h2
              style={{
                fontSize: "38px",
                color: "#2F8E26",
                margin: "0 0 8px",
                fontWeight: "700",
              }}
            >
              Admission
            </h2>

            <div
              style={{
                width: "60px",
                height: "4px",
                backgroundColor: "#fb7185",
                margin: "0 auto",
                borderRadius: "10px",
              }}
            />

          </div>

          {/* INTRO */}

          <div className="admission-intro">

            <h3
              style={{
                fontSize: "30px",
                color: "#080707c6",
                margin: "0 0 12px",
              }}
            >
              Begin Your Child’s Bright Future With Us
            </h3>

            <p
              style={{
                fontSize: "18px",
                color: "#374151",
                lineHeight: "1.6",
                margin: "0 0 10px",
              }}
            >
              Nursery to 10th Class - Join Us for Excellence,
              <br />
              Quality & Empowerment.
            </p>

            <p
              style={{
                color: "#374151",
                fontSize: "16px",
                lineHeight: "1.6",
                margin: 0,
              }}
            >
              Admission to Holy Faith School follows a structured
              process that ensures a fair and transparent
              selection for students.
            </p>

          </div>

          {/* PROCESS TITLE */}

          <h3
            style={{
              textAlign: "center",
              fontSize: "28px",
              color: "#080707c6",
              margin: "0 0 20px",
            }}
          >
            Admission Process
          </h3>

          {/* STEPS */}

          <div className="admission-steps">

            {[
              "Visit the school campus",
              "Collect & fill admission form",
              "Interaction with teachers",
              "Submit required documents",
              "Confirm admission",
            ].map((step, index) => (

              <div
                className="admission-step"
                key={step}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "20px 15px",
                  borderRadius: "16px",
                  textAlign: "center",
                  border: "2px solid #fb7185",
                  boxShadow: "0 5px 18px rgba(0,0,0,0.05)",
                }}
              >

                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    flexShrink: 0,
                    margin: "0 auto 10px",
                    borderRadius: "50%",
                    backgroundColor: "#b04664",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "22px",
                    fontWeight: "800",
                  }}
                >
                  {index + 1}
                </div>

                <h4
                  style={{
                    fontSize: "16px",
                    lineHeight: "1.4",
                    margin: 0,
                    color: "#1f2937",
                    fontWeight: "700",
                  }}
                >
                  {step}
                </h4>

              </div>

            ))}

          </div>

          {/* INFORMATION BOX */}

          <div
            style={{
              marginTop: "20px",
              padding: "18px 22px",
              backgroundColor: "#EAF6E5",
              borderRadius: "12px",
              textAlign: "left",
              borderLeft: "5px solid #2F8E26",
            }}
          >

            <p
              style={{
                color: "#374151",
                lineHeight: "1.6",
                margin: 0,
                fontSize: "16px",
              }}
            >
              For admission enquiries, fees, eligibility, and
              required documents, please contact Holy Faith School.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginTop: "12px",
              }}
            >

              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#2F8E26",
                  color: "#FFFFFF",
                  padding: "11px 22px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow:
                    "0 5px 15px rgba(47,142,38,0.20)",
                }}
              >
                📝 Enquire About Admission
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          GALLERY
      ===================================================== */}

      <section
        id="gallery"
        style={{
          padding: "50px 20px",
          backgroundColor: "#e4f0c5",
          color: "#1F2937",
          margin: 0,
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >

          <h2
            style={{
              fontSize: "38px",
              fontWeight: "700",
              color: "#2F8E26",
              margin: "0 0 8px",
            }}
          >
            Gallery
          </h2>

          <div
            style={{
              width: "60px",
              height: "4px",
              backgroundColor: "#87D132",
              margin: "0 auto 14px",
              borderRadius: "10px",
            }}
          />

          <p
            style={{
              maxWidth: "850px",
              margin: "0 auto",
              color: "#64748B",
              fontSize: "17px",
              lineHeight: "1.6",
            }}
          >
            A glimpse of our classrooms, celebrations,
            activities, and memorable moments at
            Holy Faith School, Peddapalli.
          </p>

        </div>

        <div className="school-gallery-grid">

          {galleryPhotos.map((photo, index) => (

            <img
              key={index}
              src={photo}
              alt={`Holy Faith School Gallery ${index + 1}`}
              loading="lazy"
              onClick={() =>
                setSelectedImage(photo)
              }
              className="school-gallery-photo"
            />

          ))}

        </div>

      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        style={{
          padding: "55px 50px",
          backgroundColor: "#ffffff",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "36px",
                color: "#2F8E26",
                margin: "0 0 8px",
              }}
            >
              Contact Us
            </h2>

            <p
              style={{
                color: "#64748B",
                fontSize: "17px",
                margin: 0,
              }}
            >
              Get in touch with Holy Faith School, Peddapalli
            </p>

          </div>

          <div className="contact-container">

            {/* SCHOOL CONTACT */}

            <div
              className="contact-card"
              style={{
                backgroundColor: "#1e293b",
                padding: "35px",
                borderRadius: "20px",
              }}
            >

              <h3
                style={{
                  color: "#25D366",
                  fontSize: "25px",
                  marginTop: 0,
                }}
              >
                School Contact Details
              </h3>

              <h4 style={{ color: "white" }}>
                📍 Address
              </h4>

              <a
                href="https://www.google.com/search?q=HOLY+FAITH+SCHOOL%2C+Moghalpura%2C+Peddapalli%2C+Telangana"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#9ca3af",
                  lineHeight: "1.7",
                  textDecoration: "none",
                }}
              >
                J97H+63G, Moghalpura,
                <br />
                Peddapalli, Telangana 505172
              </a>

              <h4 style={{ color: "white" }}>
                📞 Phone
              </h4>

              <a
                href="tel:+916304480283"
                style={{
                  color: "#25D366",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                +91 63044 80283
              </a>

              <h4 style={{ color: "white" }}>
                📧 Email
              </h4>

              <p style={{ color: "#9ca3af" }}>
                holyfaithschoolpdpl@gmail.com
              </p>

              <h4 style={{ color: "white" }}>
                🕘 School Timings
              </h4>

              <p style={{ color: "#9ca3af" }}>
                8:00 AM – 5:00 PM
              </p>

              <h4 style={{ color: "white" }}>
                🎓 Classes
              </h4>

              <p style={{ color: "#9ca3af" }}>
                Nursery to 10th Class
              </p>

            </div>

            {/* SEND MESSAGE */}

            <div
              className="contact-card"
              style={{
                backgroundColor: "#1e293b",
                padding: "35px",
                borderRadius: "20px",
              }}
            >

              <h3
                style={{
                  color: "#25D366",
                  fontSize: "25px",
                  marginTop: 0,
                }}
              >
                Send us a message
              </h3>

              <label style={{ color: "#94a3b8" }}>
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                placeholder="Your Name"
                style={{
                  width: "100%",
                  padding: "13px",
                  margin: "8px 0 18px",
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                }}
              />

              <label style={{ color: "#94a3b8" }}>
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Your Email"
                style={{
                  width: "100%",
                  padding: "13px",
                  margin: "8px 0 18px",
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                }}
              />

              <label style={{ color: "#94a3b8" }}>
                Phone
              </label>

              <input
                type="tel"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                placeholder="Your Phone Number"
                style={{
                  width: "100%",
                  padding: "13px",
                  margin: "8px 0 18px",
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                }}
              />

              <label style={{ color: "#94a3b8" }}>
                Message
              </label>

              <textarea
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                placeholder="Write your message..."
                rows={4}
                style={{
                  width: "100%",
                  padding: "13px",
                  margin: "8px 0 20px",
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                  resize: "vertical",
                }}
              />

              <button
                type="button"
                onClick={sendWhatsApp}
                style={{
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: "8px",
                  backgroundColor: "#25D366",
                  color: "#070a12",
                  fontSize: "16px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                💬 WhatsApp Inquiry
              </button>

            </div>

          </div>

        </div>

      </section>
{/* =====================================================
    FOOTER - COMPACT / TIGHT
===================================================== */}

<footer
  style={{
    backgroundColor: "#080b12",
    color: "white",
    padding: "28px 35px 12px",
  }}
>
  <div
    className="footer-container"
    style={{
      display: "grid",
      gridTemplateColumns: "1.2fr 0.7fr 1.2fr",
      gap: "25px",
      maxWidth: "1100px",
      margin: "0 auto",
      alignItems: "start",
    }}
  >

    {/* =====================================================
        BRAND
    ===================================================== */}

    <div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >

        <img
          src={schoolLogo}
          alt="Holy Faith School Logo"
          style={{
            width: "42px",
            height: "42px",
            objectFit: "contain",
            backgroundColor: "white",
            borderRadius: "6px",
            padding: "2px",
          }}
        />

        <h3
          style={{
            color: "white",
            fontSize: "19px",
            margin: 0,
            lineHeight: "1.2",
            fontWeight: "700",
          }}
        >
          Holy Faith High School
        </h3>

      </div>

      <h4
        style={{
          color: "#25D366",
          fontSize: "11px",
          textTransform: "uppercase",
          margin: "12px 0 6px",
          fontWeight: "700",
        }}
      >
        About Us
      </h4>

      <p
        style={{
          fontSize: "13px",
          lineHeight: "1.45",
          color: "#9ca3af",
          margin: 0,
          maxWidth: "370px",
        }}
      >
        Holy Faith High School is committed to nurturing
        students with quality education, values, innovation,
        and holistic development.
      </p>

    </div>


    {/* =====================================================
        QUICK LINKS
    ===================================================== */}

    <div
      className="footer-quick-links"
    >

      <h4
        style={{
          color: "white",
          fontSize: "14px",
          textTransform: "uppercase",
          margin: "2px 0 10px",
          fontWeight: "700",
        }}
      >
        Quick Links
      </h4>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
        }}
      >

        {footerLinks.map(([link, targetId]) => (

          <a
            key={link}
            href={`#${targetId}`}
            style={{
              color: "#9ca3af",
              textDecoration: "none",
              fontSize: "13px",
              lineHeight: "1.3",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#25D366";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            {link}
          </a>

        ))}

      </div>

    </div>


    {/* =====================================================
        GOOGLE MAP
    ===================================================== */}

    <div>

      <h4
        style={{
          color: "white",
          fontSize: "14px",
          textTransform: "uppercase",
          margin: "2px 0 10px",
          fontWeight: "700",
        }}
      >
        Google Map
      </h4>

      <div
        style={{
          width: "100%",
          height: "145px",
          borderRadius: "7px",
          overflow: "hidden",
          border: "1px solid #2d3748",
        }}
      >

        <iframe
          title="Holy Faith School Location Map"
          src="https://www.google.com/maps?q=Holy%20Faith%20School%20Moghalpura%20Peddapalli&output=embed"
          width="100%"
          height="100%"
          style={{
            border: 0,
            display: "block",
          }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

      </div>

    </div>

  </div>


  {/* =====================================================
      COPYRIGHT
  ===================================================== */}

  <div
    style={{
      marginTop: "18px",
      paddingTop: "10px",
      borderTop: "1px solid #1f2937",
      textAlign: "center",
      color: "#6b7280",
      fontSize: "12px",
      lineHeight: "1.4",
    }}
  >

    © {new Date().getFullYear()} Holy Faith High School.
    All Rights Reserved. Developed by{" "}

    <a
      href="https://www.astroideasoftway.com/"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        color: "#3b82f6",
        fontWeight: "700",
        textDecoration: "none",
        cursor: "pointer",
      }}
    >
      AstroIdea Softway LLP
    </a>

  </div>

</footer>


{/* =====================================================
    MOBILE FOOTER STYLES
===================================================== */}

<style>
  {`
    @media (max-width: 768px) {

      .footer-container {
        grid-template-columns: 1fr !important;
        gap: 22px !important;
        text-align: center !important;
      }

      .footer-container > div {
        width: 100% !important;
      }

      /* ==========================================
         BRAND - CENTER
      ========================================== */

      .footer-container > div:first-child {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
      }

      .footer-container > div:first-child > div:first-child {
        justify-content: center !important;
      }

      .footer-container > div:first-child p {
        margin-left: auto !important;
        margin-right: auto !important;
      }


      /* ==========================================
         QUICK LINKS - CENTER
      ========================================== */

      .footer-quick-links {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;
        width: 100% !important;
      }

      .footer-quick-links h4 {
        text-align: center !important;
        width: 100% !important;
      }

      .footer-quick-links > div {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        text-align: center !important;
        width: 100% !important;
      }

      .footer-quick-links a {
        text-align: center !important;
      }


      /* ==========================================
         GOOGLE MAP - CENTER
      ========================================== */

      .footer-container > div:nth-child(3) {
        text-align: center !important;
      }

      .footer-container > div:nth-child(3) h4 {
        text-align: center !important;
      }


      /* ==========================================
         COPYRIGHT
      ========================================== */

      footer > div:last-child {
        text-align: center !important;
        margin-top: 16px !important;
        padding-top: 10px !important;
      }

    }
  `}
</style>


{/* =====================================================
    IMAGE VIEWER / LIGHTBOX
===================================================== */}

{selectedImage && (

  <div
    onClick={() => setSelectedImage(null)}
    style={{
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0, 0, 0, 0.92)",
      zIndex: 99999,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      cursor: "zoom-out",
    }}
  >

    <button
      onClick={() => setSelectedImage(null)}
      aria-label="Close image"
      style={{
        position: "fixed",
        top: "18px",
        right: "20px",
        width: "45px",
        height: "45px",
        borderRadius: "50%",
        border: "none",
        backgroundColor: "rgba(255,255,255,0.15)",
        color: "#ffffff",
        fontSize: "30px",
        lineHeight: "1",
        cursor: "pointer",
        zIndex: 100000,
      }}
    >
      ×
    </button>

    <img
      src={selectedImage}
      alt="Full Size View"
      className="lightbox-image"
      onClick={(e) => e.stopPropagation()}
      style={{
        maxWidth: "90vw",
        maxHeight: "88vh",
        width: "auto",
        height: "auto",
        objectFit: "contain",
        objectPosition: "center",
        display: "block",
        borderRadius: "8px",
        boxShadow: "0 15px 50px rgba(0,0,0,0.55)",
      }}
    />

  </div>

)}

</div>
);
}

export default App;