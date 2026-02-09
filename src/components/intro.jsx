import React from "react";
import "./stars.scss";
import Typed from "react-typed";

import genaiBg from "../img/genai-bg.png"; // ✅ your GenAI background

class Intro extends React.Component {
  render() {
    return (
      <div
        id="home"
        className="intro route bg-image background hero-genai"
        style={{
          backgroundImage: `linear-gradient(rgba(5,8,15,0.78), rgba(5,8,15,0.78)), url(${genaiBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Stars layer */}
        <div id="stars" />
        <div id="stars2" />
        <div id="stars3" />

        <div className="intro-content display-table">
          <div className="table-cell">
            <div className="container hero-wrap">
              <h1 className="intro-title mb-4">
                Hello, I am Krishna Teja Vemula
              </h1>

              <p className="intro-subtitle">
                <strong className="text-slider">
                  <Typed
                    strings={[
                      "Generative AI Engineer",
                      "LLM • RAG • Semantic Search",
                      "NLP • Vision • Multimodal AI",
                      "FastAPI • Docker • Kubernetes",
                      "AWS • Azure • GCP",
                    ]}
                    typeSpeed={65}
                    backDelay={1200}
                    backSpeed={30}
                    loop
                  />
                </strong>
              </p>

              <p className="pt-3 hero-buttons">
                <a
                  className="btn btn-primary btn js-scroll px-4"
                  href="#work"
                  role="button"
                  style={{ marginRight: 10 }}
                >
                  View Projects
                </a>

                <a
                  className="btn btn-outline-light btn js-scroll px-4"
                  href="#contact"
                  role="button"
                >
                  Contact Me
                </a>
              </p>

              <p className="hero-tagline">
                Building production-grade GenAI systems that ship: grounded answers, strong evals, real impact.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Intro;
