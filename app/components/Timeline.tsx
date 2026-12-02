import { ReactNode } from 'react';
import { FiBookOpen, FiBriefcase } from 'react-icons/fi';
import SectionHeader from './ui/SectionHeader';

interface TimelineItemProps {
  icon: ReactNode;
  date: string;
  title: string;
  sub: string;
  desc: string;
}

const TimelineItem = ({ icon, date, title, sub, desc }: TimelineItemProps) => (
  <div className="relative mb-12 last:mb-0">
    <div className="absolute -left-[51px] top-0 w-10 h-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm z-10 text-lg">
      {icon}
    </div>
    <div className="bg-white p-6 shadow-sm border border-gray-100">
      <span className="text-primary font-bold text-xs uppercase tracking-widest">{date}</span>
      <h3 className="text-lg font-bold text-black mt-2">{title} <span className="text-gray-400 font-normal"> - {sub}</span></h3>
      <p className="text-sm text-gray-500 mt-4 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export function Education() {
  return (
    <section id="education" className="py-24 px-6 sm:px-12 md:px-16 lg:px-24 bg-[#f2f3f7]">
      <div className="max-w-6xl">
        <SectionHeader subtitle="Knowledge" title="Education" />
        <div className="border-l-2 border-primary ml-4 pl-8 space-y-12">
          <TimelineItem 
            icon={<FiBookOpen className="bg-primary text-white"/>} 
            date="2022 - 2026" 
            title="Bachelor of Computer Science" 
            sub="Abbottabad University Of Science & Technology (AUST)" 
            desc="Focused on core computer science principles, software architecture, and artificial intelligence." 
          />
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-6xl">
        <SectionHeader subtitle="Career" title="Professional Experience" />
        <div className="border-l-2 border-red-500 ml-4 pl-8 space-y-12">
          <TimelineItem 
            icon={<FiBriefcase className="bg-purple-600 text-white"/>} 
            date="Aug. 2025 – Jan. 2026" 
            title="Web Development Intern" 
            sub="Nexelix" 
            desc="Built responsive web interfaces and contributed to the development of web applications using modern frontend technologies. Assisted with component implementation, API integration, and application functionality while following practical development workflows. Collaborated with the development team to test features and improve the overall user experience." 
          />
          <TimelineItem 
            icon={<FiBriefcase className="bg-yellow-600 text-white"/>} 
            date="Mar. 2026 – Apr. 2026" 
            title="Technical Mentor / Instructor" 
            sub="Digital Dreams Academy & Software House" 
            desc="Mentored interns in web development and programming. Guided students through practical coding projects and technical problem-solving. Conducted hands-on sessions and provided code reviews and technical support." 
          />
          <TimelineItem 
            icon={<FiBriefcase className="bg-red-500 text-white"/>} 
            date="Apr. 2026 – May 2026" 
            title="AI/ML Engineering Intern" 
            sub="DevelopersHub Corporation · Remote" 
            desc="Worked on Machine Learning, Deep Learning, and Data Analysis projects. Applied data preprocessing, model training, and evaluation techniques. Contributed to AI/ML solutions and technical workflows. Recognized with the Best Intern Award (DHC-471) for outstanding skills and significant contributions throughout the program." 
          />
          <TimelineItem 
            icon={<FiBriefcase className="bg-blue-600 text-white"/>} 
            date="Jun. 2026 – Jul. 2026" 
            title="Full Stack Web Developer & Technical Mentor" 
            sub="Nexelix, Havelian, Pakistan" 
            desc="Worked on both frontend and backend development of web applications, building responsive interfaces and implementing backend functionality. Contributed to application features across the full development stack while applying practical coding and debugging practices. Alongside development work, trained and mentored interns in frontend development, teaching practical frontend concepts and coding practices. Guided interns through development tasks, reviewed their work, and provided technical support throughout implementation." 
          />
        </div>
      </div>
    </section>
  );
}
