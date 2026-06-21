import React from "react";
import "./about.css";
const About = () => {
  return (
    <>
      <div className="me">
        <h1 className="tg">About Our Company</h1>
        <h2>
          Shambhu Company is a dynamic and customer-focused organization
          dedicated to delivering high-quality products and services. Since its
          establishment, the company has been committed to excellence,
          innovation, and customer satisfaction. We strive to understand the
          unique needs of our clients and provide reliable solutions that help
          them achieve their goals.
        </h2>
        <div className="session">
          <div>
            <img src="data:image/jpeg;base64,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"></img>
          </div>
          <div className="de">
            <h2 className="car">caracterstics</h2>
            <div className="list">
              <li>
                Customer-Centric Approach
              </li>
              <li>
                Quality Assurance
              </li>
              <li>
                Innovation
              </li>
              <li>
                Professionalism
              </li>
              <li>
                Reliability
              </li>

            </div>
          </div>
         




        </div>
         <div className="image">
            <img src="https://plus.unsplash.com/premium_photo-1686730540277-c7e3a5571553?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y2FyfGVufDB8fDB8fHww" style={{width:'500px'},{height:'300px'}} alt="" />
            <img src="https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhcnxlbnwwfHwwfHx8MA%3D%3D" style={{width:'500px'},{height:'300px'}} alt="" />
            <img src="https://images.unsplash.com/photo-1508974239320-0a029497e820?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGNhcnxlbnwwfHwwfHx8MA%3D%3D" style={{width:'500px'},{height:'300px'}} alt="" />
          </div>
      </div>
    </>
  );
};

export default About;
