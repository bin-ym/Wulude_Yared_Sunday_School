"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Button,
} from "@/components/ui";
import { FileUpload } from "@/components/FileUpload";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import axios from "axios";

export default function NewStudentPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    fatherName: "",
    grandFatherName: "",
    motherName: "",
    baptismalName: "",
    sex: "Male",
    dobDay: "",
    dobMonth: "",
    dobYear: "",
    registrationYear: "2016",
    address: "",
    academicSchoolClass: "",
    classId: "",
  });

  const [age, setAge] = useState<number | null>(null);

  useEffect(() => {
    if (formData.dobYear) {
      const currentYear = 2017; // Approximation
      const calculatedAge = currentYear - parseInt(formData.dobYear);
      setAge(calculatedAge > 0 ? calculatedAge : 0);
    } else {
      setAge(null);
    }
  }, [formData.dobYear]);

  const [files, setFiles] = useState<{
    birthCert?: File;
    schoolCert?: File;
    studentPhoto?: File;
    parentPhoto?: File;
  }>({});

  const [classes, setClasses] = useState<{ _id: string; name: string }[]>([]);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/classes", {
          headers: { Authorization: `Bearer ${user?.token}` },
        });
        setClasses(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchClasses();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const date = new Date(); // Validate date properly in real app

      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("fatherName", formData.fatherName);
      data.append("grandFatherName", formData.grandFatherName);
      data.append("motherName", formData.motherName);
      data.append("baptismalName", formData.baptismalName);
      data.append("sex", formData.sex);
      data.append("registrationYear", formData.registrationYear);
      data.append("address", formData.address);
      data.append("academicSchoolClass", formData.academicSchoolClass);
      data.append("sundaySchoolClass", formData.classId);
      data.append("dob", date.toISOString());

      if (files.birthCert) data.append("birthCertificate", files.birthCert);
      if (files.schoolCert) data.append("schoolCertificate", files.schoolCert);
      if (files.studentPhoto) data.append("studentPhoto", files.studentPhoto);
      if (files.parentPhoto) data.append("parentPhoto", files.parentPhoto);

      await axios.post("http://localhost:5000/api/students", data, {
        headers: {
          Authorization: `Bearer ${user?.token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      router.push("/admin/students");
    } catch (error) {
      console.error("Failed to create student:", error);
      alert("Failed to create student. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 animation-fade-in">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/students">
            <Button variant="ghost" size="sm">
              <ArrowLeft size={18} />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Register New Student</h1>
            <p className="text-muted-foreground mt-1">
              Fill in student information and upload documents
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">First Name *</label>
                <Input
                  required
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Father's Name *</label>
                <Input
                  required
                  value={formData.fatherName}
                  onChange={(e) =>
                    setFormData({ ...formData, fatherName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Grandfather's Name *
                </label>
                <Input
                  required
                  value={formData.grandFatherName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      grandFatherName: e.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Mother's Name *</label>
                <Input
                  required
                  value={formData.motherName}
                  onChange={(e) =>
                    setFormData({ ...formData, motherName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Baptismal Name</label>
                <Input
                  value={formData.baptismalName}
                  onChange={(e) =>
                    setFormData({ ...formData, baptismalName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Sex *</label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  value={formData.sex}
                  onChange={(e) =>
                    setFormData({ ...formData, sex: e.target.value })
                  }
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              {/* Age Calculation */}
              <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 bg-muted/20 p-6 rounded-lg border border-border/50">
                <div className="space-y-2">
                  <label className="text-sm font-medium">DOB Day (EC)</label>
                  <Input
                    type="number"
                    placeholder="DD"
                    value={formData.dobDay}
                    onChange={(e) =>
                      setFormData({ ...formData, dobDay: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">DOB Month (EC)</label>
                  <Input
                    type="number"
                    placeholder="MM"
                    value={formData.dobMonth}
                    onChange={(e) =>
                      setFormData({ ...formData, dobMonth: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">DOB Year (EC)</label>
                  <Input
                    type="number"
                    placeholder="YYYY"
                    value={formData.dobYear}
                    onChange={(e) =>
                      setFormData({ ...formData, dobYear: e.target.value })
                    }
                  />
                </div>
                {age !== null && (
                  <div className="col-span-1 md:col-span-3 text-center">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                      Calculated Age: {age} years
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Registration Year (EC) *
                </label>
                <Input
                  required
                  value={formData.registrationYear}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      registrationYear: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Address *</label>
                <Input
                  required
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Academic School Class
                </label>
                <Input
                  placeholder="e.g. Grade 5"
                  value={formData.academicSchoolClass}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      academicSchoolClass: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Sunday School Class *
                </label>
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={formData.classId}
                  onChange={(e) =>
                    setFormData({ ...formData, classId: e.target.value })
                  }
                  required
                >
                  <option value="">Select Class</option>
                  {classes.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Document Uploads */}
          <Card>
            <CardHeader>
              <CardTitle>Documents & Photos</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FileUpload
                label="Birth Certificate (PDF)"
                accept="application/pdf"
                onFileSelect={(file) => setFiles({ ...files, birthCert: file })}
                preview={files.birthCert?.name}
              />
              <FileUpload
                label="School Certificate (PDF)"
                accept="application/pdf"
                onFileSelect={(file) =>
                  setFiles({ ...files, schoolCert: file })
                }
                preview={files.schoolCert?.name}
              />
              <FileUpload
                label="Student Photo"
                accept="image/*"
                onFileSelect={(file) =>
                  setFiles({ ...files, studentPhoto: file })
                }
                preview={
                  files.studentPhoto
                    ? URL.createObjectURL(files.studentPhoto)
                    : undefined
                }
              />
              <FileUpload
                label="Parent Photo"
                accept="image/*"
                onFileSelect={(file) =>
                  setFiles({ ...files, parentPhoto: file })
                }
                preview={
                  files.parentPhoto
                    ? URL.createObjectURL(files.parentPhoto)
                    : undefined
                }
              />
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4 pb-8">
            <Link href="/admin/students">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={loading}
              className="gap-2 min-w-[150px]"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Student"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
