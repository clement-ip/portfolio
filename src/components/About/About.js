import React from 'react';
import Markdown from 'markdown-to-jsx';
// The text next to the photo. Edit About.md to change it.
// eslint-disable-next-line import/no-webpack-loader-syntax
import aboutText from '!!raw-loader!./About.md';
import './About.css';
// import Icofont from 'react-icofont';

const markdownOptions = {
    forceBlock: true,
    wrapper: React.Fragment,
    disableParsingRawHTML: true,
    // Prefix heading IDs so a heading like "Projects" can't clash with the menu's section IDs.
    slugify: (text, defaultSlugify) => `about-${defaultSlugify(text)}`,
    overrides: {
        a: { props: { target: '_blank', rel: 'noopener noreferrer' } },
        img: { props: { className: 'img-fluid' } },
    },
};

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
                        <Markdown options={markdownOptions}>{aboutText}</Markdown>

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