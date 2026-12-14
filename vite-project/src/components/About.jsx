import { motion } from "framer-motion";
import { FaBuilding, FaCode, FaGlobe } from "react-icons/fa";
import TiltCard from "./TiltCard";

const About = () => {
  const experiences = [
    {
      id: 1,
      empId: "VT/FSD/2025-01",
      role: "Full Stack Developer Intern",
      company: "Visafu Technologies",
      period: "May 2025 – July 2025",
      type: "Hybrid",
      location: "Hybrid",
      icon: FaBuilding,
      achievements: [
        "Developed end-to-end features for an internal asset management system using the MERN stack.",
        "Created modular and responsive React.js components for dashboards and tracking interfaces.",
        "Designed and integrated RESTful APIs with Node.js and Express.js for asset movement tracking.",
        "Implemented scalable database schemas with MongoDB and Mongoose.",
        "Styled UI with Tailwind CSS, ensuring responsiveness and consistent dark/light mode support.",
        "Collaborated with cross-functional teams in Agile sprints, using Git and GitHub for version control.",
      ]
    },
    {
      id: 2,
      empId: "SF/FSD/2025-02",
      role: "Freelance Full Stack Developer",
      company: "Signature Factor",
      period: "August 2025",
      type: "Remote",
      location: "Remote",
      icon: FaGlobe,
      achievements: [
        "Developed a full-stack e-commerce platform (sfgifts.in) using Next.js App Router.",
        "Integrated Clerk authentication with secure role-based admin access, ensuring protected features.",
        "Implemented PostgreSQL (Neon) with Prisma ORM, reducing query errors by 30%.",
        "Optimized application load speed by 25% through code splitting and caching strategies.",
        "Collaborated with two developers to deliver modular UI and category/product features, cutting dev time by 20%.",
      ]
    }
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 text-black py-12">
      <motion.h2
        className="text-5xl sm:text-6xl font-black tracking-tighter uppercase text-black mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Work Experience
      </motion.h2>
      <motion.p
        className="text-gray-600 text-sm tracking-widest uppercase font-semibold mb-12"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        Professional Journey & Roles
      </motion.p>

      {/* Static Timeline */}
      <div className="relative">
        {/* Timeline vertical line */}
        <div className="absolute left-3 top-6 bottom-6 w-[2px] bg-gray-200" />

        <div className="space-y-10">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative flex items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 * index, duration: 0.6, ease: "easeOut" }}
            >
              {/* Timeline dot */}
              <div className="absolute left-3 top-6 -translate-x-1/2 z-10">
                <motion.div
                  className="w-3.5 h-3.5 rounded-full bg-white border-[3px] border-black shadow-sm"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.2 + 0.2 * index, type: "spring", stiffness: 200 }}
                />
                {/* Connecting line from dot to card */}
                <div className="absolute left-[50%] top-6 w-[2px] h-6 bg-gray-200 -translate-x-1/2" />
              </div>

              {/* ID Card */}
              <div className="ml-8 w-full max-w-2xl">
                <TiltCard
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 relative"
                  maxTilt={6}
                >
                  {/* ID Card Header Strip */}
                  <div className="bg-black text-white px-5 py-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/10">
                          <exp.icon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white tracking-wide">{exp.company}</p>
                          <p className="text-[9px] font-mono text-white/50 tracking-wider uppercase">{exp.empId}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-medium uppercase tracking-wider bg-white/10 text-white/90 border border-white/10">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* ID Card Body */}
                  <div className="p-5 pt-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                      <h3 className="text-base font-bold text-black">{exp.role}</h3>
                      <span className="text-xs font-medium text-gray-500">{exp.period}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                      <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Location:</span>
                      <span className="font-medium text-gray-700">{exp.location}</span>
                    </div>

                    {/* Achievements - staggered animation */}
                    <ul className="space-y-2 text-xs text-gray-600 mb-4 border-t border-gray-100 pt-3">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          className="flex items-start gap-2 leading-relaxed"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ delay: 0.1 * i + 0.2, duration: 0.4 }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-black mt-1.5 flex-shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* ID Card Footer Barcode */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-[9px] text-gray-400 font-mono">
                      <span className="tracking-[0.2em]">SHUBHAM KUMAR • PORTFOLIO</span>
                      <div className="flex gap-[2px] h-4 items-end">
                        {[4, 8, 3, 7, 5, 8, 4, 6, 8, 3, 7, 5].map((h, i) => (
                          <span
                            key={i}
                            className="w-[1.5px] bg-black"
                            style={{ height: `${h * 2}px` }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;