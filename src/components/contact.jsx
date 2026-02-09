import React from "react";
import imageOverlay from "../img/earth.jpg";

class Contact extends React.Component {
  render() {
    return (
      <section
        className="paralax-mf footer-paralax bg-image sect-mt4 route"
        style={{ backgroundImage: "url(" + imageOverlay + ")" }}
      >
        <div className="overlay-mf"></div>
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="contact-mf">
                <div id="contact" className="box-shadow-full">
                  <div className="row">
                    {/* LEFT: form */}
                    <div className="col-md-6">
                      <div className="title-box-2">
                        <h5 className="title-left">Send a Message</h5>
                      </div>

                      <div>
                        <form
                          // IMPORTANT: replace this with YOUR Formspree form ID
                          action="https://formspree.io/f/YOUR_FORM_ID"
                          method="POST"
                          className="contactForm"
                        >
                          <div className="row">
                            <div className="col-md-12 mb-3">
                              <div className="form-group">
                                <input
                                  type="text"
                                  name="name"
                                  className="form-control"
                                  id="name"
                                  placeholder="Your Name"
                                  required
                                />
                              </div>
                            </div>

                            <div className="col-md-12 mb-3">
                              <div className="form-group">
                                <input
                                  type="email"
                                  className="form-control"
                                  name="email"
                                  id="email"
                                  placeholder="Your Email"
                                  required
                                />
                              </div>
                            </div>

                            <div className="col-md-12 mb-3">
                              <div className="form-group">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="subject"
                                  id="subject"
                                  placeholder="Subject"
                                  required
                                />
                              </div>
                            </div>

                            <div className="col-md-12 mb-3">
                              <div className="form-group">
                                <textarea
                                  className="form-control"
                                  name="message"
                                  rows="5"
                                  placeholder="Message"
                                  required
                                ></textarea>
                              </div>
                            </div>

                            <div className="col-md-12">
                              <button
                                type="submit"
                                className="button button-a button-big button-rouded"
                              >
                                Send Message
                              </button>
                            </div>
                          </div>
                        </form>

                        <p style={{ marginTop: 12, fontSize: 13, opacity: 0.85 }}>
                          Tip: To enable the form, create a free Formspree form and replace{" "}
                          <b>YOUR_FORM_ID</b>.
                        </p>
                      </div>
                    </div>

                    {/* RIGHT: contact + socials */}
                    <div className="col-md-6">
                      <div className="title-box-2 pt-4 pt-md-0">
                        <h5 className="title-left">Get in Touch</h5>
                      </div>

                      <div className="more-info">
                        <p className="lead">
                          I’m open to Generative AI / ML Engineer opportunities.
                          If you want to collaborate, discuss a role, or talk about a project,
                          feel free to reach out.
                          <br />
                          You can message me here or connect via LinkedIn / GitHub.
                        </p>
                      </div>

                      <div className="socials">
                        <ul>
                          {/* Email */}
                          <li>
                            <a href="mailto:krishna.vemulaofficial@gmail.com">
                              <span className="ico-circle">
                                <i className="ion-email"></i>
                              </span>
                            </a>
                          </li>

                          {/* GitHub */}
                          <li>
                            <a
                              href="https://github.com/krishnavemula28"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span className="ico-circle">
                                <i className="ion-social-github"></i>
                              </span>
                            </a>
                          </li>

                          {/* LinkedIn */}
                          <li>
                            <a
                              href="https://www.linkedin.com/in/krishnateja2/"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <span className="ico-circle">
                                <i className="ion-social-linkedin"></i>
                              </span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* end right */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer>
          <div className="container">
            <div className="row">
              <div className="col-sm-12">
                <div className="copyright-box">
                  {/* Optional footer text */}
                  {/* <p className="copyright">© {new Date().getFullYear()} Krishna Teja Vemula</p> */}
                </div>
              </div>
            </div>
          </div>
        </footer>
      </section>
    );
  }
}

export default Contact;
