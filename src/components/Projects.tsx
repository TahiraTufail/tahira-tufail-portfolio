import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';
import './Projects.css';

export const Projects = () => {
    const [activeTab, setActiveTab] = useState('first');

    const projects = [
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg1,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg2,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg3,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg1,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg2,
        },
        {
            title: "Business Startup",
            description: "Design & Development",
            imgUrl: projImg3,
        },
    ];

    return (
        <section className="project" id="projects">
            <div className="container">
                <div className="row">
                    <div className="col-12" style={{ width: '100%' }}>
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                                    <h2>Projects</h2>
                                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                                    <div id="projects-tabs">
                                        <ul className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                                            <li className="nav-item">
                                                <button className={`nav-link first ${activeTab === 'first' ? 'active' : ''}`} onClick={() => setActiveTab('first')}>Tab 1</button>
                                            </li>
                                            <li className="nav-item">
                                                <button className={`nav-link second ${activeTab === 'second' ? 'active' : ''}`} onClick={() => setActiveTab('second')}>Tab 2</button>
                                            </li>
                                            <li className="nav-item">
                                                <button className={`nav-link third ${activeTab === 'third' ? 'active' : ''}`} onClick={() => setActiveTab('third')}>Tab 3</button>
                                            </li>
                                        </ul>
                                        <div className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                                            {activeTab === 'first' && (
                                                <div className="row">
                                                    {
                                                        projects.map((project, index) => {
                                                            return (
                                                                <ProjectCard
                                                                    key={index}
                                                                    {...project}
                                                                />
                                                            )
                                                        })
                                                    }
                                                </div>
                                            )}
                                            {activeTab === 'second' && (
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae blanditiis, eligendi dicta officiis asperiores delectus quasi inventore debitis quo.</p>
                                            )}
                                            {activeTab === 'third' && (
                                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque quam, quod neque provident velit, rem explicabo excepturi id illo molestiae blanditiis, eligendi dicta officiis asperiores delectus quasi inventore debitis quo.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>}
                        </TrackVisibility>
                    </div>
                </div>
            </div>
            <img className="background-image-right" src={colorSharp2} alt="Background"></img>
        </section>
    )
}
