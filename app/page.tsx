"use client";

import type React from "react";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowRight,
  CheckCircle,
  Star,
  Briefcase,
  Calendar,
  Phone,
  X,
  Flame,
  ThumbsUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { WaitlistModal } from "@/components/WaitlistModal";
import Image from "next/image";
import { useIsMobile } from "@/hooks/use-mobile";
import LogRocket from "logrocket";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    currentRole: "",
    tier: "",
    // consent: false, // Add consent here
  });
  const [consentChecked, setConsentChecked] = useState(false);
  const [showSocialProof, setShowSocialProof] = useState(false);

  const isMobile = useIsMobile();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSocialProof(true);
    }, 3000); // Show after 3 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const form = e.target as HTMLFormElement;
    const formDataObj = new FormData(form);

    const submissionData = {
      firstName: formDataObj.get("firstName") as string,
      lastName: formDataObj.get("lastName") as string,
      email: formDataObj.get("email") as string,
      phone: formDataObj.get("phone") as string,
      currentRole: formDataObj.get("currentRole") as string,
      tier: formDataObj.get("tier") as string,
      consent: consentChecked,
      submittedAt: new Date().toISOString(),
      website: (formDataObj.get("website") as string) || "",
    };

    setShowConfirmation(true);
    try {
      // Send data to your API route
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(submissionData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Email sent successfully:", result);

      // Show success confirmation
      setShowConfirmation(true);
    } catch (error) {
      console.error("Failed to send email:", error);
      // Optionally show an error message to the user
      alert("Failed to submit. Please try again.");
    }
  };

  const handleModalClose = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setShowConfirmation(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        currentRole: "",
        tier: "",
      });
      setConsentChecked(false); // Add this line
    }
  };

  const handleModalOpenChange = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setShowConfirmation(false);
      setConsentChecked(false); // optional
    }
  };
  return (
    <div className="min-h-screen bg-background">
      <WaitlistModal
        isOpen={isModalOpen}
        onOpenChange={handleModalOpenChange}
        showConfirmation={showConfirmation}
        onSubmit={handleFormSubmit}
        consentChecked={consentChecked}
        setConsentChecked={setConsentChecked}
      />

      {showSocialProof && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm animate-in slide-in-from-bottom-5 duration-500">
          <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-5 relative">
            <button
              onClick={() => setShowSocialProof(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Flame className="w-7 h-7 text-blue-600" />
                </div>
              </div>

              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2 mb-3">
                  <ThumbsUp className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-gray-700">
                    It's popular
                  </span>
                </div>

                <p className="text-gray-900 text-[15px] leading-snug">
                  <span className="font-bold text-blue-600">72 people</span>{" "}
                  started working with ApplyAway in the last{" "}
                  <span className="font-semibold">3 days</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-bold text-foreground">
                ApplyAway
              </span>
            </div>
            <div className="flex items-center space-x-4" hidden={isMobile}>
              <Button
                onClick={() => {
                  LogRocket.track("Request Consultation Clicked position 1");
                  setIsModalOpen(true);
                }}
              >
                Request Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge
              variant="default"
              className="mb-6 bg-primary text-primary-foreground"
            >
              Streamline Your Job Search
            </Badge>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-foreground">
                  1000+ Job Seekers Helped
                </span>
              </div>
              <div className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-foreground">
                  9/10 Land a Job in 90 Days
                </span>
              </div>
            </div>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
              Skip the Job Boards,{" "}
              <span className="text-primary">Get Interviews Faster</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
              Your first 80 applications done for you this week by real
              assistants.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button
                size="lg"
                className="text-lg px-8"
                onClick={() => {
                  LogRocket.track("Request Consultation Clicked position 2");
                  setIsModalOpen(true);
                }}
              >
                Request Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-transparent"
                onClick={() => {
                  document.getElementById("how-it-works")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                How it Works
              </Button>
            </div>
            <div className="flex justify-center mb-8">
              <p className="text-sm text-muted-foreground">
                ✅ No contracts • Cancel anytime • 100% satisfaction guarantee
              </p>
            </div>
            <div className="mb-12 mt-24">
              <p className="text-center text-sm text-muted-foreground mb-6">
                Trusted by Job Seekers from Top Companies like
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

            {/* <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-4 shadow-sm border border-orange-200 bg-orange-50/50">
                <h3 className="font-semibold text-base mb-1 text-orange-800">
                  A message from the founder:
                </h3>
                <p className="text-sm text-orange-700">
                  We're currently experiencing high demand for our services.
                  Join our waitlist and we'll reach out in a week or less. We're
                  working hard to onboard new job seekers as quickly as
                  possible.
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Get started in three simple steps and let our professional
              assistants handle your job applications.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step 1: Submit Resume */}
            <Card className="relative overflow-hidden bg-white">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                      1
                    </div>
                  </div>
                  <CardTitle className="text-xl">Submit Your Resume</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Upload your resume and professional information to get
                  started.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Upload Resume</h4>
                      <p className="text-sm text-muted-foreground">
                        Share your professional background and experience.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Complete Profile</h4>
                      <p className="text-sm text-muted-foreground">
                        Add contact details and professional links.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 2: Set Preferences */}
            <Card className="relative overflow-hidden bg-white">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                      2
                    </div>
                  </div>
                  <CardTitle className="text-xl">Set Job Preferences</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Define your ideal job criteria and career goals.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Target Roles</h4>
                      <p className="text-sm text-muted-foreground">
                        Specify job titles and positions you're interested in.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Location & Salary</h4>
                      <p className="text-sm text-muted-foreground">
                        Set preferred locations and salary expectations.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step 3: Assistant Applies */}
            <Card className="relative overflow-hidden bg-white">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                      3
                    </div>
                  </div>
                  <CardTitle className="text-xl">Assistant Applies</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Our professional assistants start applying to jobs for you.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Automated Applications</h4>
                      <p className="text-sm text-muted-foreground">
                        Assistants submit applications on your behalf.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Real-time Updates</h4>
                      <p className="text-sm text-muted-foreground">
                        Track progress and get notified of responses.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="text-lg px-8"
              onClick={() => {
                LogRocket.track("Request Consultation Clicked position 3");
                setIsModalOpen(true);
              }}
            >
              Request Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20" hidden={true}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Select the perfect package to accelerate your job search with
              professional assistance.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Professional Starter */}
            <Card className="relative bg-white">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">
                  Professional Starter
                </CardTitle>
                <div className="text-4xl font-bold text-primary mb-2">$199</div>
                <CardDescription className="text-base">
                  Perfect for getting started
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>80 targeted applications</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Basic resume + autofill</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>Weekly progress report</span>
                  </div>
                </div>
                <div className="pt-6">
                  <Button
                    className="w-full bg-transparent"
                    variant="outline"
                    onClick={() => {
                      LogRocket.track(
                        "Request Consultation Clicked position 4"
                      );
                      setIsModalOpen(true);
                    }}
                  >
                    Request Free Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Career Accelerator - Most Popular */}
            <Card className="relative border-primary shadow-lg scale-105 bg-white">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-4 py-1">
                  Most Popular
                </Badge>
              </div>
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl mb-2">
                  Career Accelerator
                </CardTitle>
                <div className="text-4xl font-bold text-primary mb-2">$399</div>
                <CardDescription className="text-base">
                  Best value for serious job seekers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>200+ targeted applications</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Cover letter templates (AI + VA assisted)</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Priority support</span>
                  </div>
                </div>
                <div className="pt-6">
                  <Button
                    className="w-full"
                    onClick={() => {
                      LogRocket.track(
                        "Request Consultation Clicked position 6"
                      );
                      setIsModalOpen(true);
                    }}
                  >
                    Request Free Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Premium Concierge */}
            <Card className="relative bg-white">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl mb-2">
                  Premium Concierge
                </CardTitle>
                <div className="text-4xl font-bold text-primary mb-2">$999</div>
                <CardDescription className="text-base">
                  Full-service career transformation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      500+ highly targeted applications across curated job
                      boards
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Custom resume + LinkedIn optimization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Personalized cover letters</span>
                  </div>
                </div>
                <div className="pt-6">
                  <Button
                    className="w-full bg-transparent"
                    variant="outline"
                    onClick={() => {
                      LogRocket.track(
                        "Request Consultation Clicked position 7"
                      );
                      setIsModalOpen(true);
                    }}
                  >
                    Request Free Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              All plans include dedicated assistant support and real-time
              progress tracking
            </p>
            <Button
              size="lg"
              className="text-lg px-8"
              onClick={() => {
                LogRocket.track("Request Consultation Clicked position 8");
                setIsModalOpen(true);
              }}
            >
              Request Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                2,500+
              </div>
              <div className="text-muted-foreground">
                Applications Submitted
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                85%
              </div>
              <div className="text-muted-foreground">Response Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                150+
              </div>
              <div className="text-muted-foreground">Active Assistants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                48hrs
              </div>
              <div className="text-muted-foreground">Average Turnaround</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-muted-foreground">
              Hear from job seekers and assistants who've found success on our
              platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "ApplyAway helped me land my dream job at a tech startup. The
                  assistant handled all the tedious application work while I
                  focused on interview prep."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <img
                      src="/jane1.jpg"
                      alt="Avatar"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold">Jane G.</div>
                    <div className="text-sm text-muted-foreground">
                      Marketing Specialist
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "I saved time and stress using ApplyAway. My assistant was
                  super responsive and tailored applications to my goals. They
                  genuinely wanted to me to be successful!"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                    <img
                      src="/kunal.png"
                      alt="Avatar"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold">Kunal S.</div>
                    <div className="text-sm text-muted-foreground">
                      Senior Software Engineer
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The automated tracking and personalized applications gave me
                  a huge advantage. I got noticeably more interviews than when I
                  was applying on my own."
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      AD
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold">Alex D.</div>
                    <div className="text-sm text-muted-foreground">
                      Marketing Manager
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Job Search?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Join thousands of job seekers who are already succeeding on
            ApplyAway.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg px-8"
              onClick={() => {
                LogRocket.track("Request Consultation Clicked position 9");
                setIsModalOpen(true);
              }}
            >
              Request Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-serif text-xl font-bold">ApplyAway</span>
              </div>
              <p className="text-muted-foreground">
                Connecting job seekers with professional assistants to
                streamline the application process.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">For Job Seekers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <button
                    onClick={() => {
                      LogRocket.track(
                        "Request Consultation Clicked position 10"
                      );
                      setIsModalOpen(true);
                    }}
                    className="hover:text-foreground transition-colors"
                  >
                    Request Free Consultation
                  </button>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 ApplyAway. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
