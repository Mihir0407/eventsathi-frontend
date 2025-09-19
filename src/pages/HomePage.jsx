import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import event1 from "../assets/event1.jpg";
import event2 from "../assets/event2.jpg";
import event3 from "../assets/event3.jpg";
import m1 from "../assets/m1.jpg";
import m2 from "../assets/m2.jpg";
import m3 from "../assets/m3.jpg";
import babyshower from "../assets/babyshower.jpg";
import corporate from "../assets/corporateevent.jpg";
import anniversary from "../assets/anniversary.jpg";
import festival from "../assets/festival.webp";
import graduation from "../assets/graduation.jpg";
import ngo from "../assets/ngo.webp";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();

  const heroImages = [event1, event2, event3, m3];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Scroll reveal logic
  useEffect(() => {
    const revealElements = document.querySelectorAll(".scroll-reveal");

    function revealOnScroll() {
      const windowHeight = window.innerHeight;
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    }

    revealOnScroll();
    window.addEventListener("scroll", revealOnScroll);

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  return (
    <div>
      {/* HERO BANNER SECTION */}
      <section
        className="hero-fullscreen"
        style={{
          backgroundImage: `url(${heroImages[currentIndex]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-content">
          <h1>
            Welcome to <span className="brand-text">EventSathi</span>
          </h1>
          <p>
            Organize unforgettable events effortlessly. Create invitations,
            manage RSVPs, and celebrate life’s best moments—all in one place.
          </p>
          <button onClick={() => navigate("/signup")}>Get Started</button>
        </div>
      </section>

      {/* WHY EVENT SATHI SECTION */}
      <section className="container info-section mt-5 scroll-reveal">
        <h2 className="text-center mb-5" style={{ color: "whitesmoke" }}>
          Why EventSathi?
        </h2>
        <div className="row g-4">
          <div className="col-md-4 scroll-reveal">
            <div className="card info-card">
              <img src={m1} className="card-img-top" alt="What We Do" />
              <div className="card-body">
                <h5 className="card-title">What We Do</h5>
                <p className="card-text">
                  We empower you to create, manage, and share events with custom
                  invitations and RSVPs—all in one place.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 scroll-reveal">
            <div className="card info-card">
              <img src={m2} className="card-img-top" alt="Why Choose Us" />
              <div className="card-body">
                <h5 className="card-title">Why Choose Us</h5>
                <p className="card-text">
                  Our platform is intuitive, visually stunning, and designed to
                  make event planning stress-free and memorable.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 scroll-reveal">
            <div className="card info-card">
              <img src={m3} className="card-img-top" alt="Our Functionalities" />
              <div className="card-body">
                <h5 className="card-title">Our Functionalities</h5>
                <p className="card-text">
                  From sending invitations to tracking RSVPs and managing
                  sub-events, EventSathi provides everything you need.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="container gallery-section py-5 scroll-reveal">
        <h2 className="mb-4 text-center" style={{ color: "whitesmoke" }}>
          Discover Event Magic
        </h2>
        <div className="gallery-row">
          <div className="gallery-item scroll-reveal">
            <img src={event1} alt="Marriage Event" />
            <h3>Marriage</h3>
            <p>
              Celebrate the beginning of a beautiful journey together with
              unforgettable wedding ceremonies and memories to cherish forever.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={event2} alt="Birthday Event" />
            <h3>Birthday</h3>
            <p>
              From kids’ parties to milestone birthdays, make every celebration
              vibrant, joyful, and full of life with perfect decorations and
              invites.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={event3} alt="Diwali Event" />
            <h3>Diwali</h3>
            <p>
              Light up your festivities with Diwali events filled with colors,
              lights, delicious sweets, and gatherings that spread joy and
              warmth.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={babyshower} alt="Baby Shower" />
            <h3>Baby Shower</h3>
            <p>
              Cherish the upcoming arrival of your little one with a beautifully
              planned baby shower filled with love, laughter, and delightful
              memories.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={corporate} alt="Corporate Event" />
            <h3>Corporate Event</h3>
            <p>
              Host seamless business conferences, product launches, or
              team-building events with style, precision, and professional
              flair.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={ngo} alt="NGO Gathering" />
            <h3>NGO Gathering</h3>
            <p>
              Unite for a cause with impactful NGO gatherings, where
              change-makers connect, collaborate, and create meaningful
              community initiatives.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={anniversary} alt="Anniversary" />
            <h3>Anniversary</h3>
            <p>
              Commemorate milestones in love and togetherness with personalized
              celebrations that reflect your unique journey.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={festival} alt="Festival Gathering" />
            <h3>Festival Gathering</h3>
            <p>
              Embrace vibrant colors, music, and joyous traditions with
              unforgettable festival gatherings that bring everyone together.
            </p>
          </div>

          <div className="gallery-item scroll-reveal">
            <img src={graduation} alt="Graduation Party" />
            <h3>Graduation Party</h3>
            <p>
              Celebrate academic achievements and new beginnings with a
              fun-filled graduation party surrounded by friends and family.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
