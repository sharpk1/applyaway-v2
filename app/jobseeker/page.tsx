"use client";

import { useState, useMemo } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import {
  ExternalLink,
  FileText,
  User,
  Settings,
  LogOut,
  MoreHorizontal,
  MapPin,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Plus,
  MessageCircle,
  UserCog,
  Eye,
  UserPlus,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Mock data for applied jobs
const initialAppliedJobs = [
  {
    id: 1,
    jobTitle: "Senior Frontend Developer",
    company: "Netflix",
    location: "San Francisco, CA",
    isRemote: true,
    jobLink: "https://techcorp.com/jobs/senior-frontend",
    screenshotsLink: "https://screenshots.com/job-1",
    applicationStatus: "applied",
    needsUserInput: false,
    appliedDate: "2024-01-15",
    extraQuestions: [],
    applicationDetails: {
      screenshots: [
        {
          name: "Application Form - Page 1",
          url: "/job-application-form-page-1.png",
        },
        {
          name: "Application Form - Page 2",
          url: "/job-application-form-page-2.png",
        },
      ],
      assistantInputs: {
        personalInfo: {
          name: "John Doe",
          email: "john.doe@email.com",
          phone: "(555) 123-4567",
          address: "123 Main St, San Francisco, CA 94102",
        },
        experience:
          "5+ years of frontend development experience with React, TypeScript, and modern web technologies.",
        coverLetter:
          "I am excited to apply for the Senior Frontend Developer position at Netflix...",
        customAnswers: [
          {
            question: "Why do you want to work at Netflix?",
            answer:
              "Netflix's commitment to innovation and creating exceptional user experiences aligns perfectly with my career goals.",
          },
        ],
      },
    },
  },
  {
    id: 2,
    jobTitle: "Full Stack Engineer",
    company: "Stripe",
    location: "New York, NY",
    isRemote: false,
    jobLink: "https://startupxyz.com/careers/fullstack",
    screenshotsLink: "https://screenshots.com/job-2",
    applicationStatus: "not_applied",
    needsUserInput: true,
    appliedDate: "2024-01-12",
    extraQuestions: [
      {
        id: 1,
        question: "Why are you interested in working at Stripe?",
        type: "free_response",
        required: true,
      },
      {
        id: 2,
        question: "What is your preferred work arrangement?",
        type: "multiple_choice",
        options: ["Remote", "Hybrid", "In-office", "Flexible"],
        required: true,
      },
      {
        id: 3,
        question: "How many years of experience do you have with React?",
        type: "multiple_choice",
        options: ["Less than 1 year", "1-2 years", "3-5 years", "5+ years"],
        required: false,
      },
    ],
    applicationDetails: {
      screenshots: [],
      assistantInputs: {
        personalInfo: {},
        experience: "",
        coverLetter: "",
        customAnswers: [],
      },
    },
  },
  {
    id: 3,
    jobTitle: "React Developer",
    company: "Airbnb",
    location: "Austin, TX",
    isRemote: true,
    jobLink: "https://digitalsolutions.com/jobs/react-dev",
    screenshotsLink: "https://screenshots.com/job-3",
    applicationStatus: "not_applied",
    needsUserInput: null,
    appliedDate: "2024-01-10",
    extraQuestions: [],
    applicationDetails: {
      screenshots: [],
      assistantInputs: {
        personalInfo: {},
        experience: "",
        coverLetter: "",
        customAnswers: [],
      },
    },
  },
  {
    id: 4,
    jobTitle: "Software Engineer",
    company: "Microsoft",
    location: "Seattle, WA",
    isRemote: true,
    jobLink: "https://innovatelab.com/careers/software-engineer",
    screenshotsLink: "https://screenshots.com/job-4",
    applicationStatus: "applied",
    needsUserInput: false,
    appliedDate: "2024-01-08",
    extraQuestions: [],
    applicationDetails: {
      screenshots: [],
      assistantInputs: {
        personalInfo: {},
        experience: "",
        coverLetter: "",
        customAnswers: [],
      },
    },
  },
  {
    id: 5,
    jobTitle: "Frontend Specialist",
    company: "Shopify",
    location: "Remote",
    isRemote: true,
    jobLink: "https://webflowco.com/jobs/frontend-specialist",
    screenshotsLink: "https://screenshots.com/job-5",
    applicationStatus: "applied",
    needsUserInput: false,
    appliedDate: "2024-01-05",
    extraQuestions: [],
    applicationDetails: {
      screenshots: [],
      assistantInputs: {
        personalInfo: {},
        experience: "",
        coverLetter: "",
        customAnswers: [],
      },
    },
  },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case "applied":
      return (
        <Badge
          variant="secondary"
          className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
        >
          <CheckCircle className="w-3 h-3 mr-1" />
          Applied
        </Badge>
      );
    case "not_applied":
      return (
        <Badge
          variant="secondary"
          className="bg-blue-100 text-blue-800 hover:bg-blue-200"
        >
          <Clock className="w-3 h-3 mr-1" />
          Not Applied
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getStatusStats = (jobs: typeof initialAppliedJobs) => {
  const stats = jobs.reduce((acc, job) => {
    acc[job.applicationStatus] = (acc[job.applicationStatus] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const needsInput = jobs.filter((job) => job.needsUserInput === true).length;

  return {
    total: jobs.length,
    applied: stats.applied || 0,
    notApplied: stats.not_applied || 0,
    needsInput,
  };
};

export default function Dashboard() {
  const [jobs, setJobs] = useState(initialAppliedJobs);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [remoteFilter, setRemoteFilter] = useState("all");
  const [inputFilter, setInputFilter] = useState("all");
  const [showActionModal, setShowActionModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<
    (typeof initialAppliedJobs)[0] | null
  >(null);
  const [questionAnswers, setQuestionAnswers] = useState<
    Record<number, string>
  >({});
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [detailsJob, setDetailsJob] = useState<
    (typeof initialAppliedJobs)[0] | null
  >(null);

  const monthlyProgress = {
    applied: 5,
    target: 100,
    percentage: (5 / 100) * 100,
  };

  const filteredJobs = useMemo(() => {
    return jobs
      .filter((job) => {
        const matchesSearch =
          job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.location.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
          statusFilter === "all" || job.applicationStatus === statusFilter;
        const matchesRemote =
          remoteFilter === "all" ||
          (remoteFilter === "remote" && job.isRemote) ||
          (remoteFilter === "onsite" && !job.isRemote);
        const matchesInput =
          inputFilter === "all" ||
          (inputFilter === "needs_input" && job.needsUserInput === true) ||
          (inputFilter === "complete" && job.needsUserInput === false);

        return matchesSearch && matchesStatus && matchesRemote && matchesInput;
      })
      .sort((a, b) => {
        if (
          a.applicationStatus === "not_applied" &&
          b.applicationStatus === "applied"
        )
          return -1;
        if (
          a.applicationStatus === "applied" &&
          b.applicationStatus === "not_applied"
        )
          return 1;
        return 0;
      });
  }, [jobs, searchTerm, statusFilter, remoteFilter, inputFilter]);

  const stats = getStatusStats(filteredJobs);

  const handleActionRequired = (job: (typeof initialAppliedJobs)[0]) => {
    setSelectedJob(job);
    setQuestionAnswers({});
    setShowActionModal(true);
  };

  const handleViewDetails = (job: (typeof initialAppliedJobs)[0]) => {
    setDetailsJob(job);
    setShowDetailsModal(true);
  };

  const handleSubmitAnswers = () => {
    if (!selectedJob) return;

    setJobs((prevJobs) =>
      prevJobs.map((job) =>
        job.id === selectedJob.id ? { ...job, needsUserInput: false } : job
      )
    );

    setShowActionModal(false);
    setSelectedJob(null);
    setQuestionAnswers({});
  };

  const handleAnswerChange = (questionId: number, answer: string) => {
    setQuestionAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Building2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-serif font-bold text-foreground">
                ApplyAway
              </h1>
            </div>

            <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-lg p-1">
              <Button
                variant="default"
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700"
              >
                Job Seeker
              </Button>
              <Link href="/assistant">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-600 hover:text-slate-900"
                >
                  Assistant
                </Button>
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">
                {monthlyProgress.applied} / {monthlyProgress.target} jobs this
                month
              </div>
              <div className="w-32 bg-slate-200 rounded-full h-2 mt-1">
                <div
                  className="bg-emerald-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${monthlyProgress.percentage}%` }}
                ></div>
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatar.png" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <main className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <Card className="flex-1 bg-white border-slate-200">
            <CardHeader className="bg-white">
              <CardTitle className="font-serif">
                Job Application Overview
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">
                    {stats.total}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <FileText className="h-3 w-3" />
                    Total Jobs
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-emerald-600">
                    {stats.applied}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <CheckCircle className="h-3 w-3" />
                    Applied
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.notApplied}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    Not Applied
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {stats.needsInput}
                  </div>
                  <div className="text-sm text-muted-foreground flex items-center justify-center gap-1 mt-1">
                    <AlertCircle className="h-3 w-3" />
                    Needs Input
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col gap-3 lg:w-48">
            <Button className="h-12 bg-emerald-600 hover:bg-emerald-700">
              <Plus className="h-4 w-4 mr-2" />
              Submit Job to Queue
            </Button>
            <Button variant="outline" className="h-12 bg-transparent">
              <MessageCircle className="h-4 w-4 mr-2" />
              Chat
            </Button>
            <Button variant="outline" className="h-12 bg-transparent">
              <UserCog className="h-4 w-4 mr-2" />
              My Preferences
            </Button>
            <Link href="/onboarding">
              <Button variant="outline" className="h-12 bg-transparent w-full">
                <UserPlus className="h-4 w-4 mr-2" />
                Complete Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Jobs Table */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="font-serif">Job Applications</CardTitle>
            <div className="flex flex-col gap-4 md:flex-row md:items-center mt-4">
              <div className="relative w-full md:flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search jobs, companies, or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex flex-col w-full gap-2 md:flex-row md:w-auto">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full md:w-[140px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="applied">Applied</SelectItem>
                    <SelectItem value="not_applied">Not Applied</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={remoteFilter} onValueChange={setRemoteFilter}>
                  <SelectTrigger className="w-full md:w-[120px]">
                    <SelectValue placeholder="Remote" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="remote">Remote</SelectItem>
                    <SelectItem value="onsite">On-site</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={inputFilter} onValueChange={setInputFilter}>
                  <SelectTrigger className="w-full md:w-[140px]">
                    <SelectValue placeholder="Input" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Jobs</SelectItem>
                    <SelectItem value="needs_input">Needs Input</SelectItem>
                    <SelectItem value="complete">Complete</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Remote</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>User Input</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.map((job) => (
                  <TableRow key={job.id} className="bg-white hover:bg-slate-50">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span>{job.jobTitle}</span>
                        <Button variant="ghost" size="sm" asChild>
                          <a
                            href={job.jobLink}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-slate-600" />
                        {job.company}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-slate-600" />
                        {job.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      {job.isRemote ? (
                        <Badge
                          variant="secondary"
                          className="bg-purple-100 text-purple-800"
                        >
                          Remote
                        </Badge>
                      ) : (
                        <Badge variant="outline">On-site</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(job.applicationStatus)}
                    </TableCell>
                    <TableCell>
                      {job.applicationStatus === "applied" ? (
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-600" />
                          {new Date(job.appliedDate).toLocaleDateString()}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      {job.needsUserInput === true ? (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleActionRequired(job)}
                          className="h-6 px-2 text-xs"
                        >
                          Action Required
                        </Button>
                      ) : job.needsUserInput === false ? (
                        <Badge
                          variant="outline"
                          className="bg-white text-green-700 border-green-200"
                        >
                          Complete
                        </Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleViewDetails(job)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>
                              Edit Application
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Withdraw Application
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {filteredJobs.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No jobs match your current filters.</p>
                <p className="text-sm">
                  Try adjusting your search or filter criteria.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Action Required modal */}
      <Dialog open={showActionModal} onOpenChange={setShowActionModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-600" />
              Complete Application Questions
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              {selectedJob &&
                `${selectedJob.jobTitle} at ${selectedJob.company}`}
            </p>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {selectedJob?.extraQuestions.map((question, index) => (
              <div key={question.id} className="space-y-3">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded">
                    Q{index + 1}
                  </span>
                  {question.question}
                  {question.required && <span className="text-red-500">*</span>}
                </Label>

                {question.type === "free_response" ? (
                  <Textarea
                    placeholder="Enter your response..."
                    value={questionAnswers[question.id] || ""}
                    onChange={(e) =>
                      handleAnswerChange(question.id, e.target.value)
                    }
                    className="min-h-[100px] border border-slate-300"
                  />
                ) : (
                  <RadioGroup
                    value={questionAnswers[question.id] || ""}
                    onValueChange={(value) =>
                      handleAnswerChange(question.id, value)
                    }
                  >
                    {question.options?.map((option) => (
                      <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem
                          value={option}
                          id={`${question.id}-${option}`}
                        />
                        <Label
                          htmlFor={`${question.id}-${option}`}
                          className="text-sm"
                        >
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={() => setShowActionModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmitAnswers}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Submit Answers
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* View Details modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-emerald-600" />
              Application Details
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              {detailsJob && `${detailsJob.jobTitle} at ${detailsJob.company}`}
            </p>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Job Information */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Building2 className="h-5 w-5 text-emerald-600" />
                Job Information
              </h3>
              <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    Position
                  </Label>
                  <p className="text-sm">{detailsJob?.jobTitle}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    Company
                  </Label>
                  <p className="text-sm">{detailsJob?.company}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    Location
                  </Label>
                  <p className="text-sm">{detailsJob?.location}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-600">
                    Work Type
                  </Label>
                  <p className="text-sm">
                    {detailsJob?.isRemote ? "Remote" : "On-site"}
                  </p>
                </div>
              </div>
            </div>

            {/* Application Screenshots */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-600" />
                Application Screenshots
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {detailsJob?.applicationDetails?.screenshots.map(
                  (screenshot, index) => (
                    <div key={index} className="space-y-2">
                      <Label className="text-sm font-medium">
                        {screenshot.name}
                      </Label>
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src={screenshot.url || "/placeholder.svg"}
                          alt={screenshot.name}
                          className="w-full h-48 object-cover"
                        />
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Assistant Inputs */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <User className="h-5 w-5 text-emerald-600" />
                Information Provided by Assistant
              </h3>
              <div className="space-y-4">
                {/* Personal Information */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <Label className="text-sm font-medium text-slate-600 mb-2 block">
                    Personal Information
                  </Label>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <strong>Name:</strong>{" "}
                      {
                        detailsJob?.applicationDetails?.assistantInputs
                          .personalInfo.name
                      }
                    </div>
                    <div>
                      <strong>Email:</strong>{" "}
                      {
                        detailsJob?.applicationDetails?.assistantInputs
                          .personalInfo.email
                      }
                    </div>
                    <div>
                      <strong>Phone:</strong>{" "}
                      {
                        detailsJob?.applicationDetails?.assistantInputs
                          .personalInfo.phone
                      }
                    </div>
                    <div>
                      <strong>Address:</strong>{" "}
                      {
                        detailsJob?.applicationDetails?.assistantInputs
                          .personalInfo.address
                      }
                    </div>
                  </div>
                </div>

                {/* Experience */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <Label className="text-sm font-medium text-slate-600 mb-2 block">
                    Experience Summary
                  </Label>
                  <p className="text-sm">
                    {detailsJob?.applicationDetails?.assistantInputs.experience}
                  </p>
                </div>

                {/* Cover Letter */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <Label className="text-sm font-medium text-slate-600 mb-2 block">
                    Cover Letter
                  </Label>
                  <p className="text-sm">
                    {
                      detailsJob?.applicationDetails?.assistantInputs
                        .coverLetter
                    }
                  </p>
                </div>

                {/* Custom Answers */}
                {detailsJob?.applicationDetails?.assistantInputs.customAnswers.map(
                  (answer, index) => (
                    <div key={index} className="p-4 bg-slate-50 rounded-lg">
                      <Label className="text-sm font-medium text-slate-600 mb-2 block">
                        {answer.question}
                      </Label>
                      <p className="text-sm">{answer.answer}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={() => setShowDetailsModal(false)}
            >
              Close
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700">
              <a
                href={detailsJob?.jobLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Original Job Posting
              </a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
