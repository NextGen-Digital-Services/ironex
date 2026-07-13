import { motion } from 'framer-motion';
import { Search, Play, ShieldAlert, Award } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const steps = [
  {
    title: "Site Assessment",
    desc: "Rigorous mechanical site audit, safety gas-level measurements, and architectural risk assessment reports prior to mobilize.",
    icon: Search,
  },
  {
    title: "Execution Plan",
    desc: "Deploying operators, heavy crane rigging configurations, and eco-friendly chemical descaling sequences.",
    icon: Play,
  },
  {
    title: "Safety Compliance",
    desc: "Active field monitoring, gas detector checks, safety harness verifications, and hazard isolation protocols.",
    icon: ShieldAlert,
  },
  {
    title: "Final Handover",
    desc: "Structural clearing checks, client signature approvals, and structural certificate handovers.",
    icon: Award,
  },
];

export default function ProcessStepper() {
  return (
    <section className="py-20 bg-charcoal/30 border-y border-gold/5 relative z-10">
      <div className="container mx-auto px-4 md:px-8">
        
        <SectionHeading
          tagline="Workflow Stepper"
          title="Methodology & Compliance"
          subtitle="Our systematic approach ensures timely delivery under zero-accident workplace objectives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 relative">
          
          {/* Connecting line for desktop screens */}
          <div className="hidden lg:block absolute top-[52px] left-[10%] right-[10%] h-[1px] bg-gold/15 -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
              >
                {/* Stepper circle index */}
                <div className="w-16 h-16 rounded-full bg-obsidian border-2 border-gold/30 flex items-center justify-center mb-6 relative group-hover:border-gold group-hover:shadow-[0_0_15px_rgba(244,196,48,0.2)] transition-all duration-350">
                  <Icon className="w-6 h-6 text-gold group-hover:text-gold-bright transition-colors" />
                  
                  {/* Step counter label */}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ember text-white font-headings font-bold text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                </div>

                <h3 className="font-headings text-sm md:text-base font-extrabold text-white uppercase tracking-wider mb-3 group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                
                <p className="font-body text-slate text-xs leading-relaxed max-w-[260px]">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
