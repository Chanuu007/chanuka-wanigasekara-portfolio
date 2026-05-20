import { Code2, Lightbulb, Rocket, Users, Brain, RefreshCw } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing clean, maintainable, and scalable code that is easy to understand and extend.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Building optimized applications that deliver fast and smooth user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working effectively with teams to transform ideas into real-world solutions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring modern technologies and creative approaches to solve problems.",
  },
  {
    icon: Brain,
    title: "Problem-Solving",
    description:
      "Breaking down complex challenges into simple, efficient solutions.",
  },
  {
    icon: RefreshCw,
    title: "Adaptability",
    description:
      "Quickly adapting to new technologies, tools, and changing requirements.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Engineering intelligent solutions,
              <span className="font-serif italic font-normal text-white">
                {" "}
                for the future of technology.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a motivated Software Engineering professional with 
                hands-on industry experience in designing and developing 
                real-world software solutions, and I am currently pursuing 
                a BSc (Hons) in Computer Science with Artificial Intelligence 
                (Coventry University, UK).
              </p>
              <p>
                Previously, I worked as an Associate Software Developer at Introps IT, 
                where I contributed to multiple enterprise-level projects across domains 
                such as dropshipping systems, food industry solutions, healthcare platforms, 
                e-commerce, and POS applications. My role involved backend development using 
                PHP (Laravel, CodeIgniter) and .NET, frontend development with Angular, React, 
                JavaScript, HTML, and CSS, and working extensively with MySQL databases to build 
                reliable, scalable systems
              </p>
              <p>
                Earlier in my career, I served as an Instructor / Program Analyst at NIBM Kandy, 
                conducting lectures and practical sessions in programming, web development, and 
                databases, while also managing IT labs and providing technical support. This 
                experience strengthened my ability to communicate complex technical concepts and 
                collaborate effectively in team-driven environments.
              </p>
              <p>
                With a strong foundation in software engineering and a growing interest in artificial 
                intelligence, machine learning, and data-driven systems, I am passionate about 
                continuous learning and applying technology to create meaningful, innovative solutions.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Combining software engineering expertise with a growing passion for AI to build intelligent and impactful digital solutions."
              </p>
            </div>
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
