"use client";

import { useState } from "react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Button } from "@/components/common/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const formSchema = z.object({
  fullName: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  company: z.string().min(2, "Company required"),
  phone: z.string().min(10, "Valid phone required"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function StrategyCallPage() {
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/schedule-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <Section className="min-h-screen flex items-center">
        <Container className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Thank you for scheduling your strategy call.
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            We'll send you a calendar invite and prep questions within the next 2 hours.
          </p>
          <p className="text-gray-400">
            Check your email for confirmation.
          </p>
        </Container>
      </Section>
    );
  }

  return (
    <Section className="min-h-screen flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Schedule Your Strategy Call
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            45 minutes. Free. Confidential. Let's discuss your positioning
            challenges and opportunities.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 bg-corporate-navy p-8 rounded-lg border border-corporate-slate"
          >
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                {...register("fullName")}
                className="w-full px-4 py-3 bg-corporate-dark border border-corporate-slate rounded text-white focus:border-corporate-accent outline-none transition"
                placeholder="Your name"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                {...register("email")}
                className="w-full px-4 py-3 bg-corporate-dark border border-corporate-slate rounded text-white focus:border-corporate-accent outline-none transition"
                placeholder="your@company.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Company Name
              </label>
              <input
                type="text"
                {...register("company")}
                className="w-full px-4 py-3 bg-corporate-dark border border-corporate-slate rounded text-white focus:border-corporate-accent outline-none transition"
                placeholder="Your company"
              />
              {errors.company && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.company.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                {...register("phone")}
                className="w-full px-4 py-3 bg-corporate-dark border border-corporate-slate rounded text-white focus:border-corporate-accent outline-none transition"
                placeholder="+234 800 000 0000"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                What's Your Biggest Positioning Challenge? (Optional)
              </label>
              <textarea
                {...register("message")}
                rows={4}
                className="w-full px-4 py-3 bg-corporate-dark border border-corporate-slate rounded text-white focus:border-corporate-accent outline-none transition resize-none"
                placeholder="Tell us about your situation..."
              />
            </div>

            <Button type="submit" size="lg" fullWidth disabled={isLoading}>
              {isLoading ? "Submitting..." : "Schedule Call"}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              We respect your privacy. We'll only use your contact information
              to schedule your call and send follow-up resources.
            </p>
          </form>
        </div>
      </Container>
    </Section>
  );
}
