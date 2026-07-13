import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  mobile: z.string().regex(/^[0-9+ ]{10,15}$/, "Enter a valid mobile number (10-15 digits)."),
  location: z.string().min(2, "Location must be at least 2 characters."),
  enquiryType: z.enum(["Manufacturing", "Services", "Scrap", "Others"], {
    errorMap: () => ({ message: "Please select an enquiry category." }),
  }),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters long."),
});

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      enquiryType: "Manufacturing",
    }
  });

  // Pre-fill dropdown if product search param is passed
  useEffect(() => {
    const product = searchParams.get('product');
    if (product) {
      setValue("enquiryType", "Manufacturing");
      setValue("message", `Hi, I am interested in details and pricing for the model: ${product}.`);
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="glass-card brackets-container rounded-lg p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <CheckCircle2 className="w-16 h-16 text-gold mb-6 animate-bounce" />
        <h3 className="font-headings text-2xl font-black text-white uppercase tracking-tight mb-4">
          Enquiry Received
        </h3>
        <p className="font-body text-slate text-sm max-w-sm leading-relaxed mb-8">
          Thank you for reaching out to IRONEX STEEL AND INFRA LLP. A business manager from our Taloja unit will contact you shortly.
        </p>
        <Button variant="gold" onClick={() => setSubmitted(false)} className="text-xs">
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-card brackets-container rounded-lg p-8 md:p-10">
      <h3 className="font-headings text-xl font-black text-white uppercase tracking-tight mb-8 pb-4 border-b border-gold/10">
        B2B Trade Inquiry Form
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left">
        {/* Name & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
              Contact Person *
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="e.g. Amit Patel"
              className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white placeholder-slate focus:border-gold focus:outline-none transition-colors"
            />
            {errors.name && <span className="text-xs text-ember font-body mt-1">{errors.name.message}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
              Corporate Email ID *
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="e.g. amit@company.com"
              className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white placeholder-slate focus:border-gold focus:outline-none transition-colors"
            />
            {errors.email && <span className="text-xs text-ember font-body mt-1">{errors.email.message}</span>}
          </div>
        </div>

        {/* Mobile & Location Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="mobile" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
              Mobile Number *
            </label>
            <input
              id="mobile"
              type="text"
              {...register("mobile")}
              placeholder="e.g. +91 98200 98200"
              className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white placeholder-slate focus:border-gold focus:outline-none transition-colors"
            />
            {errors.mobile && <span className="text-xs text-ember font-body mt-1">{errors.mobile.message}</span>}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="location" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
              Company Location *
            </label>
            <input
              id="location"
              type="text"
              {...register("location")}
              placeholder="e.g. Pune, Maharashtra"
              className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white placeholder-slate focus:border-gold focus:outline-none transition-colors"
            />
            {errors.location && <span className="text-xs text-ember font-body mt-1">{errors.location.message}</span>}
          </div>
        </div>

        {/* Select Enquiry Type */}
        <div className="flex flex-col gap-2">
          <label htmlFor="enquiryType" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
            Enquiry Segment *
          </label>
          <select
            id="enquiryType"
            {...register("enquiryType")}
            className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white focus:border-gold focus:outline-none transition-colors appearance-none"
            style={{ backgroundImage: 'linear-gradient(45deg, transparent 50%, gray 50%), linear-gradient(135deg, gray 50%, transparent 50%)', backgroundPosition: 'calc(100% - 20px) calc(1em + 2px), calc(100% - 15px) calc(1em + 2px)', backgroundSize: '5px 5px, 5px 5px', backgroundRepeat: 'no-repeat' }}
          >
            <option value="Manufacturing">Manufacturing (Containers/Cabins/Bunkers)</option>
            <option value="Services">Industrial Services (Demolition/Leasing/Cleaning)</option>
            <option value="Scrap">Scrap Trading (Sell/Buy Metal Scrap)</option>
            <option value="Others">Others / Technical Support</option>
          </select>
          {errors.enquiryType && <span className="text-xs text-ember font-body mt-1">{errors.enquiryType.message}</span>}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="font-headings text-[10px] uppercase font-bold tracking-wider text-slate">
            Detailed Project Requirements *
          </label>
          <textarea
            id="message"
            rows="5"
            {...register("message")}
            placeholder="Describe dimension specifications, loading capacity, leasing duration, or scrap details..."
            className="bg-obsidian border border-gold/15 rounded p-3 text-sm text-white placeholder-slate focus:border-gold focus:outline-none transition-colors resize-none"
          />
          {errors.message && <span className="text-xs text-ember font-body mt-1">{errors.message.message}</span>}
        </div>

        {/* Submit */}
        <Button
          variant="primary"
          type="submit"
          className="w-full justify-center py-4"
        >
          {loading ? "Transmitting Credentials..." : "Submit B2B Enquiry"} <Send className="w-4 h-4 ml-2" />
        </Button>
      </form>
    </div>
  );
}
