// WaitlistModal.tsx (or same file, but OUTSIDE LandingPage)
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, CheckCircle, Phone } from "lucide-react";
import LogRocket from "logrocket";

type WaitlistModalProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  showConfirmation: boolean;
  onSubmit: (e: React.FormEvent) => void;
  consentChecked: boolean;
  setConsentChecked: (v: boolean) => void;
  // OPTIONAL: if you want controlled inputs, pass formData + setter here
};

export function WaitlistModal({
  isOpen,
  onOpenChange,
  showConfirmation,
  onSubmit,
  consentChecked,
  setConsentChecked,
}: WaitlistModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[500px]"
        forceMount
        onInteractOutside={(e) => e.preventDefault()}
      >
        {showConfirmation ? (
          <>
            <DialogHeader>
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </div>
              <DialogTitle className="text-2xl font-serif text-center">
                Your spot is reserved!
              </DialogTitle>
              <DialogDescription className="text-base text-center">
                Thank you for joining our waitlist. We're excited to help
                accelerate your job search.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 mt-6">
              <div className="text-center space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-semibold text-green-800 mb-2">
                    What happens next?
                  </h3>
                  <ul className="text-sm text-green-700 space-y-2 text-left">
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>
                        We'll review your information and match you with the
                        perfect assistant
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>
                        You'll receive an email confirmation within the next few
                        minutes
                      </span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span>
                        We'll reach out within a week to get you started
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2 text-blue-800">
                    <Phone className="w-4 h-4" />
                    <span className="font-semibold">
                      Keep an eye on your inbox!
                    </span>
                  </div>
                  <p className="text-sm text-blue-700 mt-1">
                    We'll send you updates about your position in the queue and
                    next steps.
                  </p>
                </div>
              </div>
              <div className="flex justify-center pt-4">
                <Button onClick={() => onOpenChange(false)} className="px-8">
                  Got it, thanks!
                </Button>
              </div>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-serif">
                Reserve Your Spot
              </DialogTitle>
              <DialogDescription className="text-base">
                Be the first to know when we're ready to help accelerate your
                job search.
              </DialogDescription>
            </DialogHeader>

            <form
              className="space-y-6 mt-6 !transition-none !animate-none"
              onSubmit={onSubmit}
            >
              {/* <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    required
                    className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    placeholder="Smith"
                    required
                    className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md"
                  />
                </div>
              </div> */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  height: 0,
                  width: 0,
                }}
              />
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md"
                />
              </div>

              {/* <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="(555) 123-4567"
                  required
                  className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md"
                />
              </div> */}

              {/* <div className="space-y-2">
                <Label htmlFor="currentRole">Current Role/Industry</Label>
                <Input
                  id="currentRole"
                  name="currentRole"
                  placeholder="Software Engineer, Marketing, etc."
                  required
                  className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md"
                />
              </div> */}

              {/* <div className="space-y-2">
                <Label htmlFor="tier">
                  Which tier would best suit your job search needs?
                </Label>
                <Select name="tier" required>
                  <SelectTrigger className="border border-gray-300 shadow-sm focus:ring focus:ring-primary focus:border-primary rounded-md">
                    <SelectValue placeholder="Select your preferred application volume" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem
                      value="80-applications"
                      className="hover:bg-gray-100"
                    >
                      80 job applications
                    </SelectItem>
                    <SelectItem
                      value="200-applications"
                      className="hover:bg-gray-100"
                    >
                      200 job applications
                    </SelectItem>
                    <SelectItem
                      value="500-applications"
                      className="hover:bg-gray-100"
                    >
                      500+ job applications
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div> */}

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="consent"
                  checked={consentChecked}
                  onCheckedChange={(checked) => setConsentChecked(!!checked)}
                  required
                  className="mt-1 border-2 border-gray-400 data-[state=checked]:border-primary data-[state=checked]:bg-primary !transition-none !animate-none !duration-0"
                />
                <Label
                  htmlFor="consent"
                  className="text-sm leading-relaxed cursor-pointer"
                >
                  I consent to ApplyAway contacting me via phone, email, or text
                  to provide job search services…
                </Label>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 min-h-[44px]">
                <Button
                  onClick={() => {
                    LogRocket.track("Waitlist - Submit");
                  }}
                  type="submit"
                  className="flex-1 !transition-none !animate-none !duration-0"
                  disabled={!consentChecked}
                  style={{
                    opacity: consentChecked ? 1 : 0.5,
                    pointerEvents: consentChecked ? "auto" : "none",
                  }}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Request Free Consultation
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                  className="!transition-none !duration-0"
                >
                  Cancel
                </Button>
              </div>
            </form>

            <div className="mt-6 p-4 bg-muted/50 rounded-lg !transition-none">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>We'll notify you as soon as spots become available</span>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
