import React  from "react";
import { Container, Button } from "react-bootstrap";
import HeroBanner from './HeroBanner';
import AOS from 'aos';
import 'aos/dist/aos.css';
import "../Navbar.css"; // Assuming you have a CSS file for styling
import { useEffect,useState } from "react";
import {  Row, Col} from "react-bootstrap";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  useEffect(() => {
  AOS.init({
  offset: 100,       // offset from the trigger point
  delay: 0,        // delay before animation starts
  duration: 800,     // duration of animation
  easing: 'ease', // easing option
  once: true         // whether animation should happen only once
});
}, []);

const faqData = [
   {
    question: "What digital marketing services do you provide?",
    answer:
      "We offer SEO, social media marketing, PPC advertising, branding, and content marketing tailored to your business goals.",
  },
  {
    question: "How long does it take to see marketing results?",
    answer:
      "SEO typically takes 3–6 months to show organic results, while paid campaigns can deliver leads almost instantly.",
  },
  {
    question: "Do you offer customized plans for small businesses?",
    answer:
      "Yes! We specialize in flexible digital marketing packages designed for startups and small businesses.",
  },
  {
    question: "How do I get started with your team?",
    answer:
      "Simply contact us through our form, and our marketing strategist will connect with you to discuss your goals and create a plan.",
  },
  // Add more FAQs here
];

const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

 return (
    <div>
      <HeroBanner />

      {/* Services Section */}
      <section className="py-5 bg-light">
          <div className="container-fluid">
            <div className="row mt-5 m-5">
      <div className="col-12 col-md-6 d-flex flex-column justify-content-center order-0" data-aos="fade-up">
        <h1 className="text-left mb-3 fs-1" style={{ color: "rgb(156, 18, 156)" }}>
          SCOCIAL<span style={{ color: "#00bfff" }}>XPOSE</span>
        </h1>
        <h2>We Build Business Relationships rather than just Business Transactions</h2><br />
        <p className="text-muted ">
          We are Adobe Certified Magento Solution Specialists, Architects, Developers, and Front-End Developers offering Magento Development Services.
                  Our expert team is highly experienced in building eCommerce websites using Magento Open Source and Adobe Commerce/Commerce Cloud solutions,
                  primarily for small and medium-sized businesses.
        </p>
      </div>
      <div className="col-12 col-md-6 d-flex  justify-content-center order-1" data-aos="fade-up">
        <img src="images/team4.svg" alt="team-people" className="w-50 my-3 mx-5" margin-left=""/>
      </div>
    </div>
          </div>

          <div className="container-fluid">
            <div className="row mt-5 m-5 align-items-center justify-content-center">
  <div
    className="col-12 col-md-6 d-flex justify-content-center align-items-center order-3 order-md-2 mt-2"
    data-aos="fade-up"
  >
    <img
      src="images/team5.jpg"
      alt=""
      className="img-fluid"
      style={{ maxWidth: '75%', height: 'auto' }}
    />
  </div>

  <div
    className="col-12 col-md-6 d-flex flex-column justify-content-center order-2 order-md-3"
    data-aos="fade-up"
  >
    <h1 className="text-success  justify-content-start">Who Are SCOCIALXPOSE ?</h1><br />
    <p className="  text-muted">
      We are the SOCIALXPOSE team, dedicated to assisting small and medium-sized businesses seeking to develop and maintain
      eCommerce websites using platforms such as Magento Open Source, Adobe Commerce/Adobe Commerce Cloud, WordPress, or any other
      preferred platform. We aim to support your business and grow alongside you.preferred platform. We aim to support your business and grow alongside you.
       
    </p>
  </div>
</div>
          </div>
        </section>
        {/* FAQ Section */}
        <section className="faq-section py-5 bg-light" data-aos="fade-up">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="text-center mb-5">
              <h2 className="fw-bold">Frequently Asked Questions</h2>
              {/* <p className="text-muted">
                Find answers to some of the most common questions about our
                digital marketing services.
              </p> */}
            </div>

            <div className="faq-list">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="faq-item border rounded-4 mb-3 bg-white shadow-sm"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="faq-question w-100 d-flex justify-content-between align-items-center px-4 py-3 border-0 bg-transparent"
                  >
                    <span className="fw-semibold text-start">{faq.question}</span>
                    {activeIndex === index ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {activeIndex === index && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.1 }}
                        className="faq-answer px-4 pb-3 text-muted"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </section>
    </div>
  );
};

export default Home;