"use client";

import { motion } from "@/components/ui/motion";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, MapPin, Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Quality Analyst",
    company: "Orangemantra Technologies",
    duration: "2025 - Present",
    location: "Gurugram, HR",
    description: [
      "Contributing to high-quality software delivery for major clients like EarlyShuttle,DoneNDusted and Eicher Motors. ",
      "Conduct Functionality, Black Box, and UI/UX Testing to ensure smooth user experiences and compliance with standards.",
      "Perform API testing to validate all API responses. ",
      "Identify, document, and track defects using JIRA, collaborating with cross-functional teams to ensure timely resolution.",
      "Develop and maintain test cases and documentation for comprehensive test coverage.",
    ],
  },
  {
    title: "Quality Analyst",
    company: "NIIT Limited",
    duration: "2024 - 2025",
    location: "Gurugram, HR",
    description: [
      " Contributing to high-quality software delivery for major clients like Wells Fargo Bank and Reco.",
      "Executed comprehensive manual testing strategies, including Functional, Regression, and UAT testing, ensuring robust application performance.",
      "Collaborated closely with cross-functional teams to identify, document, and resolve defects using JIRA, enhancing overall product quality.",
      "Conduct Functionality, Accessibility, LMS, Black Box, and UX Testing to ensure smooth user experiences and compliance with standards.",
      "Developed and maintained detailed test cases and documentation to ensure comprehensive test coverage.",
      "Collaborate with cross-functional teams to align with client requirements and project goals."
    ],
  },
  {
    title: "Associate Quality Analyst",
    company: "GlobalLogic Technologies Limited",
    duration: "2023 - 2024",
    location: "Gurugram, HR",
    description: [
      "Conducted manual testing on Web application projects to ensure data accuracy and integrity.",
      "Created and executed test cases for validating data workflows and processes.",
      "Identified, documented, and tracked defects, collaborating with the team to resolve issues. ",
      "Participated in requirement analysis and review meetings to understand project needs.",
      "Utilized tools like JIRA and Excel for effective bug tracking and reporting.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <div className="h-1 w-20 bg-primary mx-auto"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey in mobile development, where I&apos;ve had the opportunity to work with diverse teams and technologies.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border" />

          {/* Experience Cards */}
          <div className="space-y-12 relative">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`md:flex ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } items-center`}
              >
                <div className={`md:w-1/2`}>
                  <Card className="overflow-hidden">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold">{experience.title}</h3>
                      <div className="flex items-center justify-start mt-2 mb-4 text-muted-foreground space-x-4">
                        <div className="flex items-center">
                          <Briefcase className="h-4 w-4 mr-1" />
                          <span>{experience.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-start mb-4 text-muted-foreground space-x-4">
                        <div className="flex items-center">
                          <CalendarDays className="h-4 w-4 mr-1" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{experience.location}</span>
                        </div>
                      </div>
                      <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                        {experience.description.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex items-center justify-center">
                  <div className="h-5 w-5 rounded-full bg-primary border-4 border-background relative z-10"></div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}