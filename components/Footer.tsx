import React from 'react';
import MailIcon from './icons/MailIcon';
import LinkedInIcon from './icons/LinkedInIcon';
import FigmaIcon from './icons/FigmaIcon';

const SocialLink: React.FC<{ href: string; ariaLabel: string; children: React.ReactNode }> = ({ href, ariaLabel, children }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="text-white/80 hover:text-white transition-colors duration-300"
    >
        {children}
    </a>
);

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#A97C67] text-white/90">
            <div className="container mx-auto px-6 py-12">
                <div className="text-center">
                    <h2 className="text-2xl md:text-3xl font-semibold tracking-wide">Let's create something together.</h2>
                    <div className="mt-6 flex justify-center items-center space-x-6">
                        <SocialLink href="mailto:anneli.folkesson@gmail.com" ariaLabel="Email Anneli Dey">
                            <MailIcon className="w-7 h-7" />
                        </SocialLink>
                        <SocialLink href="https://www.linkedin.com/in/anneli-folkesson-dey" ariaLabel="Anneli Dey's LinkedIn Profile">
                            <LinkedInIcon className="w-7 h-7" />
                        </SocialLink>
                        <SocialLink href="https://figma.com/@annelidey" ariaLabel="Anneli Dey's Figma Community Profile">
                            <FigmaIcon className="w-7 h-7" />
                        </SocialLink>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-white/20 text-center text-sm text-white/70">
                    <p>&copy; {new Date().getFullYear()} Anneli Folkesson Dey. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;