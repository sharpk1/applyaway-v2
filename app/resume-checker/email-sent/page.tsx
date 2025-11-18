"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  ArrowLeft,
  CheckCircle,
  Zap,
  Target,
  TrendingUp,
  AlertCircle,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ResumeConfirmation() {
  const [userEmail, setUserEmail] = useState<string>("");
  const router = useRouter();

  useEffect(() => {
    window.scrollTo(0, 0);

    const email = sessionStorage.getItem("userEmail");
    if (!email) {
      router.push("/resume-checker");
    } else {
      setUserEmail(email);
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-serif font-bold text-foreground">
              ApplyAway
            </h1>
          </Link>
          <Link href="/">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Confirmation Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 mb-6">
            <CheckCircle className="h-10 w-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Your Resume Report is On Its Way!
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've sent the full breakdown to{" "}
            <span className="font-semibold text-foreground">{userEmail}</span>.
            Check your inbox in a few minutes.
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl p-8 md:p-12 mb-8 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-8 left-8">
            <Layers className="h-8 w-8 text-amber-500" />
          </div>
          <div className="absolute top-20 right-20 w-32 h-32 rounded-full bg-slate-800/50 blur-3xl" />
          <div className="absolute bottom-20 left-20 w-40 h-40 rounded-full bg-slate-800/50 blur-3xl" />

          {/* Content */}
          <div className="relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                See What You'll Get
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Our tool analyzes every section of your resume and provides a
                detailed breakdown of what's working and what needs improvement
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Sample Resume Preview */}
              <div className="relative">
                <div className="bg-white rounded-lg shadow-2xl p-8 transform lg:rotate-[-2deg] relative">
                  {/* Large checkmark overlay */}
                  <div className="absolute -left-8 top-1/3 w-32 h-32 rounded-full bg-emerald-500/20 backdrop-blur-sm flex items-center justify-center border-4 border-emerald-500">
                    <CheckCircle className="h-16 w-16 text-emerald-600 fill-emerald-100" />
                  </div>

                  {/* Resume Content */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2">
                        JAMES STELE
                      </h3>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-700 mb-2">
                        PROFESSIONAL SUMMARY
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Technically-sound application engineer effective in
                        analyzing relevant information and guiding the product
                        cycle from conception to completion. Manages design
                        effort and guides installation process for on-schedule
                        product launches.
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-slate-700 mb-2">
                        EXPERIENCE
                      </h4>
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-slate-900">
                          Application Engineer
                        </p>
                        <p className="text-xs text-slate-600">
                          Tech USA, Atlanta, GA • 03/2020 - Current
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-slate-700 mb-2">
                          SKILLS
                        </h4>
                        <ul className="text-xs text-slate-600 space-y-1">
                          <li>• Solutions Development</li>
                          <li>• Software applications</li>
                          <li>• Database configuration</li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-700 mb-2">
                          EDUCATION
                        </h4>
                        <p className="text-xs font-semibold text-slate-900">
                          Ph.D.
                        </p>
                        <p className="text-xs text-slate-600">
                          MIT, Cambridge, MA
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Analysis Card */}
              <div className="bg-white rounded-xl shadow-xl p-6 space-y-6">
                {/* Section Checklist */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-base font-medium text-slate-900">
                      Contact Information
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-base font-medium text-slate-900">
                      Professional Summary
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="text-base font-medium text-slate-900">
                      Work History
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                    </div>
                    <span className="text-base font-medium text-slate-900">
                      Skills
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    </div>
                    <span className="text-base font-medium text-slate-900">
                      Education
                    </span>
                  </div>
                </div>

                {/* Score Circle */}
                <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-200">
                  <div className="relative w-28 h-28">
                    <svg className="w-28 h-28 transform -rotate-90">
                      <circle
                        cx="56"
                        cy="56"
                        r="50"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-slate-200"
                      />
                      <circle
                        cx="56"
                        cy="56"
                        r="50"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${2 * Math.PI * 50 * (1 - 0.82)}`}
                        className="text-emerald-600"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-bold text-slate-900">
                        82
                      </span>
                      <span className="text-xs font-semibold text-emerald-600">
                        GOOD
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">
                      Resume Strength
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main CTA Section */}
        <Card className="bg-white border-slate-200 mb-8">
          <CardContent className="pt-8 pb-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                Want Us to Fix These Resume Mistakes and Apply For You?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Most job seekers still struggle even after fixing their resume.
                ApplyAway handles both — optimizing your applications and
                submitting them automatically.
              </p>
            </div>

            {/* Pain Points / Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                  <Zap className="h-6 w-6 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Stop Wasting 10+ Hours a Week
                </h4>
                <p className="text-sm text-muted-foreground">
                  No more manually filling out endless application forms. We do
                  it for you.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                  <Target className="h-6 w-6 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Beat ATS Filters Automatically
                </h4>
                <p className="text-sm text-muted-foreground">
                  Our tool optimizes every application to pass automated
                  screening systems.
                </p>
              </div>

              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3">
                  <TrendingUp className="h-6 w-6 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  Get in Front of More Hiring Managers
                </h4>
                <p className="text-sm text-muted-foreground">
                  Apply to 10x more jobs without burning out. More applications
                  = more interviews.
                </p>
              </div>
            </div>

            <div className="text-center">
              <Link href="/">
                <Button
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8"
                >
                  See How ApplyAway Works
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Social Proof */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Trusted by job seekers at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-60">
            <span className="text-lg font-semibold text-foreground">
              Google
            </span>
            <span className="text-lg font-semibold text-foreground">
              Microsoft
            </span>
            <span className="text-lg font-semibold text-foreground">
              Amazon
            </span>
            <span className="text-lg font-semibold text-foreground">Meta</span>
            <span className="text-lg font-semibold text-foreground">Apple</span>
          </div>
        </div>
      </main>
    </div>
  );
}
