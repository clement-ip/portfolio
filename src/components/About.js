import React from 'react';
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
                    <div className="col-lg-8 pt-4 pt-lg-0 content" data-aos="fade-left">
                        <p>
                            I'm Clement, based in Vancouver, BC, and graduated from Simon Fraser University with a Bachelor of Science in Mathematics and Computing Science. I'm passionate about technology and enjoy working at the intersection of technical problem-solving, systems, and user support.
                        </p>

                        <p>
                            My background includes experience working with enterprise platforms such as Salesforce, SAP, Magento, Five9, and Microsoft 365 in fast-paced customer operations environments. Over time, I've developed a strong interest in IT operations, technical support, systems administration, and cybersecurity, particularly where technology and people intersect to improve workflows and solve real-world problems.
                        </p>
                        {/* <p>
                            Throughout my studies, I've found myself drawn to <strong>Data Science</strong> and <strong>Information Technology</strong>. These fields excite me, and I'm always looking for new and exciting career opportunities to dive deeper into them.
                        </p> */}

                        <p>
                            While my academic foundation is rooted in computing science and mathematics, I've always enjoyed learning beyond the classroom — whether that's exploring networking concepts, building technical projects, troubleshooting systems, or staying current with emerging technologies.
                        </p>

                        {/* <p>
                            Alongside my core interests, I also love <strong>Web Development</strong> and <strong>Computational Mathematics</strong> (yep, that's what my degree is all about!). But that's not all—I'm also really interested in <strong>Hardware Design</strong> and <strong>Cybersecurity</strong>, and I'm always exploring new ideas and learning more.
                        </p> */}

                        <p>
                            Outside of tech, I bring over 10 years of leadership and teamwork experience through Scouts Canada, where I've had the opportunity to work alongside incredible people, develop communication and mentoring skills, and grow as both a leader and collaborator.
                        </p>

                        {/* <p>
                            When I'm not immersed in tech, I bring over 10 years of <strong>leadership and teamwork</strong> experience, mainly through my time with Scouts Canada. I've had the chance to grow and learn by working with some incredible people, and it's something that's really shaped who I am today. And if you've noticed my picture to the left, you'll know I'm an outdoor enthusiast! I love going on expeditions, camping, and simply appreciating nature's beauty.
                        </p> */}

                        <p>
                            I'm also an outdoor enthusiast who enjoys camping, expeditions, and exploring nature whenever possible. Photography is another creative outlet of mine, whether it's capturing landscapes, portraits, or experimenting with abstract compositions.
                        </p>

                        {/* <p>
                            Oh, and I'm also into photography! Whether it's capturing stunning landscapes, snapping portraits, or playing around with abstract shots, I'm always up for exploring new ways to express myself through a lens. While it's currently a hobby, I might turn it into something more in the future, so stay tuned!
                        </p> */}

                        <p>
                            I always enjoy connecting with new people, sharing ideas, and having meaningful conversations — whether it's about technology, the outdoors, or anything in between.
                        </p>

                        {/* <p>
                            If any of this resonates with you, let's connect! Whether it's grabbing a coffee, chatting over a meal, or just hanging out, I really value good conversations and love getting to know new people.
                        </p> */}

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