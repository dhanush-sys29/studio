import { GraduationCap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const educationData = [
  {
    institution: "Sri Indu Institute Of Engineering and Technology",
    degree: "Bachelor of Technology, Computer Science",
    years: "2021 - 2025",
    details: "Currently pursuing a B.Tech degree with a focus on software engineering principles, data structures, and algorithms.",
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermediate Education (MPC)",
    years: "2019 - 2021",
    details: "Completed higher secondary education with a focus on Mathematics, Physics, and Chemistry, building a strong analytical foundation.",
  },
  {
    institution: "Johnson Grammar School",
    degree: "Secondary School Certificate (SSC)",
    years: "Until 2019",
    details: "Completed secondary schooling, developing foundational knowledge across a broad range of subjects.",
  },
];

export default function Education() {
  return (
    <section id="education" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Education</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My academic journey and the institutions that have shaped my knowledge.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:gap-12 mt-12">
          {educationData.map((edu, index) => (
            <Card key={index} className="transition-all hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="grid items-start gap-4 space-y-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <GraduationCap className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold">{edu.institution}</CardTitle>
                      <CardDescription>{edu.degree}</CardDescription>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{edu.details}</p>
                <p className="text-sm font-medium mt-2">{edu.years}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
