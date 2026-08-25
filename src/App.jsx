import { useState } from "react";

// =====================================================
// IMPORT EXISTING IMAGES
// =====================================================
import schoolLogo from "./WhatsApp Image 2026-08-12 at 10.29.20 AM.jpeg";
import classroomImage from "./Image - 1786347378535 (1).jpeg";
import bathukammaImage from "./h23.avif";
import krishnashtamiImage from "./ChatGPT Image Aug 14, 2026, 12_01_36 PM.png";

// =====================================================
// IMPORT 32 GALLERY PHOTOS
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
// ALL GALLERY PHOTOS
// 3 EXISTING + 32 NEW = 35 PHOTOS
// =====================================================
const galleryPhotos = [
  classroomImage,
  bathukammaImage,
  krishnashtamiImage,

  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo9,
  photo10,
  photo11,
  photo12,
  photo13,
  photo14,
  photo15,
  photo16,
  photo17,
  photo18,
  photo19,
  photo20,
  photo21,
  photo22,
  photo23,
  photo24,
  photo25,
  photo26,
  photo27,
  photo28,
  photo29,
  photo30,
  photo31,
  photo32,
];

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
          RESPONSIVE CSS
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

        .section-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 45px;
        }

        .section-heading h2 {
          margin: 0 0 15px;
        }

        .section-description {
          max-width: 850px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .matter {
          text-align: left;
        }

        .matter p {
          line-height: 1.8;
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
          gap: 60px;
        }

        .home-left {
          width: 100%;
        }

        .home-image-column {
          width: 100%;
        }

        .home-image-wrapper {
          width: 100%;
          max-width: 520px;
          margin-left: auto;
          margin-right: auto;
        }

        .home-main-image {
          width: 100%;
          height: 360px;
        }

        .home-mobile-popups {
          display: none;
        }

        /* =====================================================
           FACILITIES
        ===================================================== */

        .facility-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .facility-card {
          min-height: 300px;
        }

        /* =====================================================
           ADMISSION
        ===================================================== */

        .admission-intro {
          max-width: 900px;
          margin: 0 auto 55px;
          text-align: center;
        }

        .admission-steps {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
        }

        .admission-step {
          min-height: 190px;
        }

        /* =====================================================
           GALLERY
           FULL PHOTOS
           NO CROPPING
        ===================================================== */

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
          width: 100%;
          align-items: stretch;
        }

        .gallery-card {
          width: 100%;
          height: 300px;
          overflow: hidden;
          border-radius: 14px;
          background: transparent;
          border: none;
          box-shadow: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gallery-photo-wrapper {
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gallery-photo {
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center;
          display: block;
          background: transparent;
          transition: transform 0.3s ease;
        }

        .gallery-card:hover .gallery-photo {
          transform: scale(1.02);
        }

        /* =====================================================
           CONTACT
        ===================================================== */

        .contact-container {
          max-width: 750px;
          margin: 0 auto;
        }

        /* =====================================================
           FOOTER
        ===================================================== */

        .footer-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 1.2fr;
          gap: 50px;
          max-width: 1200px;
          margin: 0 auto;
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
            padding: 15px 16px !important;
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
            background-color: rgba(0, 0, 0, 0.40) !important;
            z-index: 9998 !important;
          }

          .section-container {
            width: 100%;
          }

          /* HOME */

          #home {
            padding: 65px 20px !important;
          }

          .home-content {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 35px !important;
          }

          .home-left {
            width: 100% !important;
            max-width: 100% !important;
          }

          .home-title {
            font-size: 34px !important;
          }

          .home-description {
            font-size: 15px !important;
          }

          .home-image-column {
            width: 100% !important;
          }

          .home-image-wrapper {
            width: 100% !important;
            max-width: 100% !important;
          }

          .home-main-image {
            height: 260px !important;
          }

          .home-mobile-popups {
            display: flex !important;
            flex-direction: column !important;
            gap: 10px !important;
            margin-top: 14px !important;
          }

          /* SECTIONS */

          #about,
          #programs,
          #facilities,
          #admission,
          #gallery,
          #contact {
            padding-left: 20px !important;
            padding-right: 20px !important;
          }

          .section-heading {
            margin-bottom: 35px;
          }

          .section-heading h2 {
            font-size: 30px !important;
          }

          .section-description {
            font-size: 15px !important;
          }

          /* ABOUT */

          .about-title {
            font-size: 24px !important;
          }

          .about-text {
            font-size: 15px !important;
            text-align: left !important;
          }

          /* PROGRAMS */

          .program-grid {
            grid-template-columns: 1fr !important;
          }

          /* FACILITIES */

          .facility-grid {
            grid-template-columns: 1fr !important;
          }

          .facility-card {
            min-height: auto !important;
          }

          /* ADMISSION */

          .admission-intro {
            text-align: left !important;
          }

          .admission-intro h3 {
            font-size: 26px !important;
          }

          .admission-steps {
            grid-template-columns: 1fr !important;
            gap: 18px !important;
          }

          .admission-step {
            min-height: auto !important;
            text-align: left !important;
            display: flex;
            align-items: center;
            gap: 18px;
          }

          /* MOBILE GALLERY */

          .gallery-grid {
            grid-template-columns: 1fr !important;
            gap: 15px !important;
          }

          .gallery-card {
            height: 260px !important;
            width: 100% !important;
          }

          .gallery-photo-wrapper {
            width: 100% !important;
            height: 100% !important;
          }

          .gallery-photo {
            width: 100% !important;
            height: 100% !important;
            object-fit: contain !important;
            object-position: center !important;
          }

          /* CONTACT */

          .contact-card {
            padding: 25px !important;
          }

          /* FOOTER */

          footer {
            padding: 45px 20px 20px !important;
          }

          .footer-container {
            display: flex !important;
            flex-direction: column !important;
            gap: 35px !important;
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

          {/* DESKTOP LOGO */}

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

          {/* MOBILE LOGO */}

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

        {/* MOBILE POPUP */}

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
          padding: "90px 50px",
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
                  margin: "0 0 20px",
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
                  marginBottom: "25px",
                }}
              />

              <p
                className="home-description"
                style={{
                  margin: "0 0 30px",
                  color: "#64748B",
                  fontSize: "17px",
                  lineHeight: "1.8",
                  textAlign: "left",
                }}
              >
                Holy Faith School in Moghalpura, Peddapalli is
                a prestigious educational institution committed
                to excellence in education. We provide students
                with quality learning, values, confidence,
                creativity, and holistic development.
              </p>

              <a
                href="#contact"
                style={{
                  display: "inline-block",
                  backgroundColor: "#2F8E26",
                  color: "#FFFFFF",
                  padding: "14px 30px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "700",
                }}
              >
                Enquire Now
              </a>

            </div>

            {/* =================================================
                HOME RIGHT IMAGE
                PHOTO 13 REPLACED OLD CLASSROOM IMAGE
            ================================================= */}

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
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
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
          padding: "80px 50px",
          backgroundColor: "#ffffff",
          color: "#111827",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#111827",
              }}
            >
              About Us
            </h2>

          </div>

          <div className="matter">

            {[
              [
                "Premier Learning!",
                `Holy Faith School provides quality education from Nursery to Class 10, combining modern teaching methods with value-based learning. We focus on holistic development, helping students build knowledge, confidence, leadership, and strong character to become responsible citizens of tomorrow. The primary goal is to groom today's young minds into leaders of tomorrow and thereby create a better society. The teaching methodology is rooted in understanding and not just academic scores alone.`,
              ],
              [
                "Superior Infrastructure!",
                `Over the years, our school has grown in both excellence and reputation by providing a safe, supportive, and modern learning environment. We have highly skilled and experienced teachers, CCTV surveillance for student safety, spacious playgrounds for sports and activities, and well-developed infrastructure with all essential amenities to support quality education and overall student development.`,
              ],
              [
                "Transforming Talent into Successful Careers",
                `Since Some Years, Holy Faith School has been rewriting the success stories of many children. We provide quality education, modern teaching methods, interactive learning, and personality development to prepare students for future competitive exams and successful careers.`,
              ],
            ].map(([title, text]) => (

              <div
                key={title}
                style={{
                  marginBottom: "45px",
                }}
              >

                <h3
                  style={{
                    fontSize: "28px",
                    fontWeight: "800",
                    color: "#2f8e26",
                    margin: "0 0 18px",
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    fontSize: "17px",
                    lineHeight: "1.8",
                    color: "#374151",
                    textAlign: "left",
                    margin: 0,
                  }}
                >
                  {text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          PROGRAMS
      ===================================================== */}

      <section
        id="programs"
        style={{
          padding: "80px 50px",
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
              }}
            >
              Programs
            </h2>

            <div
              style={{
                width: "60px",
                height: "4px",
                backgroundColor: "#2f8e26",
                margin: "0 auto 25px",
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

          <div
            className="program-grid"
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3, minmax(0, 1fr))",
              gap: "30px",
            }}
          >

            {[
              [
                "Play Group",
                "Fun-filled introduction to early learning through music, rhymes, games, and activities.",
              ],
              [
                "Nursery",
                "Hands-on learning with basic concepts like letters, numbers, shapes, stories, and colours.",
              ],
              [
                "LKG",
                "Phonics reading, writing practice, motor skills, and basic arithmetic activities.",
              ],
              [
                "UKG",
                "Foundation building in English, EVS, maths, handwriting, and discipline.",
              ],
            ].map(([title, text]) => (

              <div
                key={title}
                style={{
                  backgroundColor: "#2f8e26",
                  padding: "30px",
                  borderRadius: "16px",
                  border: "1px solid #87d132",
                  minHeight: "240px",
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
                    marginBottom: "18px",
                  }}
                >
                  {title}
                </span>

                <h3
                  style={{
                    fontSize: "24px",
                    fontWeight: "700",
                    margin: "0 0 15px",
                    color: "#ffffff",
                  }}
                >
                  {title}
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
                  {text}
                </p>

              </div>

            ))}

            {/* 1ST TO 10TH */}

            <div
              style={{
                backgroundColor: "#2f8e26",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #87d132",
                minHeight: "300px",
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
                  marginBottom: "18px",
                }}
              >
                Academic Curriculum
              </span>

              <h3
                style={{
                  fontSize: "24px",
                  color: "#ffffff",
                }}
              >
                Classes (1st to 10th)
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.7",
                }}
              >
                Strong academic curriculum focusing on
                concept-based and activity-based learning:
              </p>

              <ul
                style={{
                  listStyleType: "none",
                  padding: 0,
                  color: "#f3f4f6",
                  lineHeight: "2",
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
              style={{
                backgroundColor: "#2f8e26",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #87d132",
                minHeight: "300px",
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
                  marginBottom: "18px",
                }}
              >
                Special Program
              </span>

              <h3
                style={{
                  fontSize: "24px",
                  color: "#ffffff",
                }}
              >
                ✍️ Handwriting Improvement Program
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.7",
                  textAlign: "left",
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
              style={{
                backgroundColor: "#2f8e26",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #87d132",
                minHeight: "300px",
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
                  marginBottom: "18px",
                }}
              >
                Special Program
              </span>

              <h3
                style={{
                  fontSize: "24px",
                  color: "#ffffff",
                }}
              >
                🧮 Abacus & Mental Math Program
              </h3>

              <p
                style={{
                  color: "#f3f4f6",
                  lineHeight: "1.7",
                  textAlign: "left",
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
          padding: "90px 50px",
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
              }}
            >
              Our Facilities
            </h2>

            <div
              style={{
                width: "40px",
                height: "4px",
                backgroundColor: "#87D132",
                margin: "0 auto 24px",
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

            {[
              [
                "🏫",
                "Modern Classrooms",
                "Spacious and well-maintained classrooms designed to provide students with a comfortable and focused learning environment.",
              ],
              [
                "👩‍🏫",
                "Experienced Teachers",
                "Highly skilled and experienced teachers who guide students with care, encouragement, and modern teaching methods.",
              ],
              [
                "📹",
                "CCTV Surveillance",
                "CCTV surveillance helps maintain a safe and secure campus environment for students, teachers, and staff.",
              ],
              [
                "⚽",
                "Spacious Playground",
                "Spacious playground facilities encourage students to participate in sports, physical activities, and outdoor games.",
              ],
              [
                "📚",
                "Learning Resources",
                "Quality educational resources, interactive learning materials, and supportive academic facilities help students learn effectively.",
              ],
              [
                "🌟",
                "Personality Development",
                "We focus on communication, confidence, discipline, creativity, leadership, and overall personality development.",
              ],
            ].map(([icon, title, text]) => (

              <div
                className="facility-card"
                key={title}
                style={{
                  backgroundColor: "#FFFFFF",
                  padding: "30px",
                  borderRadius: "16px",
                  border: "1px solid #E5E7EB",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.06)",
                }}
              >

                <div
                  style={{
                    width: "55px",
                    height: "55px",
                    borderRadius: "12px",
                    backgroundColor: "#EAF6E5",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "27px",
                    marginBottom: "20px",
                  }}
                >
                  {icon}
                </div>

                <h3
                  style={{
                    fontSize: "21px",
                    color: "#1F2937",
                    margin: "0 0 12px",
                  }}
                >
                  {title}
                </h3>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    textAlign: "left",
                    margin: 0,
                  }}
                >
                  {text}
                </p>

              </div>

            ))}

          </div>

          <div
            style={{
              marginTop: "45px",
              backgroundColor: "#EAF6E5",
              padding: "30px 35px",
              borderRadius: "16px",
              borderLeft: "5px solid #2F8E26",
            }}
          >

            <p
              style={{
                color: "#374151",
                lineHeight: "1.8",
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
          padding: "90px 50px",
          backgroundColor: "#F7F9F2",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "38px",
                color: "#2F8E26",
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
              }}
            />

          </div>

          <div className="admission-intro">

            <h3
              style={{
                fontSize: "32px",
                color: "#080707c6",
                margin: "0 0 20px",
              }}
            >
              Begin Your Child’s Bright Future With Us
            </h3>

            <p
              style={{
                fontSize: "19px",
                color: "#374151",
                lineHeight: "1.8",
                margin: "0 0 20px",
              }}
            >
              Nursery to 10th Class - Join Us for Excellence,
              <br />
              Quality & Empowerment.
            </p>

            <p
              style={{
                color: "#374151",
                fontSize: "17px",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              Admission to Holy Faith School follows a structured
              process that ensures a fair and transparent
              selection for students.
            </p>

          </div>

          <h3
            style={{
              textAlign: "center",
              fontSize: "30px",
              color: "#080707c6",
              margin: "0 0 35px",
            }}
          >
            Admission Process
          </h3>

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
                  padding: "25px 18px",
                  borderRadius: "16px",
                  textAlign: "center",
                  border: "2px solid #fb7185",
                }}
              >

                <div
                  style={{
                    width: "55px",
                    height: "55px",
                    flexShrink: 0,
                    margin: "0 auto 18px",
                    borderRadius: "50%",
                    backgroundColor: "#b04664",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    fontWeight: "800",
                  }}
                >
                  {index + 1}
                </div>

                <h4
                  style={{
                    fontSize: "17px",
                    lineHeight: "1.5",
                    margin: 0,
                  }}
                >
                  {step}
                </h4>

              </div>

            ))}

          </div>

          <div
            style={{
              marginTop: "45px",
              padding: "25px",
              backgroundColor: "#EAF6E5",
              borderRadius: "12px",
              textAlign: "left",
              borderLeft: "5px solid #2F8E26",
            }}
          >

            <p
              style={{
                color: "#374151",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              For admission enquiries, fees, eligibility, and
              required documents, please contact Holy Faith School.
            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          GALLERY
          FULL PHOTOS
          NO CROPPING
      ===================================================== */}

      <section
        id="gallery"
        style={{
          padding: "70px 20px",
          backgroundColor: "#F7F9F2",
          color: "#1F2937",
        }}
      >

        <div
          style={{
            width: "100%",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >

          {/* GALLERY HEADING */}

          <div
            style={{
              textAlign: "center",
              marginBottom: "40px",
            }}
          >

            <h2
              style={{
                fontSize: "38px",
                fontWeight: "700",
                color: "#2F8E26",
                margin: "0 0 15px",
              }}
            >
              Gallery
            </h2>

            <div
              style={{
                width: "60px",
                height: "4px",
                backgroundColor: "#87D132",
                margin: "0 auto 20px",
                borderRadius: "10px",
              }}
            />

            <p
              style={{
                maxWidth: "850px",
                margin: "0 auto",
                color: "#64748B",
                fontSize: "17px",
                lineHeight: "1.8",
              }}
            >
              A glimpse of our classrooms, celebrations,
              activities, and memorable moments at
              Holy Faith School, Peddapalli.
            </p>

          </div>

          {/* ALL GALLERY PHOTOS */}

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "20px",
            }}
          >

            {galleryPhotos.map((photo, index) => {

              const smallerPhotos = [
                3,
                4,
                5,
                6,
                10,
                11,
                16,
                17,
                30,
              ];

              const isSmaller =
                smallerPhotos.includes(index);

              return (
                <div
                  key={index}
                  style={{
                    width: isSmaller ? "600px" : "750px",
                    maxWidth: "100%",
                    margin: "0 auto",
                    padding: 0,
                    backgroundColor: "transparent",
                    borderRadius: "12px",
                    overflow: "hidden",
                    lineHeight: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >

                  <img
                    src={photo}
                    alt={`Holy Faith School Gallery ${index + 1}`}
                    loading="lazy"
                    style={{
                      display: "block",
                      width: isSmaller ? "600px" : "750px",
                      maxWidth: "100%",
                      height: "auto",
                      objectFit: "contain",
                      objectPosition: "center",
                      borderRadius: "12px",
                      margin: 0,
                      padding: 0,
                      backgroundColor: "transparent",
                    }}
                  />

                </div>
              );
            })}

          </div>

        </div>

        {/* MOBILE GALLERY */}

        <style>{`

          @media (max-width: 768px) {

            #gallery {
              padding: 35px 18px !important;
            }

            #gallery h2 {
              font-size: 30px !important;
            }

            #gallery img {
              width: 100% !important;
              max-width: 100% !important;
              height: auto !important;
              object-fit: contain !important;
              object-position: center !important;
              border-radius: 10px !important;
            }

            #gallery > div > div:last-child {
              width: 100% !important;
            }

          }

        `}</style>

      </section>

      {/* =====================================================
          CONTACT
      ===================================================== */}

      <section
        id="contact"
        style={{
          padding: "100px 50px",
          backgroundColor: "#F7F9F2",
          color: "#1F2937",
        }}
      >

        <div className="section-container">

          <div className="section-heading">

            <h2
              style={{
                fontSize: "36px",
                color: "#2F8E26",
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
                padding: "40px",
                borderRadius: "20px",
                marginBottom: "35px",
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
                padding: "40px",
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
                  padding: "14px",
                  margin: "8px 0 20px",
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
                  padding: "14px",
                  margin: "8px 0 20px",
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
                  padding: "14px",
                  margin: "8px 0 20px",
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
                rows={5}
                style={{
                  width: "100%",
                  padding: "14px",
                  margin: "8px 0 25px",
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
                  padding: "15px",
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
          FOOTER
      ===================================================== */}

      <footer
        style={{
          backgroundColor: "#080b12",
          color: "white",
          padding: "60px 50px 20px",
        }}
      >

        <div className="footer-container">

          {/* BRAND */}

          <div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >

              <img
                src={schoolLogo}
                alt="Holy Faith School Logo"
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "contain",
                  backgroundColor: "white",
                  borderRadius: "6px",
                }}
              />

              <h3
                style={{
                  color: "white",
                  fontSize: "22px",
                  margin: 0,
                }}
              >
                Holy Faith High School
              </h3>

            </div>

            <h4
              style={{
                color: "#25D366",
                fontSize: "12px",
                textTransform: "uppercase",
                marginTop: "25px",
              }}
            >
              About Us
            </h4>

            <p
              style={{
                fontSize: "14px",
                lineHeight: "1.6",
                color: "#9ca3af",
              }}
            >
              Holy Faith High School is committed to nurturing
              students with quality education, values, innovation,
              and holistic development.
            </p>

          </div>

          {/* QUICK LINKS */}

          <div>

            <h4
              style={{
                color: "white",
                fontSize: "16px",
                textTransform: "uppercase",
              }}
            >
              Quick Links
            </h4>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >

              {footerLinks.map(([link, targetId]) => (

                <a
                  key={link}
                  href={`#${targetId}`}
                  style={{
                    color: "#9ca3af",
                    textDecoration: "none",
                    fontSize: "14px",
                  }}
                >
                  {link}
                </a>

              ))}

            </div>

          </div>

          {/* GOOGLE MAP */}

          <div>

            <h4
              style={{
                color: "white",
                fontSize: "16px",
                textTransform: "uppercase",
              }}
            >
              Google Map
            </h4>

            <div
              style={{
                width: "100%",
                height: "180px",
                borderRadius: "8px",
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
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div
          style={{
            marginTop: "50px",
            paddingTop: "20px",
            borderTop: "1px solid #1f2937",
            textAlign: "center",
            color: "#6b7280",
            fontSize: "13px",
          }}
        >
          © {new Date().getFullYear()} Holy Faith High School.
          All Rights Reserved. Developed by{" "}

          <span
            style={{
              color: "#3b82f6",
              fontWeight: "700",
            }}
          >
            AstroIdea Softway LLP
          </span>

        </div>

      </footer>

    </div>
  );
}

export default App;