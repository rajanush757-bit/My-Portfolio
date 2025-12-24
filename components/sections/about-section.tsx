"use client";

import Image from "next/image";
import { motion } from "@/components/ui/motion";
import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck } from "lucide-react";

const skills = [
  {
    name: "Mobile Applications Testing",
    logo: "public/assets/images/mobiletesting.svg",
    description: "Ensuring bug-free mobile experiences",
  },
  {
    name: "Web App Testing",
    logo: "assets/images/Web App Testing-logo.png",
    description: "Comprehensive web app testing",
  },
  {
    name: "API Testing",
    logo: "assets/images/API Testing-logo.png",
    description: "Verifying communication between systems",
  },
  {
    name: "Performance Testing",
    logo: "assets/images/Performance Testing-logo.png",
    description: "Ensuring speed, scalability, and stability",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-secondary/30 dark:bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">Who I Am</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Results-driven and highly motivated Quality Analyst with over two years of hands-on experience in manual software testing across web and mobile applications. Leveraging a solid foundation in Computer Science and strong problem-solving skills, I am committed to delivering high-quality software solutions that meet rigorous standards.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My core expertise lies in executing comprehensive test strategies within the SDLC and STLC frameworks. I am proficient in a wide spectrum of manual testing techniques, including Functional, Black Box, UI/UX, Accessibility, and API testing, ensuring smooth and compliant user experiences. In previous roles, I have successfully contributed to high-stakes projects for major clients in banking and domain-specific sectors like LMS.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
I have a proven track record of developing and maintaining detailed test cases and documentation to ensure comprehensive test coverage. I excel in identifying, documenting, and tracking bugs using tools like JIRA, Spotter, and Excel, ensuring timely resolution by collaborating effectively with cross-functional development teams. I am accustomed to adapting quickly to new requirements and consistently meeting tight project deadlines.            </p>
            <div className="pt-4">
              <ul className="space-y-2">
                {[
                  "Functional Testing",
                  "API Validation",
                  "UI/UX Testing",
                  "Performance Testing",
                  "Bug Reporting & Tracking",
                  "Test Case Development",
                  "STLC/SDLC Processes"
                ].map((item) => (
                  <li key={item} className="flex items-center">
                    <BadgeCheck className="h-5 w-5 text-primary mr-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl font-bold"
            >
              My Skills
            </motion.h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card className="h-full overflow-hidden">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <div className="w-16 h-16 relative mb-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                          {skill.name === "Mobile Applications Testing" && (
                            <svg
                              className="w-8 h-8 text-primary"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47.365V24l10.22-10.215L18.857 8.5l-4.53 2.572z" />
                            </svg>
                          )}
                          {skill.name === "Web App Testing" && (
                            <svg
                              className="w-8 h-8 text-primary"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M21.984 16.348c.056-.112.056-.224.112-.336 1.346-5.272-1.851-11.44-7.347-14.693 2.412 3.253 3.365 7.122 2.524 10.599-.056.28-.168.505-.28.785-.112-.056-.224-.112-.336-.168a7.043 7.043 0 0 1-.54-.336 9.881 9.881 0 0 1-.392-.336l.112.392c-5.272-2.412-10.04-7.122-10.04-7.122-.392.112 3.925 5.932 8.47 8.232-.224.112-.448.28-.672.392a9.55 9.55 0 0 1-2.972 1.122 8.78 8.78 0 0 1-3.813-.392c-.448-.168-.896-.336-1.288-.56.392.673.84 1.288 1.346 1.96a11.69 11.69 0 0 0 2.58 2.252c1.96 1.346 4.148 1.794 6.496 1.4-.28.392-.672.672-1.008 1.008-1.625 1.291-3.533 2.02-5.497 2.244a10.91 10.91 0 0 1-4.258-.336c1.625 1.904 3.644 3.309 5.887 4.09a15.53 15.53 0 0 0 8.246.392h.336c-.392.505-.84.952-1.4 1.4-1.625 1.174-3.477 2.128-5.44 2.748-1.064.336-2.188.336-3.365.392.336.112.672.224 1.064.336.952.336 1.96.56 2.972.728 1.625.28 3.309.224 4.933-.168 5.272-1.4 10.04-5.768 11.946-11.946z" />
                            </svg>
                          )}
                          {skill.name === "API Testing" && (
                            <svg
                              className="w-8 h-8 text-primary"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M1.3 24l11.3-11.5L24 24zM0 0h12L0 12.5zm13.4 0L0 14v10l12-12L24 0z" />
                            </svg>
                          )}
                          {skill.name === "Performance Testing" && (
                            <svg
                              className="w-8 h-8 text-primary"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.93.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0 0 .07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0 0 .553.457 3.393.639" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <h4 className="text-lg font-semibold mb-1">
                        {skill.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {skill.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
