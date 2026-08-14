import { useState } from "react";

// =====================================================
// IMPORT IMAGES
// =====================================================
import schoolLogo from "./WhatsApp Image 2026-08-12 at 10.29.20 AM.jpeg";
import classroomImage from "./Image - 1786347378535 (1).jpeg";
import bathukammaImage from "./h23.avif";
import krishnashtamiImage from "./ChatGPT Image Aug 14, 2026, 12_01_36 PM.png";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");

  // =====================================================
  // MOBILE MENU
  // =====================================================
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

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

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
        scrollBehavior: "smooth",
        color: "#f3f4f6",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#6084ba",
        margin: 0,
        padding: 0,
        overflowX: "hidden",
      }}
    >
      {/* =====================================================
          NAVBAR
      ===================================================== */}
      <nav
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
            src={schoolLogo}
            alt="Holy Faith School Logo"
            style={{
              width: "60px",
              height: "60px",
              objectFit: "contain",
              borderRadius: "8px",
              backgroundColor: "white",
              padding: "3px",
              boxSizing: "border-box",
            }}
          />

          <h2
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

        {/* DESKTOP NAVIGATION */}
        <div
          className="desktop-nav"
          style={{
            display: "flex",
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

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Open navigation menu"
          style={{
            display: "none",
            backgroundColor: "transparent",
            border: "none",
            color: "white",
            fontSize: "30px",
            cursor: "pointer",
            padding: "5px 10px",
          }}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <>
            <div
              onClick={closeMobileMenu}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.45)",
                zIndex: -1,
              }}
            />

            <div
              className="mobile-menu-popup"
              style={{
                position: "absolute",
                top: "78px",
                left: "12px",
                right: "12px",
                backgroundColor: "#080b12",
                borderRadius: "14px",
                padding: "10px",
                boxShadow: "0 15px 35px rgba(0,0,0,0.45)",
                border: "1px solid #263244",
              }}
            >
              {navItems.map(([item, target], index) => (
                <a
                  key={item}
                  href={`#${target}`}
                  onClick={closeMobileMenu}
                  style={{
                    display: "block",
                    color: "white",
                    textDecoration: "none",
                    fontWeight: "600",
                    fontSize: "16px",
                    padding: "15px 16px",
                    borderBottom:
                      index === navItems.length - 1
                        ? "none"
                        : "1px solid #1f2937",
                    borderRadius: "8px",
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          </>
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
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "60px",
            flexWrap: "wrap",
          }}
        >
          {/* LEFT CONTENT */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              maxWidth: "560px",
            }}
          >
            <h1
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
              style={{
                margin: "0 0 35px",
                color: "#64748B",
                fontSize: "17px",
                lineHeight: "1.8",
                maxWidth: "540px",
              }}
            >
              Holy Faith School in Moghalpura, Peddapalli is a
              prestigious educational institution committed to
              excellence in education. We provide students with
              quality learning, values, confidence, creativity,
              and holistic development.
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
                fontSize: "16px",
                boxShadow:
                  "0 5px 15px rgba(47,142,38,0.25)",
              }}
            >
              Enquire Now
            </a>
          </div>

          {/* =================================================
              RIGHT IMAGE + 3 MOBILE POPUPS
          ================================================= */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              className="home-image-wrapper"
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "520px",
              }}
            >
              {/* MAIN IMAGE */}
              <div
                style={{
                  width: "100%",
                  height: "360px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #E5E7EB",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={classroomImage}
                  alt="Holy Faith School Classroom"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </div>

              {/* =================================================
                  THREE POPUPS
              ================================================= */}
              <div className="home-mobile-popups">

                {/* POPUP 1 */}
                <div className="home-popup">
                  <span className="popup-icon">
                    🏫
                  </span>

                  <div>
                    <strong>
                      Modern Classrooms
                    </strong>

                    <small>
                      Smart learning environment
                    </small>
                  </div>
                </div>

                {/* POPUP 2 */}
                <div className="home-popup">
                  <span className="popup-icon">
                    👩‍🏫
                  </span>

                  <div>
                    <strong>
                      Expert Teachers
                    </strong>

                    <small>
                      Experienced teachers
                    </small>
                  </div>
                </div>

                {/* POPUP 3 */}
                <div className="home-popup">
                  <span className="popup-icon">
                    ⭐
                  </span>

                  <div>
                    <strong>
                      Quality Education
                    </strong>

                    <small>
                      Learning with values
                    </small>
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
        <h2
          style={{
            fontSize: "36px",
            fontWeight: "700",
            textAlign: "center",
            margin: "0 0 50px",
          }}
        >
          About Us
        </h2>

        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <div style={{ marginBottom: "45px" }}>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                margin: "0 0 18px",
              }}
            >
              Premier Learning!
            </h3>

            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.8",
                color: "#374151",
                textAlign: "justify",
                margin: 0,
              }}
            >
              Holy Faith School provides quality education from
              Nursery to Class 10, combining modern teaching
              methods with value-based learning. We focus on
              holistic development, helping students build
              knowledge, confidence, leadership, and strong
              character to become responsible citizens of
              tomorrow. The primary goal is to groom today's
              young minds into leaders of tomorrow and thereby
              create a better society. The teaching methodology
              is rooted in understanding and not just academic
              scores alone.
            </p>
          </div>

          <div style={{ marginBottom: "45px" }}>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                margin: "0 0 18px",
              }}
            >
              Superior Infrastructure!
            </h3>

            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.8",
                color: "#374151",
                textAlign: "justify",
                margin: 0,
              }}
            >
              Over the years, our school has grown in both
              excellence and reputation by providing a safe,
              supportive, and modern learning environment. We
              have highly skilled and experienced teachers, CCTV
              surveillance for student safety, spacious
              playgrounds for sports and activities, and
              well-developed infrastructure with all essential
              amenities to support quality education and overall
              student development.
            </p>
          </div>

          <div>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                margin: "0 0 18px",
              }}
            >
              Transforming Talent into Successful Careers
            </h3>

            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.8",
                color: "#374151",
                textAlign: "justify",
                margin: 0,
              }}
            >
              Since Some Years, Holy Faith School has been
              rewriting the success stories of many children. We
              provide quality education, modern teaching methods,
              interactive learning, and personality development
              to prepare students for future competitive exams
              and successful careers.
            </p>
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
        <h2
          style={{
            fontSize: "36px",
            fontWeight: "700",
            textAlign: "center",
            margin: "0 0 15px",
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
            borderRadius: "2px",
          }}
        />

        <p
          style={{
            maxWidth: "850px",
            margin: "0 auto 50px",
            color: "#374151",
            fontSize: "17px",
            lineHeight: "1.8",
            textAlign: "center",
          }}
        >
          Our programs are designed to provide children with a
          strong foundation for learning, creativity, confidence,
          discipline, and overall development.
        </p>

        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(280px, 1fr))",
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
                boxShadow:
                  "0 10px 25px rgba(0,0,0,0.20)",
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
                  textAlign: "justify",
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
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.20)",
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
                fontWeight: "700",
                margin: "0 0 15px",
                color: "#ffffff",
              }}
            >
              Classes (1st to 10th)
            </h3>

            <p
              style={{
                color: "#f3f4f6",
                fontSize: "15px",
                lineHeight: "1.7",
                margin: "0 0 15px",
              }}
            >
              Strong academic curriculum focusing on
              concept-based and activity-based learning:
            </p>

            <ul
              style={{
                listStyleType: "none",
                padding: 0,
                margin: 0,
                color: "#f3f4f6",
                lineHeight: "2",
                fontSize: "15px",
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
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.20)",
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
                fontWeight: "700",
                margin: "0 0 15px",
                color: "#ffffff",
              }}
            >
              ✍️ Handwriting Improvement Program
            </h3>

            <p
              style={{
                color: "#f3f4f6",
                fontSize: "15px",
                lineHeight: "1.7",
                textAlign: "justify",
                margin: 0,
              }}
            >
              Our dedicated handwriting program helps children
              improve neatness and clarity, develop correct pencil
              grip, increase writing speed, strengthen fine motor
              skills, and build confidence in writing.
            </p>
          </div>

          {/* ABACUS */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow:
                "0 10px 25px rgba(0,0,0,0.20)",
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
                fontWeight: "700",
                margin: "0 0 15px",
                color: "#ffffff",
              }}
            >
              🧮 Abacus & Mental Math Program
            </h3>

            <p
              style={{
                color: "#f3f4f6",
                fontSize: "15px",
                lineHeight: "1.7",
                textAlign: "justify",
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
      </section>

      {/* =====================================================
          FACILITIES
      ===================================================== */}
      <section
        id="facilities"
        style={{
          padding: "100px 50px",
          backgroundColor: "#ffffff",
          color: "#1F2937",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "50px",
            }}
          >
            <h2
              style={{
                fontSize: "36px",
                fontWeight: "700",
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
                borderRadius: "2px",
              }}
            />

            <p
              style={{
                color: "#64748B",
                fontSize: "17px",
                lineHeight: "1.8",
                maxWidth: "800px",
                margin: "0 auto",
              }}
            >
              We provide a safe, supportive, and modern
              learning environment with quality facilities that
              encourage academic excellence, creativity, sports,
              and overall personality development.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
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
                    fontWeight: "700",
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
              marginTop: "50px",
              backgroundColor: "#EAF6E5",
              padding: "30px 35px",
              borderRadius: "16px",
              borderLeft: "5px solid #2F8E26",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#374151",
                fontSize: "16px",
                lineHeight: "1.8",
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
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "55px",
            }}
          >
            <h2
              style={{
                fontSize: "38px",
                fontWeight: "800",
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
                borderRadius: "10px",
              }}
            />
          </div>

          <div
            style={{
              maxWidth: "900px",
              margin: "0 auto 60px",
              textAlign: "center",
            }}
          >
            <h3
              style={{
                fontSize: "32px",
                fontWeight: "800",
                color: "#080707c6",
              }}
            >
              Begin Your Child’s Bright Future With Us
            </h3>

            <p
              style={{
                fontSize: "19px",
                fontWeight: "600",
                color: "#0a0f09be",
                lineHeight: "1.8",
              }}
            >
              Nursery to 10th Class - Join Us for Excellence,
              <br />
              Quality & Empowerment.
            </p>

            <p
              style={{
                color: "#0a0f09be",
                fontSize: "17px",
                lineHeight: "1.8",
              }}
            >
              Admission to Holy Faith School follows a structured
              process that ensures a fair and transparent
              selection for students.
              <br />
              <br />
              Parents are requested to follow the admission steps
              given below and contact the school admissions
              office for further details.
            </p>
          </div>

          <h3
            style={{
              textAlign: "center",
              fontSize: "30px",
              color: "#080707c6",
              marginBottom: "45px",
            }}
          >
            Admission Process
          </h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "25px",
            }}
          >
            {[
              "Visit the school campus",
              "Collect & fill admission form",
              "Interaction with teachers",
              "Submit required documents",
              "Confirm admission",
            ].map((step, index) => (
              <div
                key={step}
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  minHeight: "150px",
                }}
              >
                <div
                  style={{
                    width: "55px",
                    height: "55px",
                    margin: "0 auto 20px",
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
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  {step}
                </h4>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "50px",
              padding: "25px",
              backgroundColor: "#EAF6E5",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#374151",
                fontSize: "16px",
                lineHeight: "1.8",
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
      ===================================================== */}
      <section
        id="gallery"
        style={{
          padding: "90px 50px",
          backgroundColor: "#ffffff",
          color: "#1F2937",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "55px",
            }}
          >
            <h2
              style={{
                fontSize: "38px",
                fontWeight: "800",
                color: "#2F8E26",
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
                maxWidth: "750px",
                margin: "0 auto",
                color: "#64748B",
                fontSize: "17px",
                lineHeight: "1.8",
              }}
            >
              A glimpse of our classrooms, celebrations, and
              learning environment at Holy Faith High School,
              Peddapalli.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "25px",
            }}
          >
            {[
              [
                classroomImage,
                "Modern Classrooms",
                "Our classrooms provide a comfortable and supportive environment where students can learn, explore, and develop their skills with confidence.",
              ],
              [
                bathukammaImage,
                "Bathukamma Celebrations",
                "Students celebrate the traditional Bathukamma festival with colorful flower arrangements, creative artwork, cultural activities, and joyful participation.",
              ],
              [
                krishnashtamiImage,
                "Krishnashtami Celebrations",
                "Students participate in vibrant Krishnashtami celebrations through traditional attire, dance performances, cultural activities, and creative presentations.",
              ],
            ].map(([image, title, text]) => (
              <div
                key={title}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  overflow: "hidden",
                  border: "1px solid #E5E7EB",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "280px",
                  }}
                >
                  <img
                    src={image}
                    alt={title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div style={{ padding: "25px" }}>
                  <h3
                    style={{
                      fontSize: "21px",
                      color: "#1F2937",
                      marginBottom: "12px",
                    }}
                  >
                    {title}
                  </h3>

                  <p
                    style={{
                      color: "#64748B",
                      fontSize: "15px",
                      lineHeight: "1.7",
                      margin: 0,
                    }}
                  >
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "50px",
              backgroundColor: "#EAF6E5",
              padding: "30px 35px",
              borderRadius: "16px",
              borderLeft: "5px solid #2F8E26",
            }}
          >
            <p
              style={{
                margin: 0,
                color: "#374151",
                fontSize: "16px",
                lineHeight: "1.8",
              }}
            >
              Our gallery reflects the vibrant life of Holy Faith
              School, including classroom learning, cultural
              celebrations, creative activities, and memorable
              moments shared by our students and teachers.
            </p>
          </div>
        </div>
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
        <h2
          style={{
            fontSize: "36px",
            fontWeight: "700",
            textAlign: "center",
            color: "#2F8E26",
          }}
        >
          Contact Us
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#64748B",
            fontSize: "17px",
            marginBottom: "50px",
          }}
        >
          Get in touch with Holy Faith School, Peddapalli
        </p>

        <div
          style={{
            maxWidth: "750px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "35px",
          }}
        >
          {/* SCHOOL CONTACT */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "40px",
              borderRadius: "20px",
              boxShadow:
                "0 15px 35px rgba(0,0,0,0.15)",
            }}
          >
            <h3
              style={{
                color: "#25D366",
                fontSize: "25px",
                marginBottom: "30px",
              }}
            >
              School Contact Details
            </h3>

            <div style={{ marginBottom: "25px" }}>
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
            </div>

            <div style={{ marginBottom: "25px" }}>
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
            </div>

            <div style={{ marginBottom: "25px" }}>
              <h4 style={{ color: "white" }}>
                📧 Email
              </h4>

              <p style={{ color: "#9ca3af" }}>
                holyfaithschoolpdpl@gmail.com
              </p>
            </div>

            <div style={{ marginBottom: "25px" }}>
              <h4 style={{ color: "white" }}>
                🕘 School Timings
              </h4>

              <p style={{ color: "#9ca3af" }}>
                8:00 AM – 5:00 PM
              </p>
            </div>

            <div>
              <h4 style={{ color: "white" }}>
                🎓 Classes
              </h4>

              <p style={{ color: "#9ca3af" }}>
                Nursery to 10th Class
              </p>
            </div>
          </div>

          {/* SEND MESSAGE */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "40px",
              borderRadius: "20px",
              boxShadow:
                "0 15px 35px rgba(0,0,0,0.15)",
            }}
          >
            <h3
              style={{
                color: "#25D366",
                fontSize: "25px",
                marginBottom: "30px",
              }}
            >
              Send us a message
            </h3>

            {/* NAME */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  marginBottom: "8px",
                }}
              >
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
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                  boxSizing: "border-box",
                  fontSize: "15px",
                }}
              />
            </div>

            {/* EMAIL */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  marginBottom: "8px",
                }}
              >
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
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                  boxSizing: "border-box",
                  fontSize: "15px",
                }}
              />
            </div>

            {/* PHONE */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  marginBottom: "8px",
                }}
              >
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
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                  boxSizing: "border-box",
                  fontSize: "15px",
                }}
              />
            </div>

            {/* MESSAGE */}
            <div style={{ marginBottom: "25px" }}>
              <label
                style={{
                  display: "block",
                  color: "#94a3b8",
                  marginBottom: "8px",
                }}
              >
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
                  borderRadius: "8px",
                  border: "1px solid #475569",
                  backgroundColor: "#0f172a",
                  color: "white",
                  boxSizing: "border-box",
                  fontSize: "15px",
                  resize: "vertical",
                }}
              />
            </div>

            {/* WHATSAPP */}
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
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "50px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {/* BRAND */}
          <div style={{ flex: "1 1 250px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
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
                  padding: "2px",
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
                letterSpacing: "1px",
                textTransform: "uppercase",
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
          <div style={{ flex: "1 1 180px" }}>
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
          <div style={{ flex: "1 1 300px" }}>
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