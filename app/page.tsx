"use client"
import { useHooks } from "@/hooks/use-hooks";
import Link from "next/link";

export default function Home() {
  const { isDark, toggleTheme, activeSection, sectionsRef } = useHooks()

  return (
    <div className={`min-h-screen bg-background text-foreground relative ${isDark ? 'dark' : ''}`}>
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {["intro", "work", "projects", "connect"].map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${activeSection === section ? "bg-foreground" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
                }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={(el) => {
            sectionsRef.current[0] = el;
          }}
          className="min-h-screen flex items-center opacity-0"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">PORTFOLIO / 2025</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  Joshqin
                  <br />
                  <span className="text-muted-foreground">Alimboyev</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Full-Stack JS/TS developer crafting digital experiences with
                  <span className="text-foreground"> React</span>,<span className="text-foreground"> Next.js</span>, and
                  <span className="text-foreground"> modern web technologies</span>.
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Available for work
                  </div>
                  <div>Uzbekistan</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">CURRENTLY</div>
                <div className="space-y-2">
                  <div className="text-foreground">Full-Stack Developer</div>
                  <div className="text-muted-foreground">AstraDevs team</div>
                  <div className="text-xs text-muted-foreground">Sep 2024 — Present</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">LANGUAGES</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground">Uzbek</span>
                    <span className="text-muted-foreground">Native</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground">Russian</span>
                    <span className="text-muted-foreground">Fluent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground">English</span>
                    <span className="text-muted-foreground">B1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground">Japanese</span>
                    <span className="text-muted-foreground">N4</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">FOCUS</div>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Nest.js", "PostgreSQL"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="work"
          ref={(el) => {
            sectionsRef.current[1] = el;
          }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Experience & Education</h2>
              <div className="text-sm text-muted-foreground font-mono">2022 — 2025</div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  year: "2024",
                  role: "Full-Stack Developer",
                  company: "AstraDevs team",
                  description: "Developing full-stack applications and mentoring students in modern web technologies.",
                  tech: ["React", "Next.js", "Node.js", "PostreSQL"],
                  type: "work",
                },
                {
                  year: "2022",
                  role: "HTML/CSS Mentor",
                  company: "IT Center Khorezm",
                  description:
                    "Mentored students in HTML and CSS fundamentals for 4 months, helping them build strong foundation in web development.",
                  tech: ["HTML", "CSS", "JavaScript"],
                  type: "work",
                },
                {
                  year: "2023-2024",
                  role: "Full-Stack Development",
                  company: "Astrum IT-Academy",
                  description:
                    "Completed comprehensive full-stack development program covering modern web technologies and best practices.",
                  tech: ["React", "Next.js", "Node.js", "Databases"],
                  type: "education",
                },
                {
                  year: "2021-2023",
                  role: "IT Fundamentals",
                  company: "IT Center Khorezm",
                  description:
                    "Completed foundational IT program covering programming basics and web development fundamentals.",
                  tech: ["HTML", "CSS", "JavaScript"],
                  type: "education",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="lg:col-span-2">
                    <div className="text-xl sm:text-2xl font-light text-muted-foreground group-hover:text-foreground transition-colors duration-500">
                      {item.year}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{item.type}</div>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-medium">{item.role}</h3>
                      <div className="text-muted-foreground">{item.company}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed max-w-lg">{item.description}</p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end mt-2 lg:mt-0">
                    {item.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-muted-foreground rounded group-hover:border-muted-foreground/50 transition-colors duration-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8 pt-12 border-t border-border/50">
              <h3 className="text-2xl sm:text-3xl font-light">Technical Skills</h3>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <h4 className="text-sm text-muted-foreground font-mono uppercase tracking-wider">Frontend</h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "HTML",
                      "CSS",
                      "Sass",
                      "JavaScript",
                      "TypeScript",
                      "React",
                      "Next.js",
                      "Tailwindcss",
                      "ShadcnUI",
                      "HeroUI",
                      "Redux",
                    ].map((skill) => (
                      <span key={skill} className="px-3 py-1 text-xs border border-border rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm text-muted-foreground font-mono uppercase tracking-wider">
                    Backend & Database
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Node.js",
                      "Express.js",
                      "Nest.js",
                      "REST API",
                      "MongoDB",
                      "MySQL",
                      "PostgreSQL",
                      "Redis",
                      "Prisma",
                    ].map((skill) => (
                      <span key={skill} className="px-3 py-1 text-xs border border-border rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm text-muted-foreground font-mono uppercase tracking-wider">Tools & Others</h4>
                  <div className="flex flex-wrap gap-2">
                    {["Git", "GitHub", "Github Actions", "Docker", "Linux", "Figma"].map((skill) => (
                      <span key={skill} className="px-3 py-1 text-xs border border-border rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={(el) => {
            sectionsRef.current[2] = el;
          }}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">Featured Projects</h2>

            <div className="space-y-8 sm:space-y-12">
              {[
                {
                  title: "Opharm.uz",
                  subtitle: "Online Pharmacy Platform",
                  period: "June 2024 - August 2024",
                  description:
                    "Innovative online pharmacy specializing in providing users with convenient access to medicines at competitive prices. Features a simple interface optimized for both desktop and mobile devices with separate mobile version.",
                  tech: ["Next.js", "Express.js", "PostgreSQL", "Bot"],
                  status: "Live",
                },
                {
                  title: "Just Robotics",
                  subtitle: "Educational Center Platform",
                  period: "October 2024 - December 2024",
                  description:
                    "Educational center platform specializing in robotics, art, and English language education. Provides quality education with an individual approach, promoting the development of students' skills and talents.",
                  tech: ["Next.js", "TypeScript", "GoogleSheets", "Facebook Meta Pixel"],
                  status: "Live",
                },
                {
                  title: "Suvsoz",
                  subtitle: "Water System Management",
                  period: "February 2025 - April 2025",
                  description:
                    "Administrative panel and mobile application for managing water supply subscribers and their accounts. Allows users to top up balance via mobile app and administrators to manage tariffs, services and subscriber statuses.",
                  tech: ["Next.js", "Express.js", "Mobile App", "ATMOS (Payment system)"],
                  status: "Live",
                },
              ].map((project, index) => (
                <div
                  key={index}
                  className="group grid lg:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-500 hover:shadow-lg"
                >
                  <div className="lg:col-span-3 space-y-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${project.status === "Live" ? "bg-green-500" : "bg-yellow-500"}`}
                      ></div>
                      <span className="text-xs text-muted-foreground font-mono uppercase tracking-wider">
                        {project.status}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">{project.period}</div>
                  </div>

                  <div className="lg:col-span-9 space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-medium text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="text-muted-foreground">{project.subtitle}</div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                  </div>

                  <div className="lg:col-span-12 pt-4 border-t border-border/30 space-y-3">
                    <div className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Tech Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <div
                          key={tech}
                          className="px-3 py-2 text-xs bg-muted/30 text-foreground rounded-md border border-border/50 hover:bg-muted/50 hover:border-muted-foreground/30 transition-all duration-300 group-hover:bg-muted/40"
                        >
                          {tech}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="connect"
          ref={(el) => {
            sectionsRef.current[3] = el;
          }}
          className="py-20 sm:py-32 opacity-0">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Let's Connect</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Always interested in new opportunities, collaborations, and conversations about technology and
                  development.
                </p>

                <div className="space-y-4">
                  <Link
                    href="mailto:olimboevjoshqin@gmail.com"
                    className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">olimboevjoshqin@gmail.com</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>

                  <Link
                    href="tel:+998942351906"
                    className="group flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors duration-300"
                  >
                    <span className="text-base sm:text-lg">+998 (94) 235-19-06</span>
                    <svg
                      className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">ELSEWHERE</div>

              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: "GitHub", handle: "@daik1i-man", url: "https://github.com/daik1i-man/" },
                  { name: "LinkedIn", handle: "@daik1i-man", url: "https://linkedin.com/in/daik1i-man" },
                  { name: "Telegram", handle: "@daik1i_man", url: "https://t.me/daik1i_man" },
                  { name: "Email", handle: "olimboevjoshqin@gmail.com", url: "mailto:olimboevjoshqin@gmail.com" },
                ].map((social) => (
                  <Link
                    key={social.name}
                    href={social.url}
                    className="group p-5 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-300 hover:shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                        {social.name}
                      </div>
                      <div className="text-sm text-muted-foreground break-all">{social.handle}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Joshqin Alimboyev. All rights reserved.
              </div>
              <div className="text-xs text-muted-foreground">Built with Next.js and Tailwind CSS</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414 0zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
