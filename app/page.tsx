
"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight, 
  Check,
  CirclePlay,
  Command,
  Layers3,
  Menu,
  MousePointer2,
  Sparkles,
  X,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";

const features = [
  {
    number: "01",
    title: "Find your focus",
    copy: "Turn scattered thoughts into a clear plan your whole team can follow.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Make progress visible",
    copy: "See what is moving, what needs attention and what is already done.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Keep work connected",
    copy: "Bring notes, decisions and next steps together without the noise.",
    icon: "⌘",
  },
];

const initialTasks = [
  { title: "Collect visual references", done: true, tag: "Done" },
  { title: "Review first concepts", done: false, tag: "Today" },
  { title: "Share the final direction", done: false, tag: "Soon" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalType, setModalType] = useState<"login" | "signup" | null>(null);
  const [tasks, setTasks] = useState(initialTasks);
  const [submitted, setSubmitted] = useState(false);

  const completedTasks = tasks.filter((task) => task.done).length;

  const toggleTask = (index: number) => {
    setTasks((previous) =>
      previous.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    );
  };

  const openModal = (type: "login" | "signup") => {
    setSubmitted(false);
    setModalType(type);
    setMenuOpen(false);
  };

  const closeModal = () => {
    setModalType(null);
    setSubmitted(false);
  };

  return (
    <main>
      {/* HEADER */}
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <Command size={19} strokeWidth={2.6} />
          </span>
          northstar<span className="brand-dot">.</span>
        </a>

        <nav
          className={`nav-links ${menuOpen ? "nav-links--open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="#product" onClick={() => setMenuOpen(false)}>Product</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>Why Northstar</a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>Stories</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a>

          <div className="mobile-nav-action">
            <Button onClick={() => openModal("signup")}>
              Get started <ArrowUpRight size={16} />
            </Button>
          </div>
        </nav>

        <div className="header-actions">
          <button
            className="login-link"
            onClick={() => openModal("login")}
          >
            Log in
          </button>

          <Button
            className="header-cta"
            onClick={() => openModal("signup")}
          >
            Get started <ArrowUpRight size={16} />
          </Button>
        </div>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <Badge color="mint">
            <span className="status-dot" /> A BETTER WAY TO WORK
          </Badge>

          <h1>
            Make room for your <span>best work.</span>
          </h1>

          <p className="hero-description">
            A thoughtful workspace for teams with big ideas.
            Plan clearly, work calmly and turn good intentions
            into meaningful progress.
          </p>

          <div className="hero-actions">
            <Button onClick={() => openModal("signup")}>
              Explore the workspace <ArrowUpRight size={17} />
            </Button>

            <button
              className="play-link"
              onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
            >
              <span className="play-icon">
                <CirclePlay size={20} />
              </span>
              See how it works
            </button>
          </div>

          <div className="hero-proof">
            <div className="avatar-stack" aria-hidden="true">
              <span>J</span>
              <span>M</span>
              <span>A</span>
              <span>+</span>
            </div>
            <p>
              <strong>Made for teams that care.</strong>
              <br />
              A little more clarity, every day.
            </p>
          </div>
        </div>

        {/* INTERACTIVE DASHBOARD */}
        <div className="hero-art" id="product">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />

          <div className="floating-note note-top">
            <Sparkles size={15} /> Good things are in motion
          </div>

          <div className="dashboard-card">
            <div className="dashboard-top">
              <div>
                <span className="tiny-label">MONDAY, 09:41 AM</span>
                <h3>Your overview</h3>
              </div>
              <span className="dashboard-menu">•••</span>
            </div>

            <div className="progress-block">
              <div className="progress-heading">
                <span>Studio refresh</span>
                <strong>
                  {Math.round((completedTasks / tasks.length) * 100)}%
                </strong>
              </div>

              <div className="progress-track">
                <span
                  style={{
                    width: `${(completedTasks / tasks.length) * 100}%`,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>

              <div className="progress-foot">
                <span>Tasks completed</span>
                <span>Due Friday</span>
              </div>
            </div>

            <div className="task-heading">
              <span>UP NEXT</span>
              <span>{tasks.length - completedTasks} remaining</span>
            </div>

            {tasks.map((task, index) => (
              <div className="task-row" key={task.title}>
                <button
                  type="button"
                  className={`task-check ${task.done ? "" : "empty"}`}
                  onClick={() => toggleTask(index)}
                  aria-label={`Toggle ${task.title}`}
                  aria-pressed={task.done}
                >
                  {task.done && <Check size={13} />}
                </button>

                <span
                  style={{
                    textDecoration: task.done ? "line-through" : "none",
                    opacity: task.done ? 0.6 : 1,
                  }}
                >
                  {task.title}
                </span>

                <Badge color={task.done ? "mint" : index === 1 ? "yellow" : "lavender"}>
                  {task.done ? "Done" : task.tag}
                </Badge>
              </div>
            ))}

            <div className="dashboard-bottom">
              <div className="mini-avatars">
                <span>J</span>
                <span>M</span>
                <span>A</span>
              </div>
              <span>
                Team space <ArrowUpRight size={13} />
              </span>
            </div>
          </div>

          <div className="floating-note note-bottom">
            <span className="sparkle-star">✳</span>
            <span>
              <strong>One clear direction.</strong>
              <br />
              Better work follows.
            </span>
          </div>

          <div className="art-sticker">
            MAKE
            <br />
            IT
            <br />
            <i>matter.</i>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="logo-strip section-wrap">
        <p>
          LESS BUSYWORK. MORE <span>GOOD WORK.</span>
        </p>
        <div>
          <span>✳ Thoughtful by design</span>
          <span>↗ Built for momentum</span>
          <span>♡ Made for people</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section section-wrap" id="features">
        <div className="section-heading">
          <div>
            <Badge color="yellow">THE NORTHSTAR APPROACH</Badge>
            <h2>
              Clarity is a <em>superpower.</em>
            </h2>
          </div>

          <p>
            Work feels lighter when everyone knows what matters.
            Here are three small shifts that make a big difference.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.number}>
              <div className="feature-card-top">
                <span>{feature.number} / 03</span>
                <span className="feature-symbol">{feature.icon}</span>
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>

              <a href="#pricing">
                Explore <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* STORIES */}
      <section className="quote-section section-wrap" id="stories">
        <div className="quote-mark">“</div>

        <blockquote>
          We stopped asking “where are we on this?” and started
          spending that time making the work better.
        </blockquote>

        <div className="quote-credit">
          <span className="quote-avatar">R</span>
          <span>
            <strong>Riya Menon</strong>
            <br />
            Creative Lead, Sunday Studio
          </span>
        </div>

        <ArrowDownRight className="quote-arrow" size={34} />
      </section>

      {/* GET STARTED */}
      <section className="closing-section section-wrap" id="pricing">
        <div>
          <Badge color="lavender">YOUR NEXT CHAPTER</Badge>

          <h2>
            Ready for work
            <br />
            that <em>flows?</em>
          </h2>

          <p>
            Start with a little more clarity.
            See what your team can make of it.
          </p>
        </div>

        <Button tone="light" onClick={() => openModal("signup")}>
          Let&apos;s get started <ArrowRight size={17} />
        </Button>

        <div className="closing-decoration">
          <Layers3 size={100} strokeWidth={0.8} />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">
          <span className="brand-mark">
            <Command size={18} />
          </span>
          northstar<span className="brand-dot">.</span>
        </a>

        <p>Make room for your best work. © 2026 Northstar.</p>

        <a href="#home">
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>

      {/* WORKING LOGIN / SIGNUP MODAL */}
      {modalType && (
        <div
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(20, 25, 15, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(5px)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "420px",
              padding: "35px",
              borderRadius: "20px",
              background: "#f8f7f1",
              color: "#25271e",
              position: "relative",
              boxShadow: "0 20px 70px rgba(0,0,0,0.2)",
            }}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              <X size={22} />
            </button>

            <span style={{ color: "#778c42", fontSize: "13px", fontWeight: 700 }}>
              NORTHSTAR WORKSPACE
            </span>

            <h2 id="modal-title" style={{ marginTop: "15px", fontSize: "28px" }}>
              {modalType === "login" ? "Welcome back." : "Make room for more."}
            </h2>

            <p style={{ color: "#77776e", marginTop: "8px", marginBottom: "24px" }}>
              {modalType === "login"
                ? "Enter your details to continue."
                : "Create your workspace and get started."}
            </p>

            {submitted ? (
              <div
                style={{
                  padding: "18px",
                  borderRadius: "12px",
                  background: "#e8efdc",
                  color: "#42552b",
                  lineHeight: 1.6,
                }}
              >
                <Check size={24} />
                <p style={{ fontWeight: 700, marginTop: "8px" }}>
                  Form submitted successfully!
                </p>
                <p style={{ fontSize: "13px" }}>
                  This is a demo form. No account has been created.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                style={{ display: "grid", gap: "15px" }}
              >
                {modalType === "signup" && (
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    style={fieldStyle}
                  />
                )}

                <input
                  type="email"
                  placeholder="Email address"
                  required
                  style={fieldStyle}
                />

                <input
                  type="password"
                  placeholder="Password"
                  minLength={6}
                  required
                  style={fieldStyle}
                />

                <button type="submit" style={submitStyle}>
                  {modalType === "login" ? "Log in" : "Create account"}
                  <ArrowUpRight size={17} />
                </button>
              </form>
            )}

            <p style={{ textAlign: "center", fontSize: "13px", marginTop: "22px" }}>
              {modalType === "login"
                ? "New to Northstar? "
                : "Already have an account? "}

              <button
                type="button"
                onClick={() => openModal(modalType === "login" ? "signup" : "login")}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#667e39",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {modalType === "login" ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        </div>
      )}

      <div className="cursor-decoration" aria-hidden="true">
        <MousePointer2 size={17} />
      </div>
    </main>
  );
}

const fieldStyle = {
  width: "100%",
  padding: "14px",
  border: "1px solid #deded3",
  borderRadius: "9px",
  background: "#fff",
  color: "#25271e",
  outline: "none",
  fontSize: "14px",
};

const submitStyle = {
  width: "100%",
  padding: "14px",
  border: "none",
  borderRadius: "9px",
  background: "#25271e",
  color: "#fff",
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
};

