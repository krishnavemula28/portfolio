import React from "react";

// Project images (replace these files with your real screenshots later)
import img1 from "../img/image1.jpg";
import img2 from "../img/image2.jpg";
import img3 from "../img/image3.jpg";
import img4 from "../img/image4.jpg";
import img5 from "../img/image5.jpg";
import img6 from "../img/image6.jpg";

class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.state = { modalOpen: false, modalProject: null };
    this.openModal = this.openModal.bind(this);
    this.closeModal = this.closeModal.bind(this);
  }

  openModal(project) {
    this.setState({ modalOpen: true, modalProject: project });
  }

  closeModal() {
    this.setState({ modalOpen: false, modalProject: null });
  }

  render() {
    // ✅ ORDER FIXED HERE — this order is what you will see on the website
    const projects = [
      {
        id: "rag-copilot",
        title: "Enterprise-Grade Natural Language to SQL System Using Hybrid RAG on GCP",
        category: "Hybrid RAG • NL→SQL • GCP",
        tags: "Hybrid RAG • Vector Search • Schema Embeddings • SQL Generation • GCP",
        image: img1,
        github: "",
        demo: "",
        gallery: [img1, img2, img3],
        description: `📌 Project Description\n\nDeveloped an end-to-end Natural Language to SQL (NL-SQL) system that enables non-technical business users to query complex databases using plain English—eliminating the need for SQL expertise. The system translates user intent into accurate, optimized SQL queries and returns business-ready insights in real time.\n\nThe solution is built on Google Cloud Platform (GCP) and leverages a Hybrid Search Retrieval-Augmented Generation (RAG) architecture, combining semantic vector search with structured metadata filtering to ensure high accuracy, reliability, and scalability.\n\n🧠 Key Highlights\n\n- Designed a production-ready AI pipeline that converts natural language questions into executable SQL queries\n\n- Enables self-service analytics for business users without technical dependency\n\n- Uses AI-driven schema understanding to dynamically identify relevant tables and columns\n\n- Implements automatic SQL validation, debugging, and correction before execution\n\n- Deployed on GCP, optimized for enterprise-scale performance and security\n\n🔄 End-to-End System Flow\n\n1) User Query (Natural Language) — business users submit questions like “Show monthly revenue by region for the last quarter”\n\n2) Main AI Pipeline Orchestration — query preprocessing, intent detection and semantic normalization\n\n3) Schema Embedding & Vector Store — database schemas embedded and stored for fast semantic retrieval\n\n4) Hybrid Search (RAG Architecture) — vector similarity search + metadata filtering to select relevant schema components\n\n5) AI-Driven SQL Generation — LLM generates SQL using retrieved schema context; enforces standards and business rules\n\n6) SQL Debugging & Validation Layer — auto-detects and fixes syntax/logical issues before execution\n\n7) SQL Execution Engine — executes validated queries against the database\n\n8) Natural Language Response Generation — converts SQL output into human-readable business insights\n\n🏗️ Architecture & Technologies\n\n- Cloud Platform: Google Cloud Platform (GCP)\n- Architecture: Hybrid Search RAG (Vector + Metadata)\n- AI / NLP: Large Language Models for intent understanding & SQL generation\n- Vector Store: Embedded schema storage for semantic retrieval\n- Databases: Structured relational databases\n\n📊 Evaluation & Results\n\n- Achieved high SQL accuracy through schema-aware retrieval\n- Reduced query failure rate using automated SQL debugging\n- Improved business user adoption by removing SQL dependency\n- Demonstrated scalable performance under enterprise workloads\n\n💼 Business Impact\n\nEmpowers non-technical stakeholders to access data independently, reduces dependency on data teams for ad-hoc queries, speeds decision-making with real-time insights, and lowers operational cost by automating data access workflows.`,
      },
      {
        id: "ai-knowledge-assistant",
        title: "AI Knowledge Assistant (Multimodal Document Intelligence System)",
        category: "Multimodal • RAG • Document Intelligence",
        tags: "LangChain • LangGraph • RAG • Embeddings • Vector Search • Next.js",
        image: img2,
        github: "",
        demo: "",
        gallery: [img2, img3, img4],
        description: `Project Title\n\nAI Knowledge Assistant (Multimodal Document Intelligence System)\n\nProject Description (Resume-ready)\n\nBuilt an AI-powered knowledge assistant that enables users to upload documents and multimedia content and receive intelligent summaries and accurate answers to context-specific questions.\n\nThe system supports PDFs, text documents, images, audio, video files, and web links, extracting and understanding content across multiple formats. Implemented semantic search and conversational question-answering using advanced LLM workflows.\n\nKey Features / Responsibilities\n\n- Developed a multimodal knowledge assistant capable of summarizing and answering questions from documents, images, audio, video, and URLs\n\n- Implemented document ingestion and processing pipelines using LangChain and LangGraph\n\n- Built context-aware Q&A using embeddings, vector storage, and retrieval-augmented generation (RAG)\n\n- Designed workflow orchestration and agent-based reasoning with LangGraph\n\n- Created a modern, responsive frontend using Next.js for document upload, chat interface, and results display\n\n- Optimized prompt design to improve answer accuracy and summarization quality\n\n- Enabled real-time interaction with uploaded content via conversational UI\n\nTech Stack\n\nFrontend: Next.js, React\n\nAI / LLM Frameworks: LangChain, LangGraph\n\nConcepts: RAG (Retrieval-Augmented Generation), Embeddings, Vector Search, Prompt Engineering\n\nContent Types: PDFs, Text Docs, Images, Audio, Video, URLs\n\nOne-Line Resume Summary\n\nDeveloped a multimodal AI knowledge assistant using LangChain, LangGraph, and Next.js to summarize and answer questions from documents, media files, and web content.`,
      },
      
      {
        id: "fake-news-detection",
        title: "Fake News Detection System Using ML & Transformer Models",
        category: "NLP • Transformers • ML",
        tags: "Fake News Detection • Transformers • Scikit-learn • NLP • Flask/Streamlit",
        image: img3,
        github: "",
        demo: "",
        gallery: [img3, img4, img5],
        description: `📌 Project Description

Designed and implemented an end-to-end Fake News Detection system that identifies misleading and fraudulent news content using machine learning and transformer-based deep learning models. The project focuses on building a scalable, modular, and production-ready pipeline capable of processing real-world news data and delivering accurate predictions in real time.

The system combines advanced NLP techniques, robust data preprocessing, and attention-based transformer architectures to capture contextual and semantic patterns in textual data—significantly improving detection accuracy over traditional models.

🧠 Project Architecture Overview

The solution is built using a modular pipeline architecture, enabling flexibility, scalability, and easy future enhancements. Each component is self-contained and can be independently upgraded without affecting the overall system.

Core Pipeline Stages
1) Data Collection & Preparation — collected diverse datasets, cleaned and normalized text, removed noise, tokenized, and prepared balanced datasets for training.

2) Feature Extraction — transformed text into embeddings and incorporated metadata where applicable.

3) Model Architecture & Learning Approach — implemented transformer-based architectures and compared with traditional ML models; used self-attention, multi-head attention, and encoder-based representations to capture context.

4) Model Training & Evaluation — trained multiple models and evaluated using Accuracy, Precision, Recall, and F1-score; selected the best-performing model for deployment.

5) Deployment & Real-Time Usage — integrated the trained model into a web app (Flask/Streamlit) to allow users to input news content and receive real-time predictions.

🏗️ Technologies Used

Programming Language: Python
Machine Learning: Scikit-learn
Deep Learning: Transformer-based models
NLP: Tokenization, embeddings, attention mechanisms
Web Deployment: Flask / Streamlit

This system provides a production-ready pipeline for detecting fake news and can be extended with additional data sources and model improvements.`,
      },
      {
        id: "pdf-intelligence",
        title: "Document Intelligence Pipeline (PDF → Structured Data)",
        category: "NLP • Data Engineering",
        tags: "PDFMiner/PyPDF2 • Parsing • NLP • Dashboards • QA Checks",
        image: img3,
        github: "https://github.com/krishnavemula28",
        demo: "",
        gallery: [img3, img4, img5],
      },
      {
        id: "cv-ocr",
        title: "Vision OCR & Content Moderation Workflow",
        category: "Computer Vision • Azure Cognitive Services",
        tags: "OCR • Tagging • Moderation • FastAPI • Docker • Monitoring",
        image: img4,
        github: "https://github.com/krishnavemula28",
        demo: "",
        gallery: [img4, img5, img6],
      },
      {
        id: "diffusion-synth",
        title: "Diffusion-Based Synthetic Image Generator",
        category: "Diffusion Models • GenAI",
        tags: "Stable Diffusion • Prompt Templates • Dataset Augmentation",
        image: img5,
        github: "https://github.com/krishnavemula28",
        demo: "",
        gallery: [img5, img6, img1],
      },
      {
        id: "ml-dashboard",
        title: "Model Monitoring Dashboard",
        category: "MLOps • Observability",
        tags: "MLflow/W&B • Drift Checks • Streamlit • Grafana (optional)",
        image: img6,
        github: "https://github.com/krishnavemula28",
        demo: "",
        gallery: [img6, img1, img2],
      },
    ];

    return (
      <section id="work" className="portfolio-mf sect-pt4 route">
        {/* ✅ INLINE CSS so you don’t have to hunt the css file */}
        <style>{`
          /* Make portfolio cards uniform */
          .work-img {
            height: 220px;
            overflow: hidden;
            border-top-left-radius: 4px;
            border-top-right-radius: 4px;
          }
          .portfolio-thumb {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            display: block;
          }
          /* Make card text area align */
          .work-content {
            min-height: 175px;
          }
          /* Make links look clean */
          .portfolio-links a {
            font-size: 12px;
            margin-right: 12px;
          }
        `}</style>

        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="title-box text-center">
                <h3 className="title-a">Portfolio</h3>
                <p className="subtitle-a">
                  Selected projects across LLMs, RAG, semantic search, vision, and production deployment.
                </p>
                <div className="line-mf"></div>
              </div>
            </div>
          </div>

          <div className="row">
            {projects.map((p) => (
              <div key={p.id} className="col-md-4">
                <div className="work-box">
                  {/* Lightbox main image */}
                  <a href={p.image} data-lightbox={`gallery-${p.id}`}>
                    <div className="work-img">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="img-fluid portfolio-thumb"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          this.openModal(p);
                        }}
                        style={{ cursor: "pointer" }}
                      />
                    </div>

                    <div className="work-content">
                      <div className="row">
                        <div className="col-sm-8">
                          <h2 className="w-title">
                            <span
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                this.openModal(p);
                              }}
                              style={{
                                cursor: "pointer",
                                color: "inherit",
                                textDecoration: "underline",
                                fontWeight: 600,
                              }}
                              title="Click to view project description"
                            >
                              {p.title}
                            </span>
                          </h2>
                          <div className="w-more">
                            <span className="w-ctegory">{p.category}</span>

                            <div style={{ marginTop: 6, fontSize: 12, opacity: 0.9 }}>
                              {p.tags}
                            </div>

                            <div className="portfolio-links" style={{ marginTop: 10 }}>
                              {p.github && (
                                <a
                                  href={p.github}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  GitHub
                                </a>
                              )}
                              {p.demo && p.demo !== "" && (
                                <a
                                  href={p.demo}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Live Demo
                                </a>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="col-sm-4">
                          <div className="w-like">
                            <span className="ion-ios-plus-outline"></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>

                  {/* Hidden gallery images for lightbox */}
                  {p.gallery.slice(1).map((img, idx) => (
                    <a
                      key={idx}
                      href={img}
                      data-lightbox={`gallery-${p.id}`}
                      style={{ display: "none" }}
                      aria-hidden="true"
                    >
                      hidden
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {/* Modal */}
          {this.state.modalOpen && this.state.modalProject && (
            <div
              role="dialog"
              aria-modal="true"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2000,
                padding: 20,
              }}
              onClick={this.closeModal}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  maxWidth: 900,
                  width: "100%",
                  maxHeight: "90%",
                  overflow: "auto",
                  background: "#fff",
                  borderRadius: 8,
                  padding: 20,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ margin: 0 }}>{this.state.modalProject.title}</h3>
                  <div>
                    <button className="btn btn-sm btn-outline-secondary" onClick={this.closeModal}>
                      Close
                    </button>
                  </div>
                </div>

                <hr />

                <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div style={{ flex: "0 0 280px" }}>
                    <img
                      src={this.state.modalProject.image}
                      alt={this.state.modalProject.title}
                      style={{ width: "100%", borderRadius: 6, objectFit: "cover" }}
                    />
                  </div>

                  <div style={{ flex: 1 }}>
                    <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", margin: 0 }}>
                      {this.state.modalProject.description}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }
}

export default Portfolio;
