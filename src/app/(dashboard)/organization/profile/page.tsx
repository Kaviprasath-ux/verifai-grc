"use client";

import { useState } from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface BasicInfo {
  name: string;
  industry: string;
  size: string;
  description: string;
}

interface ContactInfo {
  address: string;
  website: string;
  email: string;
  phone: string;
}

export default function OrganizationProfile() {
  const [basicInfo, setBasicInfo] = useState<BasicInfo>({
    name: "VerifAI Corp",
    industry: "Technology",
    size: "500-1000 employees",
    description: "",
  });

  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    address: "",
    website: "",
    email: "",
    phone: "",
  });

  const [isSubmittingBasic, setIsSubmittingBasic] = useState(false);
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);

  const handleBasicInfoChange = (field: keyof BasicInfo, value: string) => {
    setBasicInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleContactInfoChange = (field: keyof ContactInfo, value: string) => {
    setContactInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveBasicInfo = async () => {
    try {
      setIsSubmittingBasic(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Basic information saved successfully");
    } catch (error) {
      toast.error("Failed to save basic information");
    } finally {
      setIsSubmittingBasic(false);
    }
  };

  const handleSaveContactInfo = async () => {
    try {
      setIsSubmittingContact(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Contact information saved successfully");
    } catch (error) {
      toast.error("Failed to save contact information");
    } finally {
      setIsSubmittingContact(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Organization Profile"
        description="Manage your organization's information"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Organization Name</Label>
              <Input
                id="name"
                placeholder="Enter organization name"
                value={basicInfo.name}
                onChange={(e) => handleBasicInfoChange("name", e.target.value)}
                disabled={isSubmittingBasic}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Input
                id="industry"
                placeholder="Enter industry"
                value={basicInfo.industry}
                onChange={(e) => handleBasicInfoChange("industry", e.target.value)}
                disabled={isSubmittingBasic}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="size">Organization Size</Label>
              <Input
                id="size"
                placeholder="Enter size"
                value={basicInfo.size}
                onChange={(e) => handleBasicInfoChange("size", e.target.value)}
                disabled={isSubmittingBasic}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter description"
                rows={4}
                value={basicInfo.description}
                onChange={(e) => handleBasicInfoChange("description", e.target.value)}
                disabled={isSubmittingBasic}
              />
            </div>
            <Button onClick={handleSaveBasicInfo} disabled={isSubmittingBasic}>
              {isSubmittingBasic && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmittingBasic ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                placeholder="Enter address"
                rows={3}
                value={contactInfo.address}
                onChange={(e) => handleContactInfoChange("address", e.target.value)}
                disabled={isSubmittingContact}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">Website</Label>
              <Input
                id="website"
                placeholder="https://example.com"
                value={contactInfo.website}
                onChange={(e) => handleContactInfoChange("website", e.target.value)}
                disabled={isSubmittingContact}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Contact Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@example.com"
                value={contactInfo.email}
                onChange={(e) => handleContactInfoChange("email", e.target.value)}
                disabled={isSubmittingContact}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                placeholder="+1 (555) 123-4567"
                value={contactInfo.phone}
                onChange={(e) => handleContactInfoChange("phone", e.target.value)}
                disabled={isSubmittingContact}
              />
            </div>
            <Button onClick={handleSaveContactInfo} disabled={isSubmittingContact}>
              {isSubmittingContact && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmittingContact ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
