import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-blue-500/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
              {/* Fallback avatar if no image */}
              <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                <span className="text-6xl">👨‍💻</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">Who am I?</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I am a passionate Full Stack Developer with a strong foundation in modern web technologies. I love building intuitive, performant, and beautifully designed applications that solve real-world problems.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              My background is in Software Development, where I've honed my skills in both frontend and backend development. I enjoy tackling complex challenges and continuously learning new tools and frameworks.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Currently, I'm diving deeper into Web Animation, Component-Based Architecture, and Web Performance Optimization to create seamless user experiences.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
