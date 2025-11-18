"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FileText,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Sparkles,
  Calendar,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import LogRocket from "logrocket";

interface SectionScore {
  name: string;
  score: number;
  status: "excellent" | "good" | "needs-work";
  feedback: string;
  suggestions: string[];
  strongPoints?: string[];
}

interface Analysis {
  _id: string;
  contactInformation: any;
  professionalSummary: any;
  workHistory: any;
  skills: any;
  education: any;
  overallScore: number;
  overallStatus: string;
}

export default function ResumeAnalysis() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  console.log("Search Params:", Array.from(searchParams.entries()));
  const params = useParams(); // ✅ from the dynamic segment
  console.log("Route Params:", params);
  const analysisId = params?.id as string;
  useEffect(() => {
    if (!analysisId) return; // guard on first render
    (async () => {
      LogRocket.track("resume_analysis_view");
      try {
        const res = await fetch(`/api/analysis/${analysisId}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to load analysis");
        const data = await res.json();
        setAnalysis(data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [analysisId]);
  // useEffect(() => {
  //   async function fetchAnalysis() {
  //     try {
  //       // Try to get ID from sessionStorage first, then URL
  //       // const id = sessionStorage.getItem("analysisId") || analysisId;

  //       // if (!id) {
  //       //   router.push("/resume-checker");
  //       //   return;
  //       // }

  //       const res = await fetch(`/api/analysis/${analysisId}`);
  //       if (!res.ok) {
  //         throw new Error("Failed to load analysis");
  //       }

  //       const data = await res.json();
  //       setAnalysis(data);
  //     } catch (err: any) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }

  //   fetchAnalysis();
  // }, [router, analysisId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent":
        return "text-emerald-600 bg-emerald-100";
      case "good":
        return "text-blue-600 bg-blue-100";
      case "needs-work":
        return "text-red-600 bg-red-100";
      default:
        return "text-slate-600 bg-slate-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excellent":
      case "good":
        return <CheckCircle className="h-5 w-5" />;
      case "needs-work":
        return <AlertCircle className="h-5 w-5" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-emerald-600 mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">
            Loading your analysis...
          </p>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Analysis Not Found</h2>
          <p className="text-muted-foreground mb-4">
            {error || "We couldn't find this analysis."}
          </p>
          <Link href="/resume-checker">
            <Button>Try Again</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Transform the data to match your component's expected format
  const sectionScores: SectionScore[] = [
    {
      name: "Contact Information",
      score: analysis.contactInformation.score,
      status: analysis.contactInformation.status,
      feedback: analysis.contactInformation.feedback,
      suggestions: analysis.contactInformation.suggestions || [],
      strongPoints: analysis.contactInformation.strongPoints || [],
    },
    {
      name: "Professional Summary",
      score: analysis.professionalSummary.score,
      status: analysis.professionalSummary.status,
      feedback: analysis.professionalSummary.feedback,
      suggestions: analysis.professionalSummary.suggestions || [],
      strongPoints: analysis.professionalSummary.strongPoints || [],
    },
    {
      name: "Work History",
      score: analysis.workHistory.score,
      status: analysis.workHistory.status,
      feedback: analysis.workHistory.feedback,
      suggestions: analysis.workHistory.suggestions || [],
      strongPoints: analysis.workHistory.strongPoints || [],
    },
    {
      name: "Skills",
      score: analysis.skills.score,
      status: analysis.skills.status,
      feedback: analysis.skills.feedback,
      suggestions: analysis.skills.suggestions || [],
      strongPoints: analysis.skills.strongPoints || [],
    },
    {
      name: "Education",
      score: analysis.education.score,
      status: analysis.education.status,
      feedback: analysis.education.feedback,
      suggestions: analysis.education.suggestions || [],
      strongPoints: analysis.education.strongPoints || [],
    },
  ];

  // Collect all strong points from all sections
  const strongPoints = sectionScores
    .flatMap((section) => section.strongPoints || [])
    .slice(0, 6); // Limit to 6 points

  const overallScore = analysis.overallScore;
  const scoreStatus = analysis.overallStatus;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Keep all your existing JSX but use the real data */}
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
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

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Rest of your existing JSX - it will now use the real data */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 mb-6">
            <Sparkles className="h-10 w-10 text-emerald-600" />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Your Resume Analysis
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here's a detailed breakdown of your resume's strengths and areas for
            improvement
          </p>
        </div>

        {/* Overall Score Card - now using real data */}
        <Card className="mb-8 border-2 border-slate-200 shadow-lg">
          <CardContent className="pt-8 pb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-2">
                  Overall Resume Score
                </h2>
                <p className="text-muted-foreground mb-4">
                  {overallScore >= 85
                    ? "Your resume is excellent!"
                    : overallScore >= 70
                    ? "Your resume is performing well"
                    : "Your resume needs improvement"}
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                      scoreStatus
                    )}`}
                  >
                    {getStatusIcon(scoreStatus)}
                    {scoreStatus === "excellent"
                      ? "Excellent"
                      : scoreStatus === "good"
                      ? "Good"
                      : "Needs Work"}
                  </span>
                </div>
              </div>

              <div className="relative w-40 h-40 flex-shrink-0">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-slate-200"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${
                      2 * Math.PI * 70 * (1 - overallScore / 100)
                    }`}
                    className="text-emerald-600"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-slate-900">
                    {overallScore}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600 uppercase">
                    {scoreStatus}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Keep the rest of your existing JSX for sections and strong points */}
        {/* The data is now coming from the real analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-serif font-bold text-foreground mb-6">
            Section-by-Section Analysis
          </h2>
          <div className="space-y-4">
            {sectionScores.map((section, index) => (
              <Card key={index} className="border-slate-200">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-lg">
                          {section.name}
                        </CardTitle>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            section.status
                          )}`}
                        >
                          {getStatusIcon(section.status)}
                          {section.score}/100
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {section.feedback}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                {section.suggestions.length > 0 && (
                  <CardContent>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-emerald-600" />
                        Suggestions for Improvement
                      </h4>
                      <ul className="space-y-2">
                        {section.suggestions.map((suggestion, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <span className="text-emerald-600 mt-1">•</span>
                            <span>{suggestion}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>

        {strongPoints.length > 0 && (
          <Card className="mb-8 bg-emerald-50 border-emerald-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emerald-900">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                What's Working Well
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {strongPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-emerald-900">{point}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Your existing CTA section */}
        <Card className="bg-gradient-to-br from-emerald-600 to-emerald-700 border-0 text-white">
          <CardContent className="pt-8 pb-8">
            <div className="text-center">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3">
                Want Expert Help Optimizing Your Resume?
              </h2>
              <p className="text-emerald-50 mb-6 max-w-2xl mx-auto">
                Book a free consultation with our career experts. We'll review
                your resume in detail and create a personalized action plan to
                help you land more interviews.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Link href="/">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="bg-white text-emerald-700 hover:bg-emerald-50"
                  >
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Free Consultation
                  </Button>
                </Link>
                <Link href="/">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-emerald-600 hover:text-white bg-transparent"
                  >
                    Learn About ApplyAway
                  </Button>
                </Link>
              </div>
              <p className="text-emerald-100 text-sm mt-4">
                Join 10,000+ job seekers who've improved their resumes with
                ApplyAway
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
