import React from 'react';
import './About.css';
// import Icofont from 'react-icofont';

function About(){
    return(
        <section id="about" className="about">
            <div className="container">

                <div className="section-title">
                    <h2>About Me</h2>
                    <p><b>Hey there! Nice of you to stop by!</b></p>
                </div>
                
                <div className="row">
                    <div className="col-lg-3" data-aos="fade-right">
                        <img src="./assets/img/aboutWCT.jpg" className="img-fluid" alt=""/>
                    </div>
                    <div className="col-lg-9 pt-4 pt-lg-0 content" data-aos="fade-left">
                        <p>
                            I'm Clement, and I'm based in Vancouver, BC. I graduated from Simon Fraser University with a Bachelor of Science in Mathematics and Computing Science. I'm passionate about technology and enjoy working at the intersection of technical problem-solving, systems, and user support.
                        </p>

                        <p>
                            My background includes experience working with enterprise platforms such as Salesforce, SAP, Magento, Five9, and Microsoft 365 in fast-paced customer operations environments. Over time, I've developed a strong interest in IT operations, technical support, systems administration, and cybersecurity, particularly where technology helps people improve workflows and solve real-world problems.
                        </p>
                        <p>
                            While my academic foundation is rooted in computing science and mathematics, I've always enjoyed learning beyond the classroom — whether that's exploring networking concepts, building technical projects, troubleshooting systems, or staying current with emerging technologies.
                        </p>

                        <p>
                            Outside of tech, I bring over 10 years of leadership and teamwork experience through Scouts Canada, where I've had the opportunity to work alongside incredible people, develop communication and mentoring skills, and grow as both a leader and collaborator.
                        </p>

                        <p>
                            I'm also an outdoor enthusiast who enjoys camping, expeditions, and exploring nature whenever possible. Photography is another creative outlet of mine, whether it's capturing landscapes, portraits, or experimenting with abstract compositions.
                        </p>

                        <p>
                            I always enjoy connecting with new people, sharing ideas, and having meaningful conversations — whether it's about technology, the outdoors, or anything in between.
                        </p>

                        {/* <h3>UI/UX Designer &amp; Web Developer.</h3>
                        <p className="font-italic">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <div className="row">
                        <div className="col-lg-6">
                            <ul>
                                <li><Icofont icon="rounded-right"/> <strong>Birthday:</strong> 1 May 1995</li>
                                <li><Icofont icon="rounded-right"/> <strong>Website:</strong> www.example.com</li>
                                <li><Icofont icon="rounded-right"/> <strong>Phone:</strong> +123 456 7890</li>
                                <li><Icofont icon="rounded-right"/> <strong>City:</strong> City : New York, USA</li>
                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <ul>
                                <li><Icofont icon="rounded-right"/> <strong>Age:</strong> 30</li>
                                <li><Icofont icon="rounded-right"/> <strong>Degree:</strong> Master</li>
                                <li><Icofont icon="rounded-right"/> <strong>PhEmailone:</strong> email@example.com</li>
                                <li><Icofont icon="rounded-right"/> <strong>Freelance:</strong> Available</li>
                            </ul>
                        </div>
                        </div>
                        <p>
                            Officiis eligendi itaque labore et dolorum mollitia officiis optio vero. Quisquam sunt adipisci omnis et ut. Nulla accusantium dolor incidunt officia tempore. Et eius omnis.
                            Cupiditate ut dicta maxime officiis quidem quia. Sed et consectetur qui quia repellendus itaque neque. Aliquid amet quidem ut quaerat cupiditate. Ab et eum qui repellendus omnis culpa magni laudantium dolores.
                        </p> */}
                    </div>
                </div>
                
            </div>
        </section>
    );
}

export default About;