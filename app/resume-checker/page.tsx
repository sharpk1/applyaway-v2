"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Upload,
  FileText,
  CheckCircle,
  Mail,
  AlertCircle,
  Zap,
  Target,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Image from "next/image";
import LogRocket from "logrocket";

export default function ResumeChecker() {
  const [sending, setSending] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (
      file &&
      (file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (
      file &&
      (file.type === "application/pdf" ||
        file.type === "application/msword" ||
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      setSelectedFile(file);
    }
  };

  const handleGradeResume = () => {
    if (selectedFile) {
      setShowEmailModal(true);
    }
  };

  const handleEmailSubmit = async () => {
    if (!validateEmail(email) || !selectedFile) return;
    console.log("Attempting to POST to /api/analyze");
    console.log("Selected file:", selectedFile.name);
    LogRocket.track("handle_email_submit", {
      email: email,
    });
    try {
      setSending(true);

      const form = new FormData();
      form.append("file", selectedFile);
      form.append("userEmail", email);
      // optionally capture target role / JD
      // form.append("targetRole", role || "");
      // form.append("jobDescription", jd || "");

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: form,
      });
      console.log("response received", res);

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Failed to analyze");
      }

      const { id } = await res.json();

      // keep your UX + email-sent page
      sessionStorage.setItem("resumeFileName", selectedFile.name);
      sessionStorage.setItem("userEmail", email);

      // You can route them to a “check your email” page
      router.push("/resume-checker/email-sent");
    } catch (e: any) {
      alert(e.message || "Couldn't analyze resume.");
    } finally {
      setSending(false);
    }
  };

  // const handleEmailSubmit = async () => {
  //   if (!validateEmail(email) || !selectedFile) return;

  //   try {
  //     setSending(true);

  //     // (Optional) create your report + token here and pass magicLink
  //     //   const magicLink = `${
  //     //     process.env.NEXT_PUBLIC_APP_URL ?? ""
  //     //   }/resume-checker/results`;

  //     const res = await fetch("/api/send-resume-email", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         to: email,
  //         //   magicLink, // or omit and let server build it
  //       }),
  //     });

  //     if (!res.ok) {
  //       const j = await res.json().catch(() => ({}));
  //       throw new Error(j.error || "Failed to send");
  //     }

  //     // keep your existing UX
  //     sessionStorage.setItem("resumeFileName", selectedFile.name);
  //     sessionStorage.setItem("userEmail", email);
  //     setShowEmailModal(false);
  //     window.scrollTo(0, 0);
  //     router.push("/resume-checker/email-sent");
  //   } catch (e: any) {
  //     alert(e.message || "Couldn't send email.");
  //   } finally {
  //     setSending(false);
  //   }
  // };

  //   const handleEmailSubmit = () => {
  //     if (email && selectedFile) {
  //       sessionStorage.setItem("resumeFileName", selectedFile.name);
  //       sessionStorage.setItem("userEmail", email);
  //       setShowEmailModal(false);
  //       window.scrollTo(0, 0);
  //       router.push("/resume-checker/results");
  //     }
  //   };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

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
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Get Your Resume Score in Seconds
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Upload your resume and receive an instant ATS-friendly score with
            actionable feedback to land more interviews
          </p>
        </div>

        <div className="mb-12">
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

        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-r from-emerald-50 via-blue-50 to-purple-50 border border-slate-200 rounded-xl p-6">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-6 md:gap-12">
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm">
                    Instant Analysis
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Results in 60 seconds
                  </p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-slate-300" />

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm">
                    ATS-Optimized
                  </p>
                  <p className="text-xs text-muted-foreground">95% pass rate</p>
                </div>
              </div>

              <div className="hidden md:block w-px h-12 bg-slate-300" />

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-foreground text-sm">
                    100% Free
                  </p>
                  <p className="text-xs text-muted-foreground">
                    No credit card needed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <Card className="max-w-2xl mx-auto bg-white border-slate-200">
          <CardContent className="pt-8 pb-8">
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                isDragging
                  ? "border-emerald-500 bg-emerald-50"
                  : selectedFile
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-slate-300 bg-slate-50"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                id="resume-upload"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={handleFileSelect}
              />

              {selectedFile ? (
                <div className="space-y-4">
                  <div className="h-16 w-16 rounded-full bg-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground mb-1">
                      File Selected
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedFile.name}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() =>
                      document.getElementById("resume-upload")?.click()
                    }
                  >
                    Choose Different File
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="h-16 w-16 rounded-full bg-slate-200 flex items-center justify-center mx-auto">
                    <Upload className="h-8 w-8 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-foreground mb-1">
                      Drag and drop your resume here
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">or</p>
                    <Button
                      onClick={() =>
                        document.getElementById("resume-upload")?.click()
                      }
                      variant="outline"
                    >
                      Browse Files
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Supported formats: PDF, DOC, DOCX (Max 10MB)
                  </p>
                </div>
              )}
            </div>

            <Button
              className="w-full mt-6 h-12 text-base bg-emerald-600 hover:bg-emerald-700"
              disabled={!selectedFile}
              onClick={handleGradeResume}
            >
              Grade my Resume for Free
            </Button>
          </CardContent>
        </Card>

        <div className="mt-20 relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12">
          {/* Decorative elements */}
          <div className="absolute top-8 left-8 w-8 h-8">
            <div className="absolute top-0 left-0 w-6 h-6 bg-amber-400 rounded-sm rotate-45 opacity-80" />
            <div className="absolute top-4 left-4 w-3 h-3 bg-amber-400 rounded-sm rotate-45 opacity-60" />
          </div>
          <div className="absolute top-1/4 right-12 w-24 h-24 bg-slate-700 rounded-full opacity-20" />
          <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-slate-700 rounded-full opacity-10" />
          <div className="absolute top-1/3 right-8 w-4 h-4 bg-white rounded-full opacity-30" />
          <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-white rounded-full opacity-20" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 text-center">
              See What You'll Get
            </h2>
            <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
              Our AI analyzes every section of your resume and provides a
              detailed breakdown of what's working and what needs improvement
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
                      <p className="font-semibold text-slate-900">Education</p>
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

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by job seekers at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-xl font-bold text-slate-600">Google</div>
            <div className="text-xl font-bold text-slate-600">Microsoft</div>
            <div className="text-xl font-bold text-slate-600">Amazon</div>
            <div className="text-xl font-bold text-slate-600">Meta</div>
            <div className="text-xl font-bold text-slate-600">Apple</div>
          </div>
        </div>
      </main>

      {/* Social Proof Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-auto z-50 animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-4 flex items-center gap-3 max-w-md">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <p className="text-sm text-slate-700 flex-1">
              <span className="font-semibold">57 Job Seekers</span> have used
              this tool in the past 24 hours
            </p>
            <button
              onClick={() => setShowToast(false)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Close notification"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <Dialog open={showEmailModal} onOpenChange={setShowEmailModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center">
                <Mail className="h-8 w-8 text-emerald-600" />
              </div>
            </div>
            <DialogTitle className="text-center text-2xl">
              Almost there!
            </DialogTitle>
            <DialogDescription className="text-center text-base">
              We'll analyze your resume and send your personalized score and
              insights directly to your inbox within minutes.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && email) {
                    if (validateEmail(email)) {
                      handleEmailSubmit();
                    } else {
                      alert("Please enter a valid email address.");
                    }
                  }
                }}
              />
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
              <p className="text-sm text-emerald-800 text-center">
                Your resume and email are secure. We never share your
                information with third parties.
              </p>
            </div>
            <Button
              className="w-full h-11 bg-emerald-600 hover:bg-emerald-700"
              onClick={handleEmailSubmit}
              disabled={!validateEmail(email)}
            >
              {sending ? "Sending..." : "Get My Free Resume Score"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
