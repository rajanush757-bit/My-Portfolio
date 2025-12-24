"use client";

import { Button } from "@/components/ui/button";
import { motion } from "@/components/ui/motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      {/* <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05]" /> */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 pt-40 md:pt-32">
        <div className="flex flex-col items-start space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-3"
          >
            <h2 className="text-xl md:text-2xl font-medium text-primary">
              Hello, I&apos;m
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
              Anush Raj
            </h1>
            <p className="text-xl md:text-2xl font-medium text-muted-foreground">
              Detail-Oriented QA Analyst | API, Performance, Functional & UI/UX Testing
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl text-lg text-muted-foreground"
          >
             Experienced Quality Analyst specializing in manual testing for web and mobile applications. I ensure reliable software through rigorous functional, UI/UX, and regression testing with 99% accuracy. </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <Button asChild size="lg">
              <Link href="#contact">Contact Me</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#projects">View Projects</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex items-center space-x-6 mt-8"
          >
            <a
              href="https://github.com/anushraj544"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <Link
              href="https://www.linkedin.com/in/anush-raj-84342b1a8/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link
              href="mailto:anushraj544@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Link href="#about" aria-label="Scroll to About section">
            <ArrowDown className="h-6 w-6 text-muted-foreground" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
