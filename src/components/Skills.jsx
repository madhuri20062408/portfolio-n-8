import { motion } from 'framer-motion';

const skills = [
  { name: 'HTML5', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { name: 'CSS3', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { name: 'JavaScript', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  { name: 'React', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  { name: 'Next.js', color: 'bg-white/10 text-white border-white/20' },
  { name: 'Tailwind CSS', color: 'bg-teal-500/20 text-teal-400 border-teal-500/30' },
  { name: 'Framer Motion', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  { name: 'Git', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { name: 'Node.js', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { name: 'Python', color: 'bg-blue-600/20 text-blue-400 border-blue-600/30' },
  { name: 'Vite', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { name: 'Figma', color: 'bg-pink-600/20 text-pink-400 border-pink-600/30' },
];

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="skills" className="py-20 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl border flex items-center gap-3 backdrop-blur-sm shadow-lg transition-colors cursor-pointer ${skill.color}`}
            >
              <span className="font-medium text-lg">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
