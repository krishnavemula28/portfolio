import React from "react";
import myImage from "../img/myImage.png";

class About extends React.Component {
  constructor() {
    super();
    this.state = {
      // Keep these as "skills" because your template renders progress bars.
      // Make them GenAI-focused and believable.
      skills: [
        { id: "Python", content: "Python" },
        { id: "Java", content: "Java" },
        { id: "cpp", content: "C++" },
        { id: "SQL", content: "SQL" },
        { id: "LLMs", content: "LLMs (GPT-4, LLaMA, BERT)" },
        { id: "LangChain", content: "LangChain & LlamaIndex" },
        { id: "RAG", content: "RAG + Semantic Search" },
        { id: "HF", content: "Hugging Face Ecosystem" },
        { id: "PyTorch", content: "PyTorch & TensorFlow" },
        { id: "CV", content: "OpenCV & YOLO" },
        { id: "NLP", content: "SpaCy & NLTK" },
        { id: "VectorDB", content: "FAISS / Pinecone / Weaviate" },
        { id: "FastAPI", content: "FastAPI + REST APIs" },
        { id: "Docker", content: "Docker & Kubernetes" },
        { id: "MLOps", content: "MLflow & Weights & Biases" },
        { id: "Cloud", content: "AWS (SageMaker) / Azure / GCP" },
        { id: "Data", content: "Pandas / Spark / Airflow" },
      ],

      // Replace Lorem Ipsum with a strong About story.
      about_me: [
        {
          id: "p1",
          content:
            "I’m Krishna Teja Vemula, a Generative AI Engineer focused on building production-grade LLM applications—RAG systems, semantic search, and AI assistants—that solve real business problems.",
        },
        {
          id: "p2",
          content:
            "My core strengths include Python, PyTorch/TensorFlow, and Hugging Face for fine-tuning and evaluation, plus LangChain and vector databases (FAISS/Pinecone/Weaviate) to build grounded, reliable GenAI workflows.",
        },
        {
          id: "p3",
          content:
            "I’ve delivered end-to-end solutions from data pipelines and experimentation to deployment (FastAPI, Docker/Kubernetes) and monitoring (MLflow/W&B). I enjoy translating ambiguous problems into measurable outcomes and clean, scalable systems.",
        },
      ],
    };
  }

  render() {
    return (
      <section id="about" className="about-mf sect-pt4 route">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="box-shadow-full">
                <div className="row">
                  {/* Left column: image + skills */}
                  <div className="col-md-6">
                    <div className="row">
                      <div
                        className="col-sm-6 col-md-5"
                        style={{ margin: "0 auto" }}
                      >
                        <div className="about-img" style={{ textAlign: "center" }}>
                          {/* FIX: use the imported image */}
                          <img
                            src={myImage}
                            className="img-fluid rounded b-shadow-a"
                            alt="Krishna Teja Vemula"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="skill-mf">
                      <p className="title-s">Skills</p>
                      {this.state.skills.map((skill) => (
                        <span key={skill.id} className="skill-tag">
                          {skill.content}
                        </span>
                      ))}
                    </div>

                    {/* Inline CSS for skill tags */}
                    <style>{`
                        .skill-tag {
                          display: inline-block;
                          background-color: #f5f5f5;
                          color: #1e1e1e;
                          padding: 6px 14px;
                          margin: 4px;
                          border-radius: 4px;
                          font-size: 14px;
                          font-weight: 500;
                          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
                        }
                      `}</style>
                  </div>

                  {/* Right column: about text */}
                  <div className="col-md-6">
                    <div className="about-me pt-4 pt-md-0">
                      <div className="title-box-2">
                        <h5 className="title-left">About Me</h5>
                      </div>

                      {this.state.about_me.map((content) => (
                        <p className="lead" key={content.id}>
                          {content.content}
                        </p>
                      ))}

                      {/* Optional: small highlight line */}
                      <p className="lead" style={{ marginTop: 14 }}>
                        <strong>Focus Areas:</strong> LLM Apps • RAG • Semantic Search • Agents • Multimodal AI • Deployment
                      </p>
                    </div>
                  </div>
                  {/* end right column */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section >
    );
  }
}

export default About;
