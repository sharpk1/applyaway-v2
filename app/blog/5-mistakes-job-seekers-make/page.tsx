"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, Briefcase, AlertCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import LogRocket from "logrocket";
import { useEffect } from "react";

export default function BlogArticle() {
  const isMobile = useIsMobile();
  console.log("isMobile", isMobile);
  useEffect(() => {
    LogRocket.track("resume_checker_view");
  }, []);
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-bold text-foreground">
                ApplyAway
              </span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        <header className="mb-12">
          <Badge variant="default" className="mb-4">
            Job Search Tips
          </Badge>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-balance mb-6">
            5 Mistakes Job Seekers Make in 2025 (And How to Fix Them)
          </h1>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <time dateTime="2025-01-15">January 15, 2025</time>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            {/* <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #1: Applying to Too Few Jobs
            </h2> */}
            <p className="text-muted-foreground leading-relaxed mb-4">
              The job market in 2025 is faster, more competitive, and more
              automated than ever. With ATS filters, AI screenings, and tight
              timelines, job seekers can’t afford simple mistakes. Yet most
              candidates still fall into the same traps that cost them
              interviews. Chances are you’re making at least three of them — but
              the good news is, they’re all fixable, and avoiding them can
              dramatically boost your odds of landing interviews and offers.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Here are the 5 biggest mistakes job seekers make in 2025 (and how
              to fix them).
            </p>
            <p className="font-bold text-muted-foreground leading-relaxed">
              👉 FIRST, we highly recommend you use this very nifty and{" "}
              <Link
                href="/resume-checker"
                className="text-blue-500 hover:underline"
                onClick={() => {
                  LogRocket.track("resume_checker_click", {
                    from: "blog_section_link",
                  });
                }}
              >
                free resume analyzer tool
              </Link>{" "}
              to see how you stack up against your peers.
            </p>
          </section>
          {/* Mistake #1 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #1: Applying to Too Few Jobs
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Most job seekers apply to 5–10 jobs a week and hope for the best.
              In today's competitive market, that's not enough. Volume will
              always overtake quality if quality never pans out. We're in an
              economy that values speed and efficiency so apply that to your job
              search. There are
              <Link href={"/"} className="text-blue-500 hover:underline">
                {" "}
                trusted services{" "}
              </Link>
              that handle the applying for you.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg my-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Fix:</h3>
                  <p className="text-green-800">
                    Volume matters — 50–100 targeted applications dramatically
                    boost your odds than 5-10 applications a week.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Mistake #2 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #2: Using a Generic Resume for Every Application
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Recruiters spot one-size-fits-all resumes instantly, and ATS
              systems filter them out. ATS now scans for keywords and relevant
              experience. A generic resume lacks the tailored keywords that
              match the job description. A recruiter will quickly move on to the
              next candidate if your resume is not even somewhat relevant.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg my-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Fix:</h3>
                  <p className="text-green-800">
                    Customize resumes with job-specific keywords and skills.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Mistake #3 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #3: Ignoring ATS Optimization
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In 2025, nearly every company uses Applicant Tracking Systems
              (ATS). If your resume isn't ATS-friendly, it never gets read. This
              is huge as you should use an ATS checker to ensure your resume
              passes the filters. Some resumes are old and don't have the
              readability that today's ATS systems require.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg my-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Fix:</h3>
                  <p className="text-green-800">
                    Use clean formatting, keywords from the job description, and
                    avoid graphics/tables.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Mistake #4 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #4: Poor or No Follow-Up
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Applying once and waiting means you get forgotten. Recruiters see
              hundreds of candidates a week. When you're in an interview loop,
              some recruiters will forget about you if you don't follow up.
              They're as human as you are and have a lot on their plate. You're
              not being annoying, you're being proactive.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg my-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Fix:</h3>
                  <p className="text-green-800">
                    A polite follow-up email or reminder keeps you top-of-mind.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Mistake #5 */}
          <section className="mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4 text-foreground">
              Mistake #5: Job Searching Alone
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Doing everything manually like resumes, cover letters,
              applications is slow and exhausting. Most people burn out before
              landing interviews. Looking for a job is a job in and of itself.
              Having an assistant to help you scale your applications is a
              game-changer.
            </p>
            <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg my-6">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Fix:</h3>
                  <p className="text-green-800">
                    Use support systems (like ApplyAway's assistants) to scale
                    applications and focus your energy on interviews.
                  </p>
                </div>
              </div>
            </div>
          </section>
          {/* <p className="font-bold text-muted-foreground leading-relaxed">
            👉 We highly recommend this very nifty and{" "}
            <Link
              href="/resume-checker"
              className="text-blue-500 hover:underline"
            >
              free resume analyzer tool
            </Link>{" "}
            to see how you stack up against your peers.
          </p> */}
          {/* CTA Section */}
          <section className="mt-16 bg-primary/5 rounded-2xl p-8 text-center">
            <h3 className="font-serif text-2xl font-bold mb-4">
              85% of Resumes Have Critical Issues!
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Don't get <strong>automatically rejected</strong> from your dream
              job. Try our patented Resume Checker to see how well your resume
              stacks up to the competition.
            </p>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Get your instant score and full analysis in seconds - Free!
            </p>
            {/* <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Less Burnout. More Interviews. More Offers.
            </p> */}
            <Link
              href="/resume-checker"
              onClick={() => {
                LogRocket.track("resume_checker_click", {
                  from: "cta_section",
                });
              }}
            >
              <Button size="lg" className="text-lg px-8">
                Check My Resume for Free
              </Button>
            </Link>
            <div className="mb-12 mt-12">
              <p className="text-center text-sm text-muted-foreground mb-6">
                Used by Job Seekers from
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
                <Image
                  src="/logos/uber.png"
                  alt="Uber"
                  width={100}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
                <Image
                  src="/logos/aws.png"
                  alt="AWS"
                  width={100}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
                <Image
                  src="/logos/linkedin.png"
                  alt="LinkedIn"
                  width={100}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
                <Image
                  src="/logos/etsy.png"
                  alt="Etsy"
                  width={100}
                  height={40}
                  className="h-8 w-auto object-contain"
                />
                <Image
                  src="/logos/salesforce.png"
                  alt="Salesforce"
                  width={120}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
          </section>
          <Link href={"/resume-checker"} hidden={true}>
            <div className="mt-20 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12 cursor-pointer">
              <div className="absolute top-8 left-8 w-8 h-8">
                <div className="absolute top-0 left-0 w-6 h-6 bg-amber-400 rounded-sm rotate-45 opacity-80" />
                <div className="absolute top-4 left-4 w-3 h-3 bg-amber-400 rounded-sm rotate-45 opacity-60" />
              </div>
              <div className="absolute top-1/4 right-12 w-24 h-24 bg-slate-700 rounded-full opacity-20" />
              <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-slate-700 rounded-full opacity-10" />
              <div className="absolute top-1/3 right-8 w-4 h-4 bg-white rounded-full opacity-30" />
              <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-white rounded-full opacity-20" />

              <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 text-center">
                  85% of resumes have Critical Issues
                </h2>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-4 text-center">
                  Click to Try Free Resume Checker - It's Free and Fast!
                </h2>
                <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
                  Upload your resume and get a detailed score in seconds and see
                  exactly what’s helping and what’s holding you back.
                </p>

                <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto">
                  {/* Sample Resume Preview */}
                  <div className="relative">
                    <div className="bg-white rounded-lg shadow-2xl p-6 transform rotate-[-2deg] hover:rotate-0 transition-transform">
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-1">
                            JAMES STELE
                          </h3>
                          <div className="h-px bg-slate-300 mb-3" />
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-700 mb-2">
                            PROFESSIONAL SUMMARY
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            Technically-sound application engineer effective in
                            analyzing relevant information and guiding the
                            product cycle from conception to completion. Manages
                            design effort and guides installation process for
                            on-schedule product launches.
                          </p>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-slate-700 mb-2">
                            EXPERIENCE
                          </h4>
                          <div className="space-y-2">
                            <div>
                              <p className="text-xs font-semibold text-slate-800">
                                Application Engineer
                              </p>
                              <p className="text-xs text-slate-600">
                                Tech USA, Atlanta, GA • 03/2020 - Current
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div>
                            <h4 className="text-sm font-bold text-slate-700 mb-2">
                              SKILLS
                            </h4>
                            <ul className="space-y-1 text-slate-600">
                              <li>• Solutions Development</li>
                              <li>• Software applications</li>
                              <li>• Database configuration</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-700 mb-2">
                              EDUCATION
                            </h4>
                            <p className="text-slate-600">
                              <span className="font-semibold">Ph.D.</span>
                              <br />
                              MIT, Cambridge, MA
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Checkmark overlay */}
                    <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-24 h-24 bg-emerald-500/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-emerald-500">
                      <CheckCircle className="w-12 h-12 text-emerald-500" />
                    </div>
                  </div>

                  {/* Analysis Card */}
                  <div className="bg-white rounded-xl shadow-2xl p-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">
                            Contact Information
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">
                            Professional Summary
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">
                            Work History
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">Skills</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                          <AlertCircle className="w-5 h-5 text-red-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-slate-900">
                            Education
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                          <div className="relative w-24 h-24">
                            <svg className="w-24 h-24 transform -rotate-90">
                              <circle
                                cx="48"
                                cy="48"
                                r="40"
                                stroke="#e2e8f0"
                                strokeWidth="8"
                                fill="none"
                              />
                              <circle
                                cx="48"
                                cy="48"
                                r="40"
                                stroke="#10b981"
                                strokeWidth="8"
                                fill="none"
                                strokeDasharray={`${(82 / 100) * 251.2} 251.2`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-2xl font-bold text-slate-900">
                                82
                              </span>
                              <span className="text-xs font-semibold text-emerald-600">
                                GOOD
                              </span>
                            </div>
                          </div>
                          <div className="flex-1 ml-4">
                            <div className="inline-block px-4 py-2 bg-emerald-50 rounded-lg">
                              <p className="text-sm font-semibold text-emerald-700">
                                RESUME STRENGTH
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-muted-foreground">
            <p>&copy; 2025 ApplyAway. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
