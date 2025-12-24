"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { motion } from "@/components/ui/motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "WoCo 2.0",
    description: "WoCo 2.0, an HR app with attendance tracking, leave management, team calendars, and celebration features.",
    image: "image/woco.png",
    technologies: ["Web App Testing", "Firebase", "REST API", "Charts", "Google Maps", "Animations"],
    githubUrl: "#",
    liveUrl: "https://play.google.com/store/apps/details?id=in.co.woco&hl=en_IN&pli=1",
  },
  {
    id: 2,
    title: "WoCo KIOSK",
    description: "WoCo Kiosk, a face recognition attendance app with real-time authentication and multi-device scalability.",
    image: "image/woco_kiosk.png",
    technologies: ["Mobile Applications Testing", "AWS", "sqflite", "Face Recognition"],
    githubUrl: "#",
    liveUrl: "https://play.google.com/store/apps/details?id=in.co.woco.kioskapp&hl=en_IN",
  },
  {
    id: 3,
    title: "ThePetNest Customer",
    description: "ThePetNest, a cross-platform app for pet grooming and veterinary services with real-time booking.",
    image: "image/petnest_customer.png",
    technologies: ["Mobile Applications Testing", "BLoC", "Realtime Database", "Firebase Crashlytics"],
    githubUrl: "#",
    liveUrl: "https://play.google.com/store/apps/details?id=com.thepetnest.customer&hl=en_IN",
  },
  {
    id: 4,
    title: "ThePetNest Partner",
    description: " ThePetNest Partner app to manage bookings, track service status, and handle real-time updates for pet service providers.",
    image: "image/petnest_partner.png",
    technologies: ["Mobile Applications Testing", "Getx", "Firebase", "FCM"],
    githubUrl: "#",
    liveUrl: "https://play.google.com/store/apps/details?id=com.thepetnest.partner&hl=en_IN",
  },
  // {
  //   id: 5,
  //   title: "ShopSmart",
  //   description: "E-commerce mobile application with product browsing, cart management, and secure payment processing.",
  //   image: "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   technologies: ["API Testing", "MVVM", "Retrofit", "Room"],
  //   githubUrl: "#",
  //   liveUrl: "#",
  // },
  // {
  //   id: 6,
  //   title: "WeatherNow",
  //   description: "Real-time weather forecasting app with location-based updates and interactive weather maps.",
  //   image: "https://images.pexels.com/photos/2448749/pexels-photo-2448749.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  //   technologies: ["Web App Testing", "UIKit", "WeatherAPI", "MapKit"],
  //   githubUrl: "#",
  //   liveUrl: "#",
  // },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-secondary/30 dark:bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <div className="h-1 w-20 bg-primary mx-auto"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent mobile development projects, spanning across various industries and technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col overflow-hidden">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <CardContent className="flex-grow p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="p-6 pt-0 flex justify-between">
                  {/* <Button asChild variant="outline" size="sm">
                    <Link href={project.githubUrl}>
                      <Github className="h-4 w-4 mr-2" /> Code
                    </Link>
                  </Button> */}
                  <Button asChild size="sm">
                    <Link href={project.liveUrl} target="_blank">
                      <ExternalLink className="h-4 w-4 mr-2" /> App
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}