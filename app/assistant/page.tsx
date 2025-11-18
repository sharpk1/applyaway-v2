"use client";

import type React from "react";

import { useState, useMemo } from "react";
import Link from "next/link";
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
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText,
  User,
  Settings,
  LogOut,
  MapPin,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Search,
  Filter,
  Users,
  Target,
  UserCheck,
  Info,
  Eye,
  Plus,
  MessageCircle,
  HelpCircle,
  Upload,
  X,
  ImageIcon,
} from "lucide-react";

// Mock data for assigned applications
const initialAssignedApplications = [
  {
    id: 1,
    jobTitle: "Senior Frontend Developer",
    jobSeekerName: "Sarah Johnson",
    company: "Netflix",
    location: "San Francisco, CA",
    isRemote: true,
    status: "applied",
    inputStatus: "complete",
    applicationDate: "2024-01-20",
  },
  {
    id: 2,
    jobTitle: "Full Stack Engineer",
    jobSeekerName: "Mike Chen",
    company: "Stripe",
    location: "New York, NY",
    isRemote: false,
    status: "not_applied",
    inputStatus: "missing_info",
    applicationDate: "2024-01-18",
  },
  {
    id: 3,
    jobTitle: "React Developer",
    jobSeekerName: "Emily Davis",
    company: "Airbnb",
    location: "Austin, TX",
    isRemote: true,
    status: "needs_input",
    inputStatus: "complete",
    applicationDate: "2024-01-22",
  },
  {
    id: 4,
    jobTitle: "Software Engineer",
    jobSeekerName: "David Wilson",
    company: "Microsoft",
    location: "Seattle, WA",
    isRemote: true,
    status: "applied",
    inputStatus: "complete",
    applicationDate: "2024-01-16",
  },
  {
    id: 5,
    jobTitle: "Frontend Specialist",
    jobSeekerName: "Lisa Rodriguez",
    company: "Shopify",
    location: "Remote",
    isRemote: true,
    status: "not_applied",
    inputStatus: "missing_info",
    applicationDate: "2024-01-25",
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
    case "needs_input":
      return (
        <Badge
          variant="secondary"
          className="bg-orange-100 text-orange-800 hover:bg-orange-200"
        >
          <AlertCircle className="w-3 h-3 mr-1" />
          Needs Input
        </Badge>
      );
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getInputStatusBadge = (status: string) => {
  switch (status) {
    case "complete":
      return (
        <Badge
          variant="outline"
          className="bg-white text-green-700 border-green-200"
        >
          Complete
        </Badge>
      );
    case "missing_info":
      return <Badge variant="destructive">Job Seeker Action Required</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const getAssignmentStats = (
  applications: typeof initialAssignedApplications
) => {
  const stats = applications.reduce(
    (acc, app) => {
      if (app.status === "applied") acc.applied++;
      else if (app.status === "not_applied") acc.pending++;
      else if (app.status === "needs_input") acc.needsInput++;
      return acc;
    },
    { applied: 0, pending: 0, needsInput: 0 }
  );

  return {
    assigned: applications.length,
    applied: stats.applied,
    pending: stats.pending,
    needsInput: stats.needsInput,
  };
};

export default function AssistantDashboard() {
  const [assignedApplications, setAssignedApplications] = useState(
    initialAssignedApplications
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [jobSeekerFilter, setJobSeekerFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [remoteFilter, setRemoteFilter] = useState("all");
  const [assignedTo, setAssignedTo] = useState("sarah-johnson");
  const [isAddJobOpen, setIsAddJobOpen] = useState(false);
  const [isViewDetailsOpen, setIsViewDetailsOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<
    (typeof initialAssignedApplications)[0] | null
  >(null);
  const [wizardStep, setWizardStep] = useState(1);
  const [jobForm, setJobForm] = useState({
    jobTitle: "",
    company: "",
    location: "",
    jobUrl: "",
    isRemote: "false",
    jobSeeker: "sarah-johnson",
    notes: "",
  });
  const [applicationSettings, setApplicationSettings] = useState({
    markAsApplied: false,
    extraQuestions: [
      {
        question: "",
        type: "free_response" as "free_response" | "multiple_choice",
        options: [""],
      },
    ],
  });
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);

  const filteredApplications = useMemo(() => {
    return assignedApplications.filter((app) => {
      const matchesSearch =
        app.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.jobSeekerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.location.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesJobSeeker =
        jobSeekerFilter === "all" || app.jobSeekerName === jobSeekerFilter;
      const matchesStatus =
        statusFilter === "all" || app.status === statusFilter;
      const matchesRemote =
        remoteFilter === "all" ||
        (remoteFilter === "remote" && app.isRemote) ||
        (remoteFilter === "onsite" && !app.isRemote);

      const matchesAssignedTo =
        assignedTo === "all" ||
        app.jobSeekerName.toLowerCase().replace(" ", "-") === assignedTo ||
        app.jobSeekerName === assignedTo;

      return (
        matchesSearch &&
        matchesJobSeeker &&
        matchesStatus &&
        matchesRemote &&
        matchesAssignedTo
      );
    });
  }, [
    searchTerm,
    jobSeekerFilter,
    statusFilter,
    remoteFilter,
    assignedTo,
    assignedApplications,
  ]);

  const handleAddJob = () => {
    if (!jobForm.jobTitle || !jobForm.company || !jobForm.location) {
      alert("Please fill in all required fields");
      return;
    }

    const uniqueJobSeekers = Array.from(
      new Set(assignedApplications.map((app) => app.jobSeekerName))
    );

    const jobSeekerName =
      uniqueJobSeekers.find(
        (name) => name.toLowerCase().replace(" ", "-") === jobForm.jobSeeker
      ) || "Sarah Johnson";

    const hasExtraQuestions = applicationSettings.extraQuestions.some(
      (q) => q.question.trim() !== ""
    );
    const inputStatus = hasExtraQuestions ? "missing_info" : "complete";

    const newJob = {
      id: Math.max(...assignedApplications.map((app) => app.id)) + 1,
      jobTitle: jobForm.jobTitle,
      jobSeekerName: jobSeekerName,
      company: jobForm.company,
      location: jobForm.location,
      isRemote: jobForm.isRemote === "true",
      status: applicationSettings.markAsApplied
        ? ("applied" as const)
        : ("not_applied" as const),
      inputStatus: inputStatus,
      applicationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
    };

    setAssignedApplications((prev) => {
      const updated = [newJob, ...prev];
      return updated;
    });

    setIsAddJobOpen(false);
    setWizardStep(1);
    setJobForm({
      jobTitle: "",
      company: "",
      location: "",
      jobUrl: "",
      isRemote: "false",
      jobSeeker: "sarah-johnson",
      notes: "",
    });
    setApplicationSettings({
      markAsApplied: false,
      extraQuestions: [{ question: "", type: "free_response", options: [""] }],
    });
    setUploadedImages([]);
  };

  const handleNextStep = () => {
    if (!jobForm.jobTitle || !jobForm.company || !jobForm.location) {
      alert("Please fill in all required fields");
      return;
    }
    setWizardStep(2);
  };

  const handleBackStep = () => {
    setWizardStep(1);
  };

  const addExtraQuestion = () => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: [
        ...prev.extraQuestions,
        { question: "", type: "free_response", options: [""] },
      ],
    }));
  };

  const updateExtraQuestion = (index: number, field: string, value: any) => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: prev.extraQuestions.map((q, i) =>
        i === index ? { ...q, [field]: value } : q
      ),
    }));
  };

  const removeExtraQuestion = (index: number) => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: prev.extraQuestions.filter((_, i) => i !== index),
    }));
  };

  const addOption = (questionIndex: number) => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: prev.extraQuestions.map((q, i) =>
        i === questionIndex ? { ...q, options: [...q.options, ""] } : q
      ),
    }));
  };

  const updateOption = (
    questionIndex: number,
    optionIndex: number,
    value: string
  ) => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: prev.extraQuestions.map((q, i) =>
        i === questionIndex
          ? {
              ...q,
              options: q.options.map((opt, j) =>
                j === optionIndex ? value : opt
              ),
            }
          : q
      ),
    }));
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    setApplicationSettings((prev) => ({
      ...prev,
      extraQuestions: prev.extraQuestions.map((q, i) =>
        i === questionIndex
          ? {
              ...q,
              options: q.options.filter((_, j) => j !== optionIndex),
            }
          : q
      ),
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));
    setUploadedImages((prev) => [...prev, ...imageFiles]);
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleViewDetails = (
    application: (typeof initialAssignedApplications)[0]
  ) => {
    setSelectedApplication(application);
    setIsViewDetailsOpen(true);
  };

  return (
    <TooltipProvider>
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
                  ApplyAway Assistant
                </h1>
              </div>
              <div className="hidden md:flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                <Link href="/jobseeker">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-600 hover:text-slate-900"
                  >
                    Job Seeker
                  </Button>
                </Link>
                <Button
                  size="sm"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  Assistant
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatar.png" alt="Assistant" />
                      <AvatarFallback>VA</AvatarFallback>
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
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Jobs Assigned
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {getAssignmentStats(filteredApplications).assigned}
                    </p>
                  </div>
                  <Target className="h-8 w-8 text-slate-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Jobs Applied
                    </p>
                    <p className="text-2xl font-bold text-emerald-600">
                      {getAssignmentStats(filteredApplications).applied}
                    </p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-emerald-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Jobs Pending
                    </p>
                    <p className="text-2xl font-bold text-blue-600">
                      {getAssignmentStats(filteredApplications).pending}
                    </p>
                  </div>
                  <Clock className="h-8 w-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Jobs Needing Input
                    </p>
                    <p className="text-2xl font-bold text-orange-600">
                      {getAssignmentStats(filteredApplications).needsInput}
                    </p>
                  </div>
                  <AlertCircle className="h-8 w-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2 w-full md:flex-row md:w-auto">
              <Dialog
                open={isAddJobOpen}
                onOpenChange={(open) => {
                  setIsAddJobOpen(open);
                  if (!open) {
                    setWizardStep(1);
                  }
                }}
              >
                <DialogTrigger asChild>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full md:w-auto">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Job to Queue
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-hidden flex flex-col">
                  <DialogHeader className="flex-shrink-0">
                    <DialogTitle>
                      {wizardStep === 1
                        ? "Add Job to Queue - Job Details"
                        : "Add Job to Queue - Application Settings"}
                    </DialogTitle>
                    <DialogDescription>
                      {wizardStep === 1
                        ? "Enter the job details and requirements."
                        : "Configure application settings and additional questions."}
                    </DialogDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          wizardStep >= 1
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        1
                      </div>
                      <div
                        className={`h-1 w-8 ${
                          wizardStep >= 2 ? "bg-emerald-600" : "bg-slate-200"
                        }`}
                      />
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          wizardStep >= 2
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        2
                      </div>
                    </div>
                  </DialogHeader>

                  <div className="grid gap-4 py-4 overflow-y-auto flex-1">
                    {wizardStep === 1 && (
                      <>
                        <div className="grid gap-2">
                          <Label htmlFor="jobTitle">Job Title</Label>
                          <Input
                            id="jobTitle"
                            value={jobForm.jobTitle}
                            onChange={(e) =>
                              setJobForm({
                                ...jobForm,
                                jobTitle: e.target.value,
                              })
                            }
                            placeholder="e.g. Senior Frontend Developer"
                            className="border border-slate-300"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="company">Company</Label>
                          <Input
                            id="company"
                            value={jobForm.company}
                            onChange={(e) =>
                              setJobForm({
                                ...jobForm,
                                company: e.target.value,
                              })
                            }
                            placeholder="e.g. Netflix"
                            className="border border-slate-300"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={jobForm.location}
                            onChange={(e) =>
                              setJobForm({
                                ...jobForm,
                                location: e.target.value,
                              })
                            }
                            placeholder="e.g. San Francisco, CA"
                            className="border border-slate-300"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="jobUrl">Job URL</Label>
                          <Input
                            id="jobUrl"
                            type="url"
                            value={jobForm.jobUrl}
                            onChange={(e) =>
                              setJobForm({ ...jobForm, jobUrl: e.target.value })
                            }
                            placeholder="https://..."
                            className="border border-slate-300"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="isRemote">Work Type</Label>
                          <Select
                            value={jobForm.isRemote}
                            onValueChange={(value) =>
                              setJobForm({ ...jobForm, isRemote: value })
                            }
                          >
                            <SelectTrigger className="border border-slate-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="true">Remote</SelectItem>
                              <SelectItem value="false">On-site</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="jobSeeker">
                            Assign to Job Seeker
                          </Label>
                          <Select
                            value={jobForm.jobSeeker}
                            onValueChange={(value) =>
                              setJobForm({ ...jobForm, jobSeeker: value })
                            }
                          >
                            <SelectTrigger className="border border-slate-300">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from(
                                new Set(
                                  assignedApplications.map(
                                    (app) => app.jobSeekerName
                                  )
                                )
                              ).map((jobSeekerName) => (
                                <SelectItem
                                  key={jobSeekerName}
                                  value={jobSeekerName
                                    .toLowerCase()
                                    .replace(" ", "-")}
                                >
                                  {jobSeekerName}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="images">
                            Job Application Screenshots
                          </Label>
                          <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 hover:border-slate-400 transition-colors">
                            <div className="text-center">
                              <ImageIcon className="h-8 w-8 mx-auto text-slate-400 mb-2" />
                              <div className="flex flex-col items-center gap-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    document
                                      .getElementById("image-upload")
                                      ?.click()
                                  }
                                >
                                  <Upload className="h-4 w-4 mr-2" />
                                  Upload Images
                                </Button>
                                <p className="text-sm text-slate-500">
                                  Upload screenshots of the job application
                                </p>
                              </div>
                              <input
                                id="image-upload"
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                              />
                            </div>
                          </div>
                          {uploadedImages.length > 0 && (
                            <div className="grid grid-cols-2 gap-2 mt-2">
                              {uploadedImages.map((file, index) => (
                                <div key={index} className="relative group">
                                  <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center border">
                                    <div className="text-center p-2">
                                      <ImageIcon className="h-6 w-6 mx-auto text-slate-400 mb-1" />
                                      <p className="text-xs text-slate-600 truncate">
                                        {file.name}
                                      </p>
                                      <p className="text-xs text-slate-400">
                                        {(file.size / 1024).toFixed(1)} KB
                                      </p>
                                    </div>
                                  </div>
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => removeImage(index)}
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="notes">Notes (Optional)</Label>
                          <Textarea
                            id="notes"
                            value={jobForm.notes}
                            onChange={(e) =>
                              setJobForm({ ...jobForm, notes: e.target.value })
                            }
                            placeholder="Any additional notes or requirements..."
                            rows={3}
                            className="border border-slate-300"
                          />
                        </div>
                      </>
                    )}

                    {wizardStep === 2 && (
                      <>
                        <div className="grid gap-4">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="markAsApplied"
                              checked={applicationSettings.markAsApplied}
                              onChange={(e) =>
                                setApplicationSettings((prev) => ({
                                  ...prev,
                                  markAsApplied: e.target.checked,
                                }))
                              }
                              className="rounded border-slate-300"
                            />
                            <Label htmlFor="markAsApplied">
                              Mark as Applied immediately
                            </Label>
                          </div>

                          <div className="grid gap-3">
                            <div className="flex items-center justify-between">
                              <Label>Extra Application Questions</Label>
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={addExtraQuestion}
                              >
                                <Plus className="h-4 w-4 mr-1" />
                                Add Question
                              </Button>
                            </div>

                            {applicationSettings.extraQuestions.map(
                              (question, qIndex) => (
                                <div
                                  key={qIndex}
                                  className="border border-slate-200 rounded-lg p-4 space-y-3"
                                >
                                  <div className="flex items-center justify-between">
                                    <Label>Question {qIndex + 1}</Label>
                                    {applicationSettings.extraQuestions.length >
                                      1 && (
                                      <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                          removeExtraQuestion(qIndex)
                                        }
                                      >
                                        <X className="h-4 w-4" />
                                      </Button>
                                    )}
                                  </div>

                                  <Input
                                    value={question.question}
                                    onChange={(e) =>
                                      updateExtraQuestion(
                                        qIndex,
                                        "question",
                                        e.target.value
                                      )
                                    }
                                    placeholder="Enter the question..."
                                    className="border border-slate-300"
                                  />

                                  <div className="grid gap-2">
                                    <Label>Response Type</Label>
                                    <Select
                                      value={question.type}
                                      onValueChange={(value) =>
                                        updateExtraQuestion(
                                          qIndex,
                                          "type",
                                          value
                                        )
                                      }
                                    >
                                      <SelectTrigger className="border border-slate-300">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="free_response">
                                          Free Response
                                        </SelectItem>
                                        <SelectItem value="multiple_choice">
                                          Multiple Choice
                                        </SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  {question.type === "multiple_choice" && (
                                    <div className="grid gap-2">
                                      <div className="flex items-center justify-between">
                                        <Label>Options</Label>
                                        <Button
                                          type="button"
                                          variant="outline"
                                          size="sm"
                                          onClick={() => addOption(qIndex)}
                                        >
                                          <Plus className="h-4 w-4 mr-1" />
                                          Add Option
                                        </Button>
                                      </div>
                                      {question.options.map(
                                        (option, oIndex) => (
                                          <div
                                            key={oIndex}
                                            className="flex items-center gap-2"
                                          >
                                            <Input
                                              value={option}
                                              onChange={(e) =>
                                                updateOption(
                                                  qIndex,
                                                  oIndex,
                                                  e.target.value
                                                )
                                              }
                                              placeholder={`Option ${
                                                oIndex + 1
                                              }`}
                                              className="border border-slate-300"
                                            />
                                            {question.options.length > 1 && (
                                              <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() =>
                                                  removeOption(qIndex, oIndex)
                                                }
                                              >
                                                <X className="h-4 w-4" />
                                              </Button>
                                            )}
                                          </div>
                                        )
                                      )}
                                    </div>
                                  )}
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <DialogFooter className="flex-shrink-0">
                    {wizardStep === 1 ? (
                      <>
                        <Button
                          variant="outline"
                          onClick={() => setIsAddJobOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleNextStep}
                          className="bg-emerald-600 hover:bg-emerald-700"
                        >
                          Next
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" onClick={handleBackStep}>
                          Back
                        </Button>
                        <Button
                          onClick={handleAddJob}
                          className="bg-emerald-600 hover:bg-emerald-700"
                        >
                          Add to Queue
                        </Button>
                      </>
                    )}
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="w-full md:w-auto">
                <MessageCircle className="h-4 w-4 mr-2" />
                Chat
              </Button>
              <div className="flex items-center gap-2 w-full md:w-auto">
                <label className="text-sm font-medium text-slate-600 flex items-center gap-1">
                  👤 Applying for:
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="h-4 w-4 text-slate-400 hover:text-slate-600 cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>
                        You are currently assigned to this applicant. Switching
                        will be available in future updates.
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </label>
                <Select value={assignedTo} disabled>
                  <SelectTrigger className="w-full md:w-[160px] bg-slate-50 text-slate-500 border-slate-200 cursor-not-allowed">
                    <SelectValue placeholder="Sarah Johnson" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sarah-johnson">Sarah Johnson</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Assigned Applications Table */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="font-serif">
                Assigned Applications
              </CardTitle>
              <div className="flex flex-col gap-4 md:flex-row md:items-center mt-4">
                <div className="relative w-full md:flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search jobs, job seekers, companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-col w-full gap-2 md:flex-row md:w-auto">
                  <Select
                    value={jobSeekerFilter}
                    onValueChange={setJobSeekerFilter}
                  >
                    <SelectTrigger className="w-full md:w-[160px]">
                      <Users className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Job Seeker" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Job Seekers</SelectItem>
                      {assignedApplications.map((app) => (
                        <SelectItem
                          key={app.jobSeekerName}
                          value={app.jobSeekerName}
                        >
                          {app.jobSeekerName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full md:w-[140px]">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="not_applied">Not Applied</SelectItem>
                      <SelectItem value="needs_input">Needs Input</SelectItem>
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
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Job Seeker Name</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Remote</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Input Status</TableHead>
                    <TableHead>Application Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApplications.map((app) => (
                    <TableRow
                      key={app.id}
                      className="bg-white hover:bg-slate-50"
                    >
                      <TableCell className="font-medium">
                        {app.jobTitle}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4 text-slate-600" />
                          {app.jobSeekerName}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-slate-600" />
                          {app.company}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-slate-600" />
                          {app.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        {app.isRemote ? (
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
                      <TableCell>{getStatusBadge(app.status)}</TableCell>
                      <TableCell>
                        {getInputStatusBadge(app.inputStatus)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-600" />
                          {new Date(app.applicationDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {app.status === "not_applied" && (
                            <Button
                              size="sm"
                              className="bg-emerald-600 hover:bg-emerald-700"
                            >
                              Mark as Applied
                            </Button>
                          )}
                          {app.inputStatus === "missing_info" && (
                            <Button size="sm" variant="outline">
                              <Info className="h-4 w-4 mr-1" />
                              Request Info
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewDetails(app)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View Details
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              {filteredApplications.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No applications match your current filters.</p>
                  <p className="text-sm">
                    Try adjusting your search or filter criteria.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </main>

        {/* View Details Modal */}
        <Dialog open={isViewDetailsOpen} onOpenChange={setIsViewDetailsOpen}>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-hidden flex flex-col">
            <DialogHeader className="flex-shrink-0">
              <DialogTitle>Job Application Details</DialogTitle>
              <DialogDescription>
                Complete information for this job application assignment.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4 overflow-y-auto flex-1">
              {selectedApplication && (
                <>
                  {/* Job Information */}
                  <div className="grid gap-4">
                    <h3 className="text-lg font-semibold border-b pb-2">
                      Job Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Job Title
                        </Label>
                        <p className="text-sm font-medium">
                          {selectedApplication.jobTitle}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Company
                        </Label>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-slate-600" />
                          <p className="text-sm">
                            {selectedApplication.company}
                          </p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Location
                        </Label>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-slate-600" />
                          <p className="text-sm">
                            {selectedApplication.location}
                          </p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Work Type
                        </Label>
                        <div className="flex items-center gap-2">
                          {selectedApplication.isRemote ? (
                            <Badge
                              variant="secondary"
                              className="bg-purple-100 text-purple-800"
                            >
                              Remote
                            </Badge>
                          ) : (
                            <Badge variant="outline">On-site</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <h3 className="text-lg font-semibold border-b pb-2">
                      Application Screenshots
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src="/job-application-form-page-1.png"
                          alt="Job Application Form - Page 1"
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-3 bg-slate-50">
                          <p className="text-sm font-medium">
                            Application Form - Page 1
                          </p>
                          <p className="text-xs text-slate-600">
                            Personal Information & Contact Details
                          </p>
                        </div>
                      </div>
                      <div className="border rounded-lg overflow-hidden">
                        <img
                          src="/job-application-form-page-2.png"
                          alt="Job Application Form - Page 2"
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-3 bg-slate-50">
                          <p className="text-sm font-medium">
                            Application Form - Page 2
                          </p>
                          <p className="text-xs text-slate-600">
                            Experience & Qualifications
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Assignment Information */}
                  <div className="grid gap-4">
                    <h3 className="text-lg font-semibold border-b pb-2">
                      Assignment Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Assigned Job Seeker
                        </Label>
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4 text-slate-600" />
                          <p className="text-sm font-medium">
                            {selectedApplication.jobSeekerName}
                          </p>
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Application Date
                        </Label>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-600" />
                          <p className="text-sm">
                            {new Date(
                              selectedApplication.applicationDate
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Status Information */}
                  <div className="grid gap-4">
                    <h3 className="text-lg font-semibold border-b pb-2">
                      Status Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Application Status
                        </Label>
                        <div className="mt-1">
                          {getStatusBadge(selectedApplication.status)}
                        </div>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-slate-600">
                          Input Status
                        </Label>
                        <div className="mt-1">
                          {getInputStatusBadge(selectedApplication.inputStatus)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="grid gap-4">
                    <h3 className="text-lg font-semibold border-b pb-2">
                      Additional Information
                    </h3>
                    <div className="grid gap-2">
                      <Label className="text-sm font-medium text-slate-600">
                        Application ID
                      </Label>
                      <p className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                        #{selectedApplication.id}
                      </p>
                    </div>
                    {selectedApplication.inputStatus === "missing_info" && (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertCircle className="h-4 w-4 text-orange-600" />
                          <Label className="text-sm font-medium text-orange-800">
                            Action Required
                          </Label>
                        </div>
                        <p className="text-sm text-orange-700">
                          This application requires additional information from
                          the job seeker before it can be submitted.
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <DialogFooter className="flex-shrink-0">
              <Button
                variant="outline"
                onClick={() => setIsViewDetailsOpen(false)}
              >
                Close
              </Button>
              {selectedApplication?.status === "not_applied" && (
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  Mark as Applied
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
}
