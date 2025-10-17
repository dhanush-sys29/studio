import { Briefcase } from "lucide-react";

const experienceData = [
  {
    role: "Machine Learning Engineer (Intern)",
    company: "AI Innovations Ltd.",
    period: "Spring 2024",
    description: "Developed and deployed machine learning models for predictive analytics. Worked with TensorFlow and PyTorch to build and train neural networks, and contributed to the development of a recommendation engine.",
  },
  {
    role: "Frontend Development Intern",
    company: "Tech Solutions Inc.",
    period: "Summer 2023",
    description: "Developed and maintained user interfaces for client-facing web applications using React and TypeScript. Collaborated with designers and back-end developers to implement new features and improve application performance.",
  },
  {
    role: "Web Development Volunteer",
    company: "Code for Community",
    period: "2023 - Present",
    description: "Volunteered to build and manage a new website for a local non-profit organization. Utilized Next.js and Tailwind CSS to create a responsive and accessible online presence, helping them reach a wider audience.",
  },
  {
    role: "Personal Projects",
    company: "Independent",
    period: "Ongoing",
    description: "Actively working on various personal projects to explore new technologies like GraphQL, Docker, and CI/CD pipelines. These projects range from full-stack web apps to utility scripts.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Experience</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A timeline of my professional and volunteer work.
            </p>
          </div>
        </div>
        
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border"></div>
          {experienceData.map((exp, index) => (
            <div key={index} className="relative mb-12">
              <div className="flex items-center">
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  {index % 2 !== 0 && (
                    <div className="bg-background p-6 rounded-lg shadow-md border">
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="font-semibold text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                      <p className="text-sm">{exp.description}</p>
                    </div>
                  )}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 z-10">
                  <div className="bg-primary text-primary-foreground rounded-full p-3 border-4 border-background">
                    <Briefcase className="h-6 w-6" />
                  </div>
                </div>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8 text-left' : 'pr-8 text-right'}`}>
                  {index % 2 === 0 && (
                    <div className="bg-background p-6 rounded-lg shadow-md border">
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <p className="font-semibold text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mb-2">{exp.period}</p>
                      <p className="text-sm">{exp.description}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
