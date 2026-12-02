import { StaggerGroup, StaggerItem } from "@/components/animations/Stagger";
import { Reveal } from "@/components/animations/Reveal";
import {
  Award,
  Bot,
  Briefcase,
  FlaskConical,
  Laptop,
  UserCheck,
} from "lucide-react";

const USPS = [
  {
    icon: FlaskConical,
    title: "Live ₹50K Ad Budget Projects",
    desc: "Run real Google & Meta campaigns on live client accounts instead of watching slide theory.",
    color: "bg-[#FFF3E8] text-[#F97316]",
  },
  {
    icon: Briefcase,
    title: "Guaranteed Live Internship",
    desc: "Every Elite & Master learner works 2–3 months on agency deliverables with experience letters.",
    color: "bg-[#14B8A6]/15 text-[#0F766E]",
  },
  {
    icon: Bot,
    title: "AI Tools Built Into Every Module",
    desc: "Master ChatGPT-4o, Claude, Midjourney, Make.com & WhatsApp automation in daily workflows.",
    color: "bg-[#7C3AED]/12 text-[#6D28D9]",
  },
  {
    icon: UserCheck,
    title: "1:1 Mentorship & Doubt Clinics",
    desc: "Small 25-student cohorts at Boring Road, Patna with daily mentor campaign reviews.",
    color: "bg-[#16A34A]/12 text-[#15803D]",
  },
  {
    icon: Laptop,
    title: "Dedicated LMS + HD Recordings",
    desc: "Never miss a topic—access class recordings, quizzes, assignments & projects 24/7.",
    color: "bg-[#F59E0B]/15 text-[#B45309]",
  },
  {
    icon: Award,
    title: "Placement Cell & QR Certificates",
    desc: "Mock interviews, public Student ID Pass portfolios, and direct recruiter drives.",
    color: "bg-[#0F172A]/10 text-[#0F172A]",
  },
];

export function WhyDdisSection() {
  return (
    <section className="py-16 bg-white border-y border-[#F1E4D6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            Why Patna Trusts DDIS Academy
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Built Like an Agency, Not a Coaching Class
          </h2>
          <p className="mt-3 text-sm text-[#475569]">
            Everything inside our digital marketing training in Patna is engineered to make you job-ready from Day 1.
          </p>
        </Reveal>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {USPS.map((usp) => {
            const Icon = usp.icon;
            return (
              <StaggerItem key={usp.title}>
                <div className="group h-full rounded-[28px] border border-[#F1E4D6] bg-[#FFFBF7] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:soft-shadow">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${usp.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">
                    {usp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{usp.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
