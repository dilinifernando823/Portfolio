"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { animate, motion, useMotionValue, useSpring, useTransform, type Transition } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  careerInterests,
  certifications,
  education,
  navItems,
  projects,
  skillGroups,
  stats
} from "@/data/portfolio";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const sectionTransition: Transition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

function SectionHeader({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={fadeUp}
      transition={sectionTransition}
      className="mx-auto mb-10 max-w-3xl text-center"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-normal text-white sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-slate-400">{description}</p> : null}
    </motion.div>
  );
}

function MagneticButton({
  children,
  className,
  href,
  download
}: {
  children: React.ReactNode;
  className?: string;
  href: string;
  download?: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 15 });
  const springY = useSpring(y, { stiffness: 180, damping: 15 });

  return (
    <motion.a
      href={href}
      download={download}
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left - rect.width / 2) * 0.18);
        y.set((event.clientY - rect.top - rect.height / 2) * 0.18);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all",
        className
      )}
    >
      {children}
    </motion.a>
  );
}

function AnimatedCounter({ value, suffix, display }: { value: number; suffix: string; display?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [shown, setShown] = useState("0");

  useEffect(() => rounded.on("change", (latest) => setShown(String(latest))), [rounded]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      onViewportEnter={() => animate(count, value, { duration: 1.2, ease: "easeOut" })}
      transition={{ duration: 1.2 }}
      className="text-3xl font-semibold text-white sm:text-4xl"
    >
      {display ?? shown}
      {!display ? suffix : null}
    </motion.span>
  );
}

function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <motion.div
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B0F19]"
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-5 size-12 rounded-full border border-cyan-300/20 border-t-cyan-300"
        />
        <p className="font-mono text-sm text-slate-400">Initializing portfolio experience...</p>
      </div>
    </motion.div>
  );
}

function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return <motion.div className="cursor-glow" style={{ left: x, top: y }} />;
}
const skillPercentages: Record<string, number> = {
  // Frontend
  HTML5: 95,
  CSS3: 86,
  JavaScript: 70,
  React: 60,
  "Next.js": 60,
  "Tailwind CSS": 87,

  // Backend
  Java: 77,
  Python: 54,
  ".NET": 40,
  R: 50,

  // Database
  MySQL: 84,
  "SQL Server": 91,

  // Tools & Platforms
  GitHub: 81,
  Figma: 70,
  "VS Code": 87,
  "IntelliJ IDEA": 84,
  "Jupyter Notebook": 81,
  Canva: 90,
};
export default function Home() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [filter, setFilter] = useState("All");
  const [contactStatus, setContactStatus] = useState("Send Message");
  const [contactError, setContactError] = useState("");

  const filters = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const filteredProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const subject = String(form.get("subject") ?? "Portfolio Contact").trim();
    const message = String(form.get("message") ?? "").trim();

    setContactError("");
    setContactStatus("Sending...");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {
      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name,
            from_name: name,
            email,
            from_email: email,
            reply_to: email,
            subject,
            title: subject,
            message
          },
          { publicKey }
        );

        setContactStatus("Message Sent");
        formElement.reset();
        return;
      }

      const fallbackSubject = encodeURIComponent(`Portfolio contact from ${name}`);
      const fallbackBody = encodeURIComponent(`${message}\n\nFrom: ${email}`);
      window.location.href = `mailto:dilinifernando0823@gmail.com?subject=${fallbackSubject}&body=${fallbackBody}`;
      setContactStatus("Opening Email");
    } catch (error) {
      const emailError =
        error && typeof error === "object" && "text" in error
          ? String((error as { text?: unknown }).text)
          : "EmailJS could not send this message. Please check your Service ID, Template ID, Public Key, and template variables.";

      setContactStatus("Send Message");
      setContactError(emailError);
    }
  };

  return (
    <main className="mesh-bg relative min-h-screen overflow-hidden text-slate-100">
      <LoadingScreen />
      <CursorGlow />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0B0F19]/70 backdrop-blur-2xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#home" className="font-mono text-sm font-semibold text-white">
            Dilini<span className="text-cyan-300">.dev</span>
          </a>
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.045] p-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            aria-label="Toggle dark and light mode"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
        </nav>
      </header>

      <section id="home" className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-8 top-28 hidden h-48 w-48 rounded-full border border-cyan-300/20 bg-cyan-300/5 blur-sm lg:block"
        />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={sectionTransition}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-sm text-emerald-200">
              <BadgeCheck className="size-4" />
              Open to Internship & Graduate Opportunities
            </div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Software Engineering Undergraduate
            </p>
            <h1 className="max-w-5xl text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
              Dilini Fernando
            </h1>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-medium text-slate-300">
              {["Web Developer", "Frontend Developer", "Dilini Subodha Fernando"].map((role) => (
                <span key={role} className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2">
                  {role}
                </span>
              ))}
            </div>
            <p className="mt-7 max-w-3xl text-xl leading-9 text-slate-300">
              Transforming ideas into modern web applications through clean code, creative design, and innovative
              problem-solving.
            </p>
            <p className="mt-5 max-w-2xl leading-7 text-slate-400">
              Software Engineering undergraduate passionate about developing user-focused web applications and software
              solutions. Experienced in frontend development, database design, and software engineering projects.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <MagneticButton href="#projects" className="bg-white text-slate-950 hover:bg-cyan-100">
                View Projects <ArrowDown className="size-4" />
              </MagneticButton>
              <MagneticButton
                href="/Dilini-Fernando-CV.pdf"
                download
                className="border border-white/15 bg-white/5 text-white backdrop-blur-xl hover:border-cyan-300/70"
              >
                Download CV <Download className="size-4" />
              </MagneticButton>
              <MagneticButton
                href="#contact"
                className="border border-white/15 bg-transparent text-white hover:bg-white/10"
              >
                Contact Me <Mail className="size-4" />
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative"
          >
            <Card className="terminal-grid overflow-hidden p-0">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-5 py-4">
                <span className="size-3 rounded-full bg-rose-400" />
                <span className="size-3 rounded-full bg-amber-300" />
                <span className="size-3 rounded-full bg-emerald-400" />
                <span className="ml-auto font-mono text-xs text-slate-500">portfolio.tsx</span>
              </div>
              <div className="space-y-5 p-6 font-mono text-sm leading-7 text-slate-300 sm:p-8">
                <p>
                  <span className="text-cyan-300">const</span> developer = {"{"}
                </p>
                <p className="pl-5">
                  name: <span className="text-emerald-300">&quot;Dilini Subodha Fernando&quot;</span>,
                </p>
                <p className="pl-5">
                  focus: <span className="text-emerald-300">&quot;Frontend + Software Engineering&quot;</span>,
                </p>
                <p className="pl-5">stack: [&quot;React&quot;, &quot;Next.js&quot;, &quot;Java&quot;, &quot;MySQL&quot;],</p>
                <p className="pl-5">
                  available: <span className="text-amber-200">true</span>
                </p>
                <p>{"}"}</p>
              </div>
            </Card>
            <Card className="absolute -bottom-8 left-6 right-6 p-4 sm:left-auto sm:w-72">
              <div className="flex items-center gap-3">
                <Sparkles className="size-5 text-cyan-300" />
                <div>
                  <p className="text-sm font-semibold text-white">Recruiter Ready</p>
                  <p className="text-xs text-slate-400">Projects, skills, education, and contact in one flow.</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <section id="about" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Profile" title="About Me" />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            variants={fadeUp}
            transition={sectionTransition}
            className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"
          >
            <Card className="terminal-grid overflow-hidden">
              <div className="border-b border-white/10 px-5 py-4 font-mono text-xs text-slate-400">
                ~/dilini/about
              </div>
              <div className="space-y-4 p-6 font-mono text-sm leading-7 text-slate-300">
                <p>
                  <span className="text-emerald-300">dilini@portfolio</span>:~$ whoami
                </p>
                <p className="text-white">Software Engineering Undergraduate</p>
                <p>
                  <span className="text-emerald-300">dilini@portfolio</span>:~$ current_goal
                </p>
                <p className="text-cyan-100">Internship, trainee, and entry-level software opportunities.</p>
              </div>
            </Card>
            <div className="space-y-5 text-base leading-8 text-slate-300">
              <p>
                I am a Software Engineering undergraduate currently pursuing my BSc (Hons) in Software Engineering at
                Cardiff Metropolitan University through ICBT Campus.
              </p>
              <p>
                I enjoy building responsive web applications, designing user-friendly interfaces, and developing software
                solutions that solve real-world challenges.
              </p>
              <p>
                My academic journey has allowed me to work on various projects ranging from AI-powered e-commerce
                platforms and hospital management systems to service-oriented architectures and hotel management systems.
              </p>
              <p>
                I am currently seeking internship, trainee, and entry-level opportunities as a Software Engineer, Web
                Developer, or Frontend Developer.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={sectionTransition}
            >
              <Card className="h-full p-6">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} display={stat.display} />
                <p className="mt-3 text-sm leading-6 text-slate-400">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="projects" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Premium academic projects focused on practical software systems, polished interfaces, and real operational problems."
          />
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {filters.map((item) => (
              <Button
                key={item}
                variant={filter === item ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(item)}
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-120px" }}
                variants={fadeUp}
                transition={{ ...sectionTransition, delay: index * 0.06 }}
              >
                <Card className="group relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
                  <div className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", project.accent)} />
                  <div className="mb-8 flex items-start justify-between gap-6">
                    <span className="font-mono text-sm text-cyan-300">Project {project.id}</span>
                    <ArrowUpRight className="size-5 text-slate-500 transition group-hover:text-cyan-300" />
                  </div>
                  <h3 className="text-2xl font-semibold tracking-normal text-white">{project.title}</h3>
                  <p className="mt-4 leading-7 text-slate-400">{project.description}</p>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Capabilities"
            title="Skills & Tools"
            description="An interactive view of technologies learned across frontend, backend, databases, and product tooling."
          />
          <div className="grid gap-5 lg:grid-cols-4">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ ...sectionTransition, delay: index * 0.08 }}
                >
                  <Card className="h-full p-6">
                    <Icon className="mb-5 size-7 text-cyan-300" />
                    <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                    <div className="mt-5 space-y-3">
                      {group.skills.map((skill) => (
                        <div key={skill}>
                          <div className="mb-2 flex items-center justify-between text-xs">
                            <span className="text-slate-300">{skill}</span>
                            <span className="text-slate-500">{skillPercentages[skill] ?? 0}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skillPercentages[skill] ?? 0}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: 0.1 }}
                              className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-200"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="education" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Learning Path" title="Education Timeline" />
          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-4 top-0 h-full w-px bg-white/10 sm:left-1/2" />
            {education.map((item, index) => (
              <motion.div
                key={`${item.title}-${item.period}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeUp}
                transition={{ ...sectionTransition, delay: index * 0.05 }}
                className={cn("relative mb-6 pl-12 sm:w-1/2", index % 2 === 0 ? "sm:pr-10 sm:pl-0" : "sm:ml-auto sm:pl-10")}
              >
                <span className="absolute left-2 top-6 size-5 rounded-full border border-cyan-300 bg-[#0B0F19] sm:left-auto sm:right-[-10px]" />
                {index % 2 !== 0 ? <span className="absolute top-6 hidden size-5 rounded-full border border-cyan-300 bg-[#0B0F19] sm:left-[-10px] sm:block" /> : null}
                <Card className="p-5">
                  <p className="text-sm font-semibold text-cyan-300">{item.period}</p>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400">{item.institution}</p>
                  {item.meta ? <p className="mt-1 text-sm text-slate-500">{item.meta}</p> : null}
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Credentials" title="Certifications" />
          <div className="grid gap-5 md:grid-cols-3">
            {certifications.map((cert) => {
              const Icon = cert.icon;
              return (
                <Card key={cert.title} className="p-6">
                  <Icon className="mb-5 size-7 text-amber-200" />
                  <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">{cert.issuer}</p>
                  <p className="mt-1 text-sm text-cyan-300">{cert.period}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Card className="p-7 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Career Objective</p>
                <h2 className="text-3xl font-semibold text-white">Building useful digital solutions with care.</h2>
                <p className="mt-5 leading-8 text-slate-300">
                  I aspire to build a successful career in Software Engineering while continuously improving my
                  technical expertise and contributing to innovative digital solutions.
                </p>
              </div>
              <div className="grid gap-3">
                {careerInterests.map((interest) => {
                  const Icon = interest.icon;
                  return (
                    <div key={interest.label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                      <Icon className="size-5 text-cyan-300" />
                      <span className="text-sm font-medium text-white">{interest.label}</span>
                      <CheckCircle2 className="ml-auto size-5 text-emerald-300" />
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </section>

    {/*  <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Developer Metrics" title="GitHub Statistics" />
          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="overflow-hidden p-4">
              <Image
                src="https://github-readme-stats.vercel.app/api?username=dilinifernando823&show_icons=true&theme=transparent&hide_border=true&title_color=67e8f9&text_color=cbd5e1&icon_color=fde68a"
                alt="Dilini Fernando GitHub statistics"
                width={640}
                height={280}
                unoptimized
                className="h-auto w-full rounded-lg"
              />
            </Card>
            <Card className="overflow-hidden p-4">
              <Image
                src="https://github-readme-stats.vercel.app/api/top-langs/?username=dilinifernando823&layout=compact&theme=transparent&hide_border=true&title_color=67e8f9&text_color=cbd5e1"
                alt="Dilini Fernando top programming languages"
                width={640}
                height={280}
                unoptimized
                className="h-auto w-full rounded-lg"
              />
            </Card>
          </div>
        </div>
      </section> */}

      <section id="contact" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Contact"
            title="Let’s Build Something"
            description="Available for internship, trainee, graduate, frontend, and web development opportunities."
          />
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <Card className="p-6">
              <div className="space-y-5">
                {[
                  { icon: Mail, label: "Email", value: "dilinifernando0823@gmail.com", href: "mailto:dilinifernando0823@gmail.com" },
                  { icon: Phone, label: "Phone", value: "+94 77 884 5095", href: "tel:+94778845095" },
                  { icon: MapPin, label: "Location", value: "Piliyandala, Sri Lanka", href: "#" },
                  { icon: Github, label: "GitHub", value: "github.com/dilinifernando823", href: "https://github.com/dilinifernando823" },
                  { icon: Linkedin, label: "LinkedIn", value: "Dilini Fernando", href: "https://www.linkedin.com/in/dilini-fernando-ds0823/" }
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a key={item.label} href={item.href} className="flex items-center gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/40">
                      <Icon className="size-5 text-cyan-300" />
                      <span>
                        <span className="block text-xs text-slate-500">{item.label}</span>
                        <span className="text-sm font-medium text-white">{item.value}</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </Card>
            <Card className="p-6">
              <form className="grid gap-4" onSubmit={handleContact}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input name="name" placeholder="Your name" required />
                  <Input name="email" type="email" placeholder="Your email" required />
                </div>
                <Input name="subject" placeholder="Opportunity or project type" />
                <Textarea name="message" placeholder="Tell me about the role, project, or collaboration." required />
                {contactError ? (
                  <p className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm leading-6 text-rose-100">
                    {contactError}
                  </p>
                ) : null}
                <Button type="submit" className="w-full sm:w-fit">
                  {contactStatus} <Send className="size-4" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Dilini Subodha Fernando. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/dilinifernando823" aria-label="GitHub" className="transition hover:text-cyan-300">
              <Github className="size-5" />
            </a>
            <a href="https://www.linkedin.com/in/dilini-fernando-ds0823/" aria-label="LinkedIn" className="transition hover:text-cyan-300">
              <Linkedin className="size-5" />
            </a>
            <a href="#home" aria-label="Back to top" className="transition hover:text-cyan-300">
              <ArrowDown className="size-5 rotate-180" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
