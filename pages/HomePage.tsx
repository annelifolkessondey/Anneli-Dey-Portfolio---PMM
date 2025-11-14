import React from 'react';
import { Link } from 'react-router-dom';
import { SKILLS } from '../constants';
import useScrollAnimation from '../hooks/useScrollAnimation';
import Button from '../components/Button';
import SkillIcon from '../components/SkillIcon';

const AnimatedSection: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className, id }) => {
    const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
    return (
        <section ref={ref} id={id} className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}>
            {children}
        </section>
    );
};

const HomePage: React.FC = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="container mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24 text-center">
                <h1 className="text-4xl md:text-6xl text-[#3B3632] tracking-tight">Anneli Folkesson Dey</h1>
                <h2 className="mt-4 text-xl md:text-2xl font-medium text-[#7B5B4D]">Product Marketing Specialist</h2>
                <p className="mt-8 max-w-3xl mx-auto text-lg text-[#7B5B4D] leading-relaxed">
                    I'm a creative Product Marketing Specialist with an emphasis on go-to-market strategy, product education, and enablement. I bring a user-centric mindset and a passion for building thoughtful content that makes tools accessible, empowers users, and drives meaningful adoption.
                </p>
                <div className="mt-10">
                    <Link to="/portfolio">
                        <Button variant="primary">View Work</Button>
                    </Link>
                </div>
                <hr className="mt-16 md:mt-24 border-t-[#D2C5BA] max-w-lg mx-auto" />
            </section>

            {/* About Section */}
            <AnimatedSection id="about" className="py-16 md:py-24">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                        <div className="md:w-1/2 lg:w-3/5">
                            <p className="max-w-prose text-lg text-[#3B3632] leading-relaxed">
                                I love to make complex things feel simple. At BioRender, a collaborative visual design platform for scientists, I've spent 3 years refining this craft. I've designed video tutorials, certification courses with hands-on exercises, and interactive materials that transform complex workflows into clear narrative-driven learning experiences. Partnering with Product, Design, and Go-to-Market teams, I get to the core of what users need, then build content that doesn't just educate, but enables.
                            </p>
                        </div>
                        <div className="md:w-1/2 lg:w-2/5">
                            <img 
                                src="https://i.imgur.com/AGEQCu1.png"
                                alt="A portrait of Anneli Dey"
                                className="w-full h-80 md:h-96 object-cover rounded-lg shadow-md border border-gray-300/50"
                            />
                        </div>
                    </div>
                </div>
            </AnimatedSection>
            
            {/* Skills & Tools Section */}
            <AnimatedSection id="skills" className="py-16 md:py-24">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Skills & Tools</h2>
                    
                    {/* Mobile Layout */}
                    <div className="grid grid-cols-1 md:hidden gap-y-16">
                        {SKILLS.map((skillCategory) => (
                            <div key={skillCategory.category}>
                                <h3 className="text-xl font-semibold text-center mb-8 text-[#7B5B4D] tracking-wider uppercase">{skillCategory.category}</h3>
                                <div className="flex flex-wrap justify-center gap-4">
                                    {skillCategory.tools.map((tool) => (
                                        <SkillIcon 
                                            key={tool.name} 
                                            name={tool.name} 
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:grid grid-cols-3 gap-x-8">
                        {['AI', 'Design', 'Technical'].map(categoryName => {
                            const skillCategory = SKILLS.find(sc => sc.category === categoryName);
                            if (!skillCategory) return null;

                            let tools = skillCategory.tools;
                            if (categoryName === 'AI') {
                                tools = tools.filter(tool => tool.name !== 'Descript AI');
                            }

                            return (
                                <div key={skillCategory.category}>
                                    <h3 className="text-xl font-semibold text-center mb-8 text-[#7B5B4D] tracking-wider uppercase">{skillCategory.category}</h3>
                                    <div className="flex flex-wrap justify-center gap-4">
                                        {tools.map((tool) => (
                                            <SkillIcon 
                                                key={tool.name} 
                                                name={tool.name} 
                                            />
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </AnimatedSection>
        </>
    );
};

export default HomePage;