import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaEye, FaTimes } from "react-icons/fa";

const projects = [
  {
    category: "Moment",
    title: "Capture the Moment — Your story, your way",
    src: "/images/moment.gif",
    description: "Moment Journal is a personal journaling web app designed to help users capture, organize, and reflect on daily thoughts.",
    technologies: "Next.js, PostgreSQL, Clerk, Arcjet.js",
    github: "https://github.com/shubhamsamA/moment",
    website: "https://moment-2l9n.vercel.app/",
    content: (
        <div className="p-8 text-black">
          <h2 className="text-3xl font-bold mb-4">Capture, Reflect, Grow</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>Moment Journal</strong> is a personal journaling web app designed to help users capture, organize, and reflect on their daily thoughts and moments. With a clean, intuitive interface, it allows users to write entries, tag moods, and revisit past memories.
          </p>
          <img src="/images/start.png" alt="Moment Journal Entry View" className="w-full rounded-lg mb-6" />
          <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6">
            <li>Seamlessly capture daily thoughts, emotions, and reflections.</li>
            <li>Tag moods and track emotional patterns.</li>
            <li>Secure user sign-in with Clerk.</li>
          </ul>
          <div className="flex gap-3 border-t border-gray-100 pt-6">
            <a href="https://github.com/shubhamsamA/moment" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
              <FaGithub className="h-4 w-4" /> <span>View Code</span>
            </a>
            <a href="https://moment-2l9n.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
              <FaEye className="h-4 w-4" /> <span>Live Demo</span>
            </a>
          </div>
        </div>
      ),
  },
  {
    category: "MentR2B",
    title: "AI Career Coach",
    src: "/images/mentr2b.gif",
    description: "MentR2B AI Career Coach is a web platform designed to enhance career preparation using Generative AI.",
    technologies: "Next.js, JavaScript, Tailwind CSS, AI APIs",
    github: "https://github.com/shubhamsamA/mentr2b",
    website: "https://mentr2b.vercel.app/",
    content: (
        <div className="p-8 text-black">
          <h2 className="text-3xl font-bold mb-4">🎓 MentR2B AI Career Coach</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>MentR2B AI Career Coach</strong> is a web platform designed to enhance career preparation using Generative AI. It integrates speech-to-text and real-time feedback analysis to help users improve interview skills, resume quality, and overall job application readiness.
          </p>
          <img src="/images/mentrb1.png" alt="MentR2B AI Career Coach" className="w-full rounded-lg mb-6" />
          <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6">
            <li>AI-powered platform for personalized quizzes and mock interviews.</li>
            <li>Feedback analysis to improve user engagement by 30%.</li>
            <li>AI-driven resume optimization.</li>
          </ul>
          <div className="flex gap-3 border-t border-gray-100 pt-6">
            <a href="https://github.com/shubhamsamA/mentr2b" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
              <FaGithub className="h-4 w-4" /> <span>View Code</span>
            </a>
            <a href="https://mentr2b.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
              <FaEye className="h-4 w-4" /> <span>Live Demo</span>
            </a>
          </div>
        </div>
      ),
  },
  {
    category: "PeaceinMe",
    title: "AI Mental Health Assistant",
    src: "/images/MH.gif",
    description: "AI Mental Health Assistant is an advanced web application designed to provide mental health support through Generative AI.",
    technologies: "React.js, Node.js, MongoDB, Gemini API",
    github: "https://github.com/shubhamsamA/mentalchatbot",
    website: "",
    content: (
        <div className="p-8 text-black">
          <h2 className="text-3xl font-bold mb-4">AI Mental Health Assistant</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The <strong>AI Mental Health Assistant</strong> is an advanced web application designed to provide mental health support through <strong>Generative AI</strong>. It leverages <strong>NLP</strong> and AI-driven chatbots to offer real-time emotional support.
          </p>
          <img src="/images/dd.png" alt="AI Mental Health Assistant" className="w-full rounded-lg mb-6" />
          <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside text-gray-700 mb-6">
            <li>AI-powered chatbot for emotional well-being support.</li>
            <li>Personalized mental health guidance.</li>
            <li>24/7 availability for anytime assistance.</li>
          </ul>
          <div className="flex gap-3 border-t border-gray-100 pt-6">
            <a href="https://github.com/shubhamsamA/mentalchatbot" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
              <FaGithub className="h-4 w-4" /> <span>View Code</span>
            </a>
          </div>
        </div>
      ),
  },
];

const ProjectModal = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
      >
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200">
          <FaTimes />
        </button>
        {project.content}
      </motion.div>
    </div>
  );
};

export default function AppleCardsCarouselDemo() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="py-24 px-6 sm:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl sm:text-6xl font-black tracking-tighter mb-20 uppercase text-black text-center">
          My Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className="bg-white border border-gray-200 rounded-3xl overflow-hidden cursor-pointer hover:border-black hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <div className="relative h-60 overflow-hidden">
                <img src={project.src} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.category}</h3>
                <p className="text-sm text-gray-600 mb-4">{project.description}</p>
                <div className="flex gap-3 border-t border-gray-100 pt-6">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
                      <FaGithub className="h-4 w-4" /> <span>View Code</span>
                    </a>
                  )}
                  {project.website && (
                    <a href={project.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-800 hover:text-black transition-colors">
                      <FaEye className="h-4 w-4" /> <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}
