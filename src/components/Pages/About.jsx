import React  from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import AOS from 'aos';
import { useEffect } from "react";
import './About.css';

function About() {

   useEffect(() => {
    AOS.init({
    offset: 100,       // offset from the trigger point
    delay: 0,        // delay before animation starts
    duration: 800,     // duration of animation
    easing: 'ease', // easing option
    once: true         // whether animation should happen only once
  });
  }, []);

  return (
    <div className="about-page ">

      {/* Hero Banner */}
     <div className='row d-flex align-items-center justify-content-center '>
      <div className=" text-center m-5 " data-aos="fade-up">
        <h1  style={{ fontWeight:"bold"}}>Welcome To <span style={{ color: "rgb(156, 18, 156)" }}>SOCIAL</span> <span style={{ color: "#00bfff" }}> XPOSE</span></h1>
            <h4 >The Encyclopedia Of SEO & Digital Marketing Services.</h4>
        <div>
        {/* <p className='fs-4'>Your Trusted Partner in Digital Excellence</p> */}
        </div>
      </div>
     </div>

      {/* About Content */}
      <Container className="py-2 ">
        <Row className="mb-4">
          <Col md={6} data-aos="fade-right">
            <h1 style={{ color: "rgba(235, 17, 17, 1)",fontWeight:"bold" }}>Who We Are</h1>
            <p className="content-wrap">
              We are a passionate team of digital professionals focused on delivering
              innovative tech solutions that enable businesses to thrive. From data analytics to
              modern web platforms, we blend creativity with technology.
            </p>
          </Col>
          <Col md={6} data-aos="fade-left"  >
            <Image
              src="/images/about.png"
              width="400"
                height="400"
              alt="Team working"
              fluid
              rounded
              className="img-fluid mx-auto d-block"
            />
          </Col>
        </Row>

        <Row>
          <Col md={6} data-aos="fade-right" className='order-md-1 order-2'> 
          <Image
              src="/images/mission.png"
              width="400"
                height="400"
              alt="Team working"
              fluid
              rounded
              className="img-fluid mx-auto d-block"
            />
            
          </Col>
          <Col md={6} data-aos="fade-left" className='order-md-2 order-1'>
            <div className="p-4  mb-5">
              <h1 style={{ color: "rgba(235, 17, 17, 1)",fontWeight:"bold" }}>OUR MISSION</h1>
              <p className="content-wrap">
                Our mission is to spread uniformity in digital marketing practices for start-ups and businesses. We aim for professionals to leverage digital strategies to harness growth and contribute to the nation’s economic status, being the 5th largest economy in the world.
              </p>
            </div>
          </Col>
        </Row>

        <Row>
          <Col md={6} data-aos="fade-left" className='order-md-4 '>
            <div className="p-4  mb-5">
              <h1 style={{ color: "rgba(235, 17, 17, 1)",fontWeight:"bold" }}>OUR VISION</h1>
              <p className="content-wrap">
               Our vision is a prosperous future for the digital marketing world with a universally set benchmark across the globe while delivering results-oriented solutions that boost awareness, improve sales and foster growth for all in India.
              </p>
            </div>
          </Col>
          <Col md={6} data-aos="fade-right" className='order-md-5'>
          <Image
              src="/images/vision.png"
              width="400"
                height="400"
              alt="Team working"
              fluid
              rounded
              className="img-fluid mx-auto d-block"
            />
            
          </Col>
        </Row>

        <Row className="mb-4">
          <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 h-100' style={{ backgroundColor: '#f8f9fa' }}>
              <img src="/images/dm-img.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body '> 
                <h4 className=' text-center fw-bold'>Digital PR & Marketing Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">Utilize the power of the Internet and digital communication to promote your brand in Pune and connect with potential customers. Let the experts manage it for you.</p>
                </div>
                <div className='mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
          <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 h-100' style={{ backgroundColor: '#f8f9fa', }}>
              <img src="/images/performance.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body'> 
                <h4 className=' text-center fw-bold '>Performance Marketing Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">Track your performance and trigger measurable user reactions and transactions wherever you are, including Tamil Nadu.</p>
                </div>
                <div className='mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
          <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 h-100' style={{ backgroundColor: '#f8f9fa',  }}>
              <img src="/images/SEO.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body'> 
                <h4 className=' text-center fw-bold'>SEO Plans Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">We form an SEO strategy based on your goals, products, services, key selling points, primary sources of sales resistance, and competitors.</p>
                </div>
                <div className='mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
       </Row>
       <Row className="mb-4" >
        <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 mt-2 h-100' style={{ backgroundColor: '#f8f9fa', }}>
              <img src="/images/social-media.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body'> 
                <h4 className=' text-center fw-bold'>Social Media Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">Boost social media visibility with high-quality and strategic content and visuals, use the best SMM strategies of 2022 to outshine competitors.</p>
                </div>
                <div className='mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
          <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 mt-2 h-100' style={{ backgroundColor: '#f8f9fa',  }}>
              <img src="/images/celebrity.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body'> 
                <h4 className=' text-center fw-bold'>Celebrity & Influencer Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">Ace your social media as an influencer or celebrity. Let the professionals manage your online presence or promote your brand with a famous celebrity or influencer to catch attention.</p>
                </div>
                <div className='mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
          <Col md={4} data-aos="fade-up">
            <div className='service-card p-4 mb-5 mt-2 h-100' style={{ backgroundColor: '#f8f9fa', }}>
              <img src="/images/relation.png" className="card-img-top w-25  d-flex mx-auto d-block" alt="..."/>
              <div className='card-body'> 
                <h4 className=' text-center fw-bold'>Public Relations Management</h4>  
                <div className='mb-3'>
                  <p className="boxes_wrap">Improve the image of your company through well-crafted PR & communications in India and Increase your brand’s credibility.</p>
                </div>
                <div className=' mt-5 text-center'>
                <a href="#" className="button-gradient-glow ">Learn more</a>
                </div>
              </div>
            </div>
          </Col>
       </Row>


      </Container>
    </div>
  );
}

export default About;