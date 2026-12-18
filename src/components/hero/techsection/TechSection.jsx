import React from 'react'
import "./TechSection.css"
const features = [
    [
        "🔒",
        "Security-First Design",
        "Role-based access control, encrypted data pipelines, and OWASP-aligned code reviews integrated from day one."
    ],
    [
        "👨‍💻",
        "Senior Delivery Pods",
        "Cross-functional teams of experienced engineers, architects, and QA specialists aligned with your business roadmap."
    ],
    [
        "🚀",
        "Predictable Sprints",
        "Transparent weekly demos, structured sprint planning, clear milestone tracking, and no surprise handoffs."
    ],
    [
        "⚙️",
        "Maintainable Codebases",
        "Modular React and Django architectures with clean documentation, scalable structures, and smooth internal team ownership."
    ]
];


const techStack = [
    [
        "Frontend & Mobile",
        ["React.js", "Next.js", "JavaScript", "Flutter"]
    ],
    [
        "Backend & Databases",
        ["Python", "Node.js", "Django REST Framework", "MySQL"]
    ],
    [
        "AI, Cloud & DevOps",
        ["AWS", "Docker", "PyTorch", "LLM Pipelines"]
    ]
];

const TechSection = () => {
    return (
        <>
            <section className=' section light-section'>
                <div className='tech-container'>
                    <div className='techfirst'>
                        <div className="techfirsttop">
                            <span>Why ZenGS Software </span>
                            <h1>Engineering Discipline
                                <br />
                                You Can Measure
                            </h1>
                        </div>

                        <div className="techfirstbottom">
                            {features.map((item, index) => (
                                <div className="feature-card" key={index}>
                                    <div className="feature-icon">{item[0]}</div>
                                    <h4>{item[1]}</h4>
                                    <p>{item[2]}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='techsecond'>
                        <div className="techsecondtop">
                            <span>TECHNOLOGY EXPERTISE </span>
                            <h1>Proven Modern Stack
                            </h1>
                        </div>

                        <div className="techsecondbottom">
                            {techStack.map((item, index) => (
                                <div className="tech-card" key={index}>
                                    <div className="tech-icon">{item[0]}</div>

                                    <div className="tech-tags">
                                        {item[1].map((tech, i) => (
                                            <span key={i}>{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default TechSection;