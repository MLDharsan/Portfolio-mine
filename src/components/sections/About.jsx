import React, { useState } from 'react';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants';
import { SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiMongodb } from "react-icons/si";
import { Download, Code2, Sparkles } from 'lucide-react';
import Fadein from '../animations/Fadein';


const About = () => {

    const skills = [
        { name: "React.js", icon:SiReact, color: '#61DAFB'},
        { name: "Next.js", icon:SiNextdotjs, color: '#000000'},
        { name: "TypeScript", icon:Code2, color: '#3178C6'},
        { name: "Tailwind CSS", icon:SiTailwindcss, color: '#068604'},
        { name: "Node.js", icon:SiNodedotjs, color: '#339933'},
        { name: "MongoDB", icon:SiMongodb, color: '#47A248'},
    ];

  return <section id="about" className="relative min-h-screen flex items-center bg-black">
    <RadialGradientBackground variant="about" />
    
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="cl">
                <div className="cl">
                    <Fadein delay={60}>
                        <div className="cl">
                            <Code className="" />
                            <span className=''>
                                FUll-Stack Developer
                            </span>
                            <Sparkles className='' />
                        </div>
                    </Fadein>

                    <Fadein delay={100}>
                        <h2 className="text-3xl md:text-4xl font-normal text-white mb-6 leading-tight">
                            Crafting Digital Experience That Matter
                        </h2>
                    </Fadein>
                    <Fadein delay={200}>
                        <div className=''>
                            {PERSONAL_INFO.about}
                        </div>
                    </Fadein>
                </div>
            </div>
}

export default About