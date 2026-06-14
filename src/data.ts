import { BlogPost, Department, Doctor, MedicalRecord, TestResult } from "./types";

import DrEmilyImg from './assets/images/dr_emily_roberts_1779532759954.png';
import PediatricNutritionImg from './assets/images/pediatric_nutrition_1779532781691.png';
import SleepHygieneImg from './assets/images/sleep_hygiene_1779532974395.png';

export const mockDoctors: Doctor[] = [
  { id: "d1", name: "Dr. Sarah Jenkins", specialty: "Cardiology", bio: "Over 15 years resolving complex cardiac issues.", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300" },
  { id: "d2", name: "Dr. Michael Chen", specialty: "Neurology", bio: "Leading researcher in neurodegenerative diseases.", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300" },
  { id: "d3", name: "Dr. Emily Roberts", specialty: "Pediatrics", bio: "Dedicated to providing compassionate care for children.", image: DrEmilyImg },
  { id: "d4", name: "Dr. James Wilson", specialty: "Orthopedics", bio: "Specialist in sports injuries and joint replacement.", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300" },
];

export const mockDepartments: Department[] = [
  { id: "dept1", name: "Cardiology", description: "Heart health and cardiovascular care.", icon: "Heart" },
  { id: "dept2", name: "Neurology", description: "Diagnosis and treatment of nervous system disorders.", icon: "Brain" },
  { id: "dept3", name: "Pediatrics", description: "Comprehensive healthcare for infants, children, and adolescents.", icon: "Baby" },
  { id: "dept4", name: "Orthopedics", description: "Bone and joint care, including surgeries and rehabilitation.", icon: "Bone" },
  { id: "dept5", name: "Emergency", description: "24/7 urgent medical care.", icon: "Ambulance" },
  { id: "dept6", name: "Radiology", description: "Advanced imaging and diagnostics.", icon: "Activity" },
];

export const mockBlogPosts: BlogPost[] = [
  { id: "b1", title: "10 Tips for a Healthy Heart", excerpt: "Simple daily habits to keep your cardiovascular system in top shape.", content: "Full content here...", date: "2026-05-10", author: "Dr. Sarah Jenkins", imageUrl: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=600&h=400" },
  { id: "b2", title: "Understanding Sleep Hygiene", excerpt: "Why good sleep matters and how to achieve it naturally.", content: "Full content here...", date: "2026-05-18", author: "Dr. Michael Chen", imageUrl: SleepHygieneImg },
  { id: "b3", title: "Nutrition for Growing Kids", excerpt: "A guide for parents on giving children the right nutrients.", content: "Full content here...", date: "2026-05-20", author: "Dr. Emily Roberts", imageUrl: PediatricNutritionImg }
];

export const mockMedicalRecords: MedicalRecord[] = [
  { id: "mr1", date: "2026-01-15", recordType: "Annual Physical", doctor: "Dr. James Wilson", notes: "Patient is in good health. Blood pressure normal.", documentUrl: "#" },
  { id: "mr2", date: "2025-08-22", recordType: "X-Ray Consultation", doctor: "Dr. James Wilson", notes: "No fracture found on left ankle. Recommended rest.", documentUrl: "#" },
];

export const mockTestResults: TestResult[] = [
  { id: "tr1", date: "2026-05-01", testName: "Complete Blood Count (CBC)", result: "Normal", value: "WBC: 6.5 x10^9/L", referenceRange: "4.5 to 11.0 x10^9/L" },
  { id: "tr2", date: "2026-05-01", testName: "Lipid Panel", result: "Abnormal", value: "Cholesterol: 240 mg/dL", referenceRange: "< 200 mg/dL" },
];
