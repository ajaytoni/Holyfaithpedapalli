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

  // =====================================================
  // WHATSAPP
  // =====================================================
  const sendWhatsApp = () => {
    const phoneNumber = "916304480283";

    const text = `Hello Holy Faith Pedapalli,

Name: ${name}
Email: ${email}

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

  return (
    <div
      style={{
        scrollBehavior: "smooth",
        color: "#f3f4f6",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#6084ba",
        margin: 0,
        padding: 0,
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
          padding: "12px 50px",
          backgroundColor: "rgba(13, 15, 16, 0.99)",
          backdropFilter: "blur(10px)",
          color: "white",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          borderBottom: "1px solid rgba(109, 101, 101, 0.1)",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        {/* LOGO + SCHOOL NAME */}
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
            Holy faith School
          </h2>
        </div>

        {/* NAVIGATION LINKS */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            flexWrap: "wrap",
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
          {/* LEFT SIDE */}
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
              <span
                style={{
                  display: "block",
                }}
              >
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
                textAlign: "left",
              }}
            >
              <span style={{ display: "block" }}>
                Holy Faith School in Moghalpura, Peddapalli is a
              </span>

              <span style={{ display: "block" }}>
                prestigious educational institution committed to
              </span>

              <span style={{ display: "block" }}>
                excellence in education. We provide students with
              </span>

              <span style={{ display: "block" }}>
                quality learning, values, confidence, creativity,
              </span>

              <span style={{ display: "block" }}>
                and holistic development.
              </span>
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
                boxShadow: "0 5px 15px rgba(47,142,38,0.25)",
              }}
            >
              Enquire Now
            </a>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div
            style={{
              flex: "1",
              minWidth: "300px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "520px",
                height: "360px",
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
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
                  objectPosition: "center",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ABOUT US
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
            color: "#111827",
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
          {/* PREMIER LEARNING */}
          <div style={{ marginBottom: "45px" }}>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                textAlign: "left",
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
                margin: "0",
              }}
            >
              Holy Faith School provides quality education from Nursery to
              Class 10, combining modern teaching methods with value-based
              learning. We focus on holistic development, helping students
              build knowledge, confidence, leadership, and strong character
              to become responsible citizens of tomorrow. The primary goal is
              to groom today's young minds into leaders of tomorrow and
              thereby create a better society. The teaching methodology is
              rooted in understanding and not just academic scores alone.
            </p>
          </div>

          {/* SUPERIOR INFRASTRUCTURE */}
          <div style={{ marginBottom: "45px" }}>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                textAlign: "left",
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
                margin: "0",
              }}
            >
              Over the years, our school has grown in both excellence and
              reputation by providing a safe, supportive, and modern learning
              environment. We have highly skilled and experienced teachers,
              CCTV surveillance for student safety, spacious playgrounds for
              sports and activities, and well-developed infrastructure with
              all essential amenities to support quality education and overall
              student development.
            </p>
          </div>

          {/* TRANSFORMING TALENT */}
          <div>
            <h3
              style={{
                fontSize: "28px",
                fontWeight: "800",
                color: "#2f8e26",
                textAlign: "left",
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
                margin: "0",
              }}
            >
              Since Some Years, Holy Faith School has been rewriting the
              success stories of many children. We provide quality education,
              modern teaching methods, interactive learning, and personality
              development to prepare students for future competitive exams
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
          color: "white",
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
            color: "#0b03039c",
            fontSize: "17px",
            lineHeight: "1.8",
            textAlign: "center",
          }}
        >
          Our programs are designed to provide children with a strong
          foundation for learning, creativity, confidence, discipline, and
          overall development.
        </p>

        <div
          style={{
            maxWidth: "1150px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
            alignItems: "stretch",
          }}
        >
          {/* PLAY GROUP */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "240px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: "#87d132",
                color: "#111827",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "700",
                marginBottom: "18px",
              }}
            >
              Play Group
            </span>

            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                margin: "0 0 15px",
                color: "#ffffff",
              }}
            >
              Play Group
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
              Fun-filled introduction to early learning through music,
              rhymes, games, and activities.
            </p>
          </div>

          {/* NURSERY */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "240px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: "#87d132",
                color: "#111827",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "700",
                marginBottom: "18px",
              }}
            >
              Nursery
            </span>

            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                margin: "0 0 15px",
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
                textAlign: "justify",
                margin: 0,
              }}
            >
              Hands-on learning with basic concepts like letters, numbers,
              shapes, stories, and colours.
            </p>
          </div>

          {/* LKG */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "240px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: "#87d132",
                color: "#111827",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "700",
                marginBottom: "18px",
              }}
            >
              LKG
            </span>

            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                margin: "0 0 15px",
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
                textAlign: "justify",
                margin: 0,
              }}
            >
              Phonics reading, writing practice, motor skills, and basic
              arithmetic activities.
            </p>
          </div>

          {/* UKG */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "240px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
                backgroundColor: "#87d132",
                color: "#111827",
                padding: "6px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "700",
                marginBottom: "18px",
              }}
            >
              UKG
            </span>

            <h3
              style={{
                fontSize: "24px",
                fontWeight: "700",
                margin: "0 0 15px",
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
                textAlign: "justify",
                margin: 0,
              }}
            >
              Foundation building in English, EVS, maths, handwriting, and
              discipline.
            </p>
          </div>

          {/* 1ST TO 10TH */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "300px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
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
                textAlign: "justify",
                margin: "0 0 15px",
              }}
            >
              Strong academic curriculum focusing on concept-based and
              activity-based learning:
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
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "300px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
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
              Our dedicated handwriting program helps children improve
              neatness and clarity, develop correct pencil grip, increase
              writing speed, strengthen fine motor skills, and build
              confidence in writing.
            </p>
          </div>

          {/* ABACUS */}
          <div
            style={{
              backgroundColor: "#2f8e26",
              padding: "30px",
              borderRadius: "16px",
              border: "1px solid #87d132",
              boxShadow: "0 10px 25px rgba(0,0,0,0.20)",
              display: "flex",
              flexDirection: "column",
              minHeight: "300px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                display: "inline-block",
                alignSelf: "flex-start",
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
              Key benefits of our abacus training include fast calculation
              skills, improved concentration, sharp memory and focus, logical
              and analytical thinking, and a strong mathematics foundation.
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
            width: "100%",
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
                margin: "0 0 16px",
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
                textAlign: "center",
              }}
            >
              We provide a safe, supportive, and modern learning environment
              with quality facilities that encourage academic excellence,
              creativity, sports, and overall personality development.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
              width: "100%",
            }}
          >
            {/* CLASSROOMS */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                🏫
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                Modern Classrooms
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                Spacious and well-maintained classrooms designed to provide
                students with a comfortable and focused learning environment.
              </p>
            </div>

            {/* EXPERIENCED TEACHERS */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                👩‍🏫
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                Experienced Teachers
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                Highly skilled and experienced teachers who guide students
                with care, encouragement, and modern teaching methods.
              </p>
            </div>

            {/* CCTV */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                📹
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                CCTV Surveillance
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                CCTV surveillance helps maintain a safe and secure campus
                environment for students, teachers, and staff.
              </p>
            </div>

            {/* PLAYGROUND */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                ⚽
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                Spacious Playground
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                Spacious playground facilities encourage students to
                participate in sports, physical activities, and outdoor games.
              </p>
            </div>

            {/* LEARNING RESOURCES */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                📚
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                Learning Resources
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                Quality educational resources, interactive learning
                materials, and supportive academic facilities help students
                learn effectively.
              </p>
            </div>

            {/* PERSONALITY DEVELOPMENT */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                padding: "30px",
                borderRadius: "16px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                textAlign: "left",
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
                🌟
              </div>

              <h3
                style={{
                  fontSize: "21px",
                  fontWeight: "700",
                  color: "#1F2937",
                  margin: "0 0 12px",
                }}
              >
                Personality Development
              </h3>

              <p
                style={{
                  color: "#64748B",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  margin: 0,
                }}
              >
                We focus on communication, confidence, discipline, creativity,
                leadership, and overall personality development.
              </p>
            </div>
          </div>

          {/* BOTTOM DESCRIPTION */}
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
                textAlign: "left",
              }}
            >
              Holy Faith School has grown in excellence and reputation by
              providing a safe, supportive, and modern learning environment.
              Our focus is on quality education, modern teaching methods,
              interactive learning, and personality development to help
              students build a strong foundation for their future.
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
          color: "white",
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
                margin: "0 0 12px",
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
                margin: "0 0 18px",
                color: "#080707c6",
                lineHeight: "1.3",
              }}
            >
              Begin Your Child’s Bright Future With Us
            </h3>

            <p
              style={{
                fontSize: "19px",
                fontWeight: "600",
                color: "#0a0f09be",
                margin: "0 0 25px",
                lineHeight: "1.8",
              }}
            >
              Nursery to 10th Class - Join Us for Excellence,
              <br />
              Quality &amp; Empowerment.
            </p>

            <p
              style={{
                color: "#0a0f09be",
                fontSize: "17px",
                lineHeight: "1.8",
                margin: 0,
              }}
            >
              Admission to Holy Faith School follows a structured
              <br />
              process that ensures a fair and transparent selection
              <br />
              for students.
              <br />
              <br />
              Parents are requested to follow the admission steps
              <br />
              given below and contact the school admissions office
              <br />
              for further details.
            </p>
          </div>

          <div
            style={{
              maxWidth: "1100px",
              margin: "0 auto",
            }}
          >
            <h3
              style={{
                textAlign: "center",
                fontSize: "30px",
                fontWeight: "800",
                margin: "0 0 45px",
                color: "#080707c6",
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
                alignItems: "stretch",
              }}
            >
              {/* STEP 1 */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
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
                  1
                </div>

                <h4
                  style={{
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  Visit the school campus
                </h4>
              </div>

              {/* STEP 2 */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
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
                  2
                </div>

                <h4
                  style={{
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  Collect &amp; fill admission form
                </h4>
              </div>

              {/* STEP 3 */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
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
                  3
                </div>

                <h4
                  style={{
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  Interaction with teachers
                </h4>
              </div>

              {/* STEP 4 */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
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
                  4
                </div>

                <h4
                  style={{
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  Submit required documents
                </h4>
              </div>

              {/* STEP 5 */}
              <div
                style={{
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  padding: "30px 20px",
                  borderRadius: "16px",
                  textAlign: "center",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
                  border: "2px solid #fb7185",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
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
                  5
                </div>

                <h4
                  style={{
                    fontSize: "19px",
                    margin: 0,
                    fontWeight: "700",
                    lineHeight: "1.5",
                  }}
                >
                  Confirm admission
                </h4>
              </div>
            </div>

            <div
              style={{
                marginTop: "50px",
                padding: "25px",
                backgroundColor: "rgba(255,255,255,0.12)",
                borderRadius: "12px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: "#0a0f09be",
                  fontSize: "16px",
                  lineHeight: "1.8",
                }}
              >
                For admission enquiries, fees, eligibility, and
                <br />
                required documents, please contact Holy Faith School.
              </p>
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
                marginBottom: "12px",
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
              A glimpse of our classrooms, celebrations, and learning
              environment at Holy Faith High School, Peddapalli. Moments from
              our vibrant learning community.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "25px",
              alignItems: "stretch",
            }}
          >
            {/* =================================================
                GALLERY IMAGE 1
            ================================================= */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "280px",
                  overflow: "hidden",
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
                    objectPosition: "center",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "25px",
                  textAlign: "left",
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    fontSize: "21px",
                    fontWeight: "700",
                    color: "#1F2937",
                    marginBottom: "12px",
                  }}
                >
                  Modern Classrooms
                </h3>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    margin: 0,
                  }}
                >
                  Our classrooms provide a comfortable and supportive
                  environment where students can learn, explore, and develop
                  their skills with confidence.
                </p>
              </div>
            </div>

            {/* =================================================
                GALLERY IMAGE 2
            ================================================= */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "280px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={bathukammaImage}
                  alt="Bathukamma Celebrations at Holy Faith School"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "25px",
                  textAlign: "left",
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    fontSize: "21px",
                    fontWeight: "700",
                    color: "#1F2937",
                    marginBottom: "12px",
                  }}
                >
                  Bathukamma Celebrations
                </h3>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    margin: 0,
                  }}
                >
                  Students celebrate the traditional Bathukamma festival with
                  colorful flower arrangements, creative artwork, cultural
                  activities, and joyful participation.
                </p>
              </div>
            </div>

            {/* =================================================
                GALLERY IMAGE 3
            ================================================= */}
            <div
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "280px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={krishnashtamiImage}
                  alt="Krishnashtami Celebrations at Holy Faith School"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
              </div>

              <div
                style={{
                  padding: "25px",
                  textAlign: "left",
                  flex: 1,
                }}
              >
                <h3
                  style={{
                    fontSize: "21px",
                    fontWeight: "700",
                    color: "#1F2937",
                    marginBottom: "12px",
                  }}
                >
                  Krishnashtami Celebrations
                </h3>

                <p
                  style={{
                    color: "#64748B",
                    fontSize: "15px",
                    lineHeight: "1.7",
                    margin: 0,
                  }}
                >
                  Students participate in vibrant Krishnashtami celebrations
                  through traditional attire, dance performances, cultural
                  activities, and creative presentations.
                </p>
              </div>
            </div>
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
                textAlign: "left",
              }}
            >
              Our gallery reflects the vibrant life of Holy Faith School,
              including classroom learning, cultural celebrations, creative
              activities, and memorable moments shared by our students and
              teachers.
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
            marginBottom: "15px",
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
          {/* SCHOOL CONTACT DETAILS */}
          <div
            style={{
              backgroundColor: "#1e293b",
              padding: "40px",
              borderRadius: "20px",
              boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
            }}
          >
            <h3
              style={{
                color: "#25D366",
                fontSize: "25px",
                fontWeight: "700",
                marginBottom: "30px",
              }}
            >
              School Contact Details
            </h3>

            {/* ADDRESS */}
            <div style={{ marginBottom: "25px" }}>
              <h4
                style={{
                  color: "white",
                  fontSize: "17px",
                  marginBottom: "8px",
                }}
              >
                📍 Address
              </h4>

              <a
                href="https://www.google.com/search?q=HOLY+FAITH+SCHOOL%2C+Moghalpura%2C+Peddapalli%2C+Telangana"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#9ca3af",
                  fontSize: "15px",
                  lineHeight: "1.7",
                  textDecoration: "none",
                }}
              >
                J97H+63G, Moghalpura,
                <br />
                Peddapalli, Telangana 505172
              </a>
            </div>

            {/* PHONE */}
            <div style={{ marginBottom: "25px" }}>
              <h4
                style={{
                  color: "white",
                  fontSize: "17px",
                  marginBottom: "8px",
                }}
              >
                📞 Phone
              </h4>

              <a
                href="tel:+916304480283"
                style={{
                  color: "#25D366",
                  fontSize: "16px",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                +91 63044 80283
              </a>
            </div>

            {/* EMAIL */}
            <div style={{ marginBottom: "25px" }}>
              <h4
                style={{
                  color: "white",
                  fontSize: "17px",
                  marginBottom: "8px",
                }}
              >
                📧 Email
              </h4>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "15px",
                  margin: 0,
                }}
              >
                holyfaithschoolpdpl@gmail.com
              </p>
            </div>

            {/* SCHOOL TIMINGS */}
            <div style={{ marginBottom: "25px" }}>
              <h4
                style={{
                  color: "white",
                  fontSize: "17px",
                  marginBottom: "8px",
                }}
              >
                🕘 School Timings
              </h4>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "15px",
                  margin: 0,
                }}
              >
                8:00 AM – 5:00 PM
              </p>
            </div>

            {/* CLASSES */}
            <div>
              <h4
                style={{
                  color: "white",
                  fontSize: "17px",
                  marginBottom: "8px",
                }}
              >
                🎓 Classes
              </h4>

              <p
                style={{
                  color: "#9ca3af",
                  fontSize: "15px",
                  margin: 0,
                }}
              >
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
              boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
            }}
          >
            <h3
              style={{
                color: "#25D366",
                fontSize: "25px",
                fontWeight: "700",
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
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                  outline: "none",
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
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  outline: "none",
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
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Phone
              </label>

              <input
                type="tel"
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
                  outline: "none",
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
                  fontSize: "14px",
                  fontWeight: "600",
                }}
              >
                Message
              </label>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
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
                  outline: "none",
                }}
              ></textarea>
            </div>

            {/* WHATSAPP BUTTON */}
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
                  fontWeight: "700",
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
                margin: "0 0 15px",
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
                margin: 0,
              }}
            >
              Holy Faith High School is committed to nurturing students with
              quality education, values, innovation, and holistic development.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div style={{ flex: "1 1 180px" }}>
            <h4
              style={{
                color: "white",
                fontSize: "16px",
                fontWeight: "600",
                margin: "0 0 20px",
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
                fontWeight: "600",
                margin: "0 0 20px",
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
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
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
          © {new Date().getFullYear()} Holy Faith High School. All Rights
          Reserved. Developed by{" "}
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