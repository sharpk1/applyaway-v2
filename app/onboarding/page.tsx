"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building2, User, MapPin, Target, ChevronLeft, ChevronRight, Check, X } from "lucide-react"
import { useRouter } from "next/navigation"

interface OnboardingData {
  // Personal Information
  name: string
  gender: string
  email: string
  phone: string
  dateOfBirth: string
  linkedinUrl: string
  citizenship: string
  address: string
  expectedSalary: string
  portfolioUrl: string

  // Professional Preferences
  targetJobTitles: string[]
  targetLocations: string[]
  targetIndustries: string

  // Additional preferences
  workArrangement: string
  experienceLevel: string
  availabilityDate: string
}

const initialData: OnboardingData = {
  name: "",
  gender: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  linkedinUrl: "",
  citizenship: "",
  address: "",
  expectedSalary: "",
  portfolioUrl: "",
  targetJobTitles: [],
  targetLocations: [],
  targetIndustries: "",
  workArrangement: "",
  experienceLevel: "",
  availabilityDate: "",
}

const steps = [
  { id: 1, title: "Personal Information", icon: User },
  { id: 2, title: "Professional Details", icon: Building2 },
  { id: 3, title: "Job Preferences", icon: Target },
  { id: 4, title: "Location & Industries", icon: MapPin },
]

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<OnboardingData>(initialData)
  const [newJobTitle, setNewJobTitle] = useState("")
  const [newLocation, setNewLocation] = useState("")
  const router = useRouter()

  const updateFormData = (field: keyof OnboardingData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const addJobTitle = () => {
    if (newJobTitle.trim() && !formData.targetJobTitles.includes(newJobTitle.trim())) {
      updateFormData("targetJobTitles", [...formData.targetJobTitles, newJobTitle.trim()])
      setNewJobTitle("")
    }
  }

  const removeJobTitle = (title: string) => {
    updateFormData(
      "targetJobTitles",
      formData.targetJobTitles.filter((t) => t !== title),
    )
  }

  const addLocation = () => {
    if (newLocation.trim() && !formData.targetLocations.includes(newLocation.trim())) {
      updateFormData("targetLocations", [...formData.targetLocations, newLocation.trim()])
      setNewLocation("")
    }
  }

  const removeLocation = (location: string) => {
    updateFormData(
      "targetLocations",
      formData.targetLocations.filter((l) => l !== location),
    )
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Onboarding completed:", formData)
    // Here you would typically save the data to your backend
    router.push("/")
  }

  const progress = (currentStep / steps.length) * 100

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-serif font-bold text-foreground">ApplyAway</h1>
          </div>
          <div className="text-sm text-muted-foreground">
            Step {currentStep} of {steps.length}
          </div>
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step) => {
              const Icon = step.icon
              const isActive = currentStep === step.id
              const isCompleted = currentStep > step.id

              return (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      isCompleted
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : isActive
                          ? "border-emerald-600 text-emerald-600 bg-white"
                          : "border-slate-300 text-slate-400 bg-white"
                    }`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <div className="ml-3 hidden sm:block">
                    <p
                      className={`text-sm font-medium ${isActive ? "text-emerald-600" : isCompleted ? "text-emerald-600" : "text-slate-400"}`}
                    >
                      {step.title}
                    </p>
                  </div>
                  {step.id < steps.length && (
                    <div
                      className={`hidden sm:block w-16 h-0.5 ml-4 ${isCompleted ? "bg-emerald-600" : "bg-slate-300"}`}
                    />
                  )}
                </div>
              )
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Content */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">{steps.find((s) => s.id === currentStep)?.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => updateFormData("name", e.target.value)}
                    placeholder="e.g. John Smith"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => updateFormData("gender", value)}>
                    <SelectTrigger className="border border-slate-300">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="non-binary">Non-binary</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Preferred Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="e.g. john.smith@email.com"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Contact Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => updateFormData("phone", e.target.value)}
                    placeholder="e.g. (555) 123-4567"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="citizenship">Citizenship & Work Authorization *</Label>
                  <Select value={formData.citizenship} onValueChange={(value) => updateFormData("citizenship", value)}>
                    <SelectTrigger className="border border-slate-300">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us-citizen">US Citizen</SelectItem>
                      <SelectItem value="permanent-resident">Permanent Resident</SelectItem>
                      <SelectItem value="h1b">H1B Visa</SelectItem>
                      <SelectItem value="opt">OPT</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                    placeholder="e.g. 123 Main Street, City, State 12345"
                    className="border border-slate-300"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Professional Details */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="linkedinUrl">LinkedIn URL</Label>
                  <Input
                    id="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={(e) => updateFormData("linkedinUrl", e.target.value)}
                    placeholder="e.g. https://www.linkedin.com/in/johnsmith/"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="portfolioUrl">Portfolio URL</Label>
                  <Input
                    id="portfolioUrl"
                    value={formData.portfolioUrl}
                    onChange={(e) => updateFormData("portfolioUrl", e.target.value)}
                    placeholder="e.g. https://johnsmith.dev or https://github.com/johnsmith"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expectedSalary">Expected Annual Salary *</Label>
                  <Input
                    id="expectedSalary"
                    value={formData.expectedSalary}
                    onChange={(e) => updateFormData("expectedSalary", e.target.value)}
                    placeholder="e.g. $80,000 to $120,000"
                    className="border border-slate-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experienceLevel">Experience Level *</Label>
                  <Select
                    value={formData.experienceLevel}
                    onValueChange={(value) => updateFormData("experienceLevel", value)}
                  >
                    <SelectTrigger className="border border-slate-300">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level (0-2 years)</SelectItem>
                      <SelectItem value="mid">Mid Level (3-5 years)</SelectItem>
                      <SelectItem value="senior">Senior Level (6-10 years)</SelectItem>
                      <SelectItem value="lead">Lead/Principal (10+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workArrangement">Preferred Work Arrangement *</Label>
                  <Select
                    value={formData.workArrangement}
                    onValueChange={(value) => updateFormData("workArrangement", value)}
                  >
                    <SelectTrigger className="border border-slate-300">
                      <SelectValue placeholder="Select work arrangement" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                      <SelectItem value="onsite">On-site</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availabilityDate">Availability Date</Label>
                  <Input
                    id="availabilityDate"
                    type="date"
                    value={formData.availabilityDate}
                    onChange={(e) => updateFormData("availabilityDate", e.target.value)}
                    className="border border-slate-300"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Job Preferences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label>Target Job Titles *</Label>
                  <div className="flex gap-2">
                    <Input
                      value={newJobTitle}
                      onChange={(e) => setNewJobTitle(e.target.value)}
                      placeholder="e.g. Software Developer"
                      className="border border-slate-300"
                      onKeyPress={(e) => e.key === "Enter" && addJobTitle()}
                    />
                    <Button onClick={addJobTitle} type="button">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.targetJobTitles.map((title) => (
                      <Badge key={title} variant="secondary" className="bg-emerald-100 text-emerald-800">
                        {title}
                        <button onClick={() => removeJobTitle(title)} className="ml-2 hover:text-red-600">
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add job titles you're interested in. Examples: Software Developer, Frontend Engineer, Backend
                    Developer, Full-Stack Developer
                  </p>
                </div>

                <div className="space-y-4">
                  <Label>Target Locations *</Label>
                  <div className="flex gap-2">
                    <Input
                      value={newLocation}
                      onChange={(e) => setNewLocation(e.target.value)}
                      placeholder="e.g. Remote or New York, NY"
                      className="border border-slate-300"
                      onKeyPress={(e) => e.key === "Enter" && addLocation()}
                    />
                    <Button onClick={addLocation} type="button">
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.targetLocations.map((location) => (
                      <Badge key={location} variant="secondary" className="bg-blue-100 text-blue-800">
                        {location}
                        <button onClick={() => removeLocation(location)} className="ml-2 hover:text-red-600">
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add preferred work locations. Examples: Remote, New York NY, San Francisco CA, Chicago IL
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Industries */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="targetIndustries">Target Industries & Preferences</Label>
                  <Textarea
                    id="targetIndustries"
                    value={formData.targetIndustries}
                    onChange={(e) => updateFormData("targetIndustries", e.target.value)}
                    placeholder="e.g. Technology, healthcare, finance - open to most industries except gambling"
                    className="min-h-[120px] border border-slate-300"
                  />
                  <p className="text-sm text-muted-foreground">
                    Describe the types of industries you're interested in or want to avoid. Be as specific as possible.
                  </p>
                </div>

                {/* Summary */}
                <div className="bg-slate-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4">Profile Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Name:</strong> {formData.name || "Not provided"}
                    </div>
                    <div>
                      <strong>Email:</strong> {formData.email || "Not provided"}
                    </div>
                    <div>
                      <strong>Expected Salary:</strong> {formData.expectedSalary || "Not provided"}
                    </div>
                    <div>
                      <strong>Work Arrangement:</strong> {formData.workArrangement || "Not provided"}
                    </div>
                    <div className="md:col-span-2">
                      <strong>Target Roles:</strong>{" "}
                      {formData.targetJobTitles.length > 0 ? formData.targetJobTitles.join(", ") : "None added"}
                    </div>
                    <div className="md:col-span-2">
                      <strong>Target Locations:</strong>{" "}
                      {formData.targetLocations.length > 0 ? formData.targetLocations.join(", ") : "None added"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center gap-2 bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          {currentStep < steps.length ? (
            <Button onClick={nextStep} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700">
              Complete Setup
              <Check className="w-4 h-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  )
}
