"use client";

import { useUser } from "@/contexts/user-context";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { LoaderCircle, FileText, CheckCircle2, UploadCloud, Building2, ChevronRight, Phone, X, ArrowLeft, GraduationCap, Briefcase, Award, Plus, Trash2, Layers, Globe, ChevronsUpDown, Check } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/lib/supabase-client";
import type { MasterSkill } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { isOnboardingComplete } from "@/lib/onboarding";
import { cn } from "@/lib/utils";
import { CountryCodeSelect } from "@/components/country-code-select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";

function SearchableCombobox({
  options,
  value,
  onSelect,
  placeholder,
  disabled = false,
  emptyText = "No results found.",
  className = ""
}: {
  options: { id: number; name: string }[];
  value?: string | number | null;
  onSelect: (option: { id: number; name: string }) => void;
  placeholder: string;
  disabled?: boolean;
  emptyText?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const selectedOption = options.find(
    (o) => o.id === Number(value) || o.name.toLowerCase() === String(value || '').toLowerCase()
  );

  const displayValue = selectedOption ? selectedOption.name : (value ? String(value) : "");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          type="button"
          aria-expanded={open}
          disabled={disabled}
          className={cn(
            "w-full justify-between font-normal text-left h-11 px-3 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 rounded-xl shadow-none text-slate-900 dark:text-white",
            disabled && "opacity-50 cursor-not-allowed bg-slate-50 dark:bg-slate-800",
            className
          )}
        >
          <span className={cn("truncate text-sm font-medium", !displayValue && "text-slate-400 font-normal")}>
            {displayValue || placeholder}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0 rounded-2xl shadow-xl z-50 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800" align="start">
        <Command className="rounded-2xl">
          <CommandInput 
            placeholder={`Search ${placeholder.toLowerCase()}...`} 
            value={searchValue}
            onValueChange={setSearchValue}
            className="h-10 text-xs"
          />
          <CommandList className="max-h-60 overflow-y-auto p-1">
            <CommandEmpty className="p-3 text-center text-xs text-slate-500">
              <p>{emptyText}</p>
              {searchValue.trim() && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="mt-2 text-indigo-600 hover:text-indigo-700 text-xs w-full font-bold"
                  onClick={() => {
                    onSelect({ id: 0, name: searchValue.trim() });
                    setOpen(false);
                    setSearchValue("");
                  }}
                >
                  Use "{searchValue.trim()}"
                </Button>
              )}
            </CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const isSelected = selectedOption?.id === option.id || selectedOption?.name.toLowerCase() === option.name.toLowerCase();
                return (
                  <CommandItem
                    key={option.id}
                    value={option.name}
                    onSelect={() => {
                      onSelect(option);
                      setOpen(false);
                      setSearchValue("");
                    }}
                    className="cursor-pointer text-xs font-semibold rounded-lg px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-3.5 w-3.5 text-indigo-600",
                        isSelected ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.name}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default function OnboardingPage() {
    const { user, loading, setUser } = useUser();
    const router = useRouter();
    const { toast } = useToast();

    const [masterSkills, setMasterSkills] = useState<MasterSkill[]>([]);
    const [dbCountries, setDbCountries] = useState<{ id: number; name: string }[]>([]);
    const [dbStates, setDbStates] = useState<{ id: number; name: string }[]>([]);
    const [dbCities, setDbCities] = useState<{ id: number; name: string }[]>([]);
    const [selectedCountry, setSelectedCountry] = useState<string>("");
    const [selectedState, setSelectedState] = useState<string>("");
    const [selectedCity, setSelectedCity] = useState<string>("");
    const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);
    const [selectedStateId, setSelectedStateId] = useState<number | null>(null);
    const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
    const [loadingStates, setLoadingStates] = useState(false);
    const [loadingCities, setLoadingCities] = useState(false);
    const [phone, setPhone] = useState<string>("");
    const [countryCode, setCountryCode] = useState<string>("+91");
    const [resumeFile, setResumeFile] = useState<File | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);
    const [skillSearch, setSkillSearch] = useState("");
    const [linkedinUrl, setLinkedinUrl] = useState<string>("");
    const [githubUrl, setGithubUrl] = useState<string>("");
    const [portfolioUrl, setPortfolioUrl] = useState<string>("");
    const [isParsing, setIsParsing] = useState(false);
    const [buildMethod, setBuildMethod] = useState<'upload' | 'manual' | null>(null);

    const [education, setEducation] = useState<any[]>([]);
    const [experience, setExperience] = useState<any[]>([]);
    const [projects, setProjects] = useState<any[]>([]);
    const [achievements, setAchievements] = useState<string[]>([]);
    const [certifications, setCertifications] = useState<string[]>([]);

    // Communities selections
    const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);

    useEffect(() => {
        if (user) {
            // Pre-populate missing fields state if partially filled
            if (user.country && !selectedCountry) setSelectedCountry(user.country);
            if (user.countryId && !selectedCountryId) setSelectedCountryId(user.countryId);
            if (user.state && !selectedState) setSelectedState(user.state);
            if (user.stateId && !selectedStateId) setSelectedStateId(user.stateId);
            if (user.currentCity && !selectedCity) setSelectedCity(user.currentCity);
            if (user.phone && !phone) {
                const matched = user.phone.match(/^(\+\d{1,4})/);
                if (matched) {
                    setCountryCode(matched[1]);
                    setPhone(user.phone.slice(matched[1].length).replace(/\D/g, ''));
                } else {
                    setPhone(user.phone.replace(/\D/g, ''));
                }
            }
            if (user.githubUrl && !githubUrl) setGithubUrl(user.githubUrl);
            if (user.portfolioUrl && !portfolioUrl) setPortfolioUrl(user.portfolioUrl);
            if (Array.isArray(user.education) && user.education.length > 0 && education.length === 0) setEducation(user.education);
            if (Array.isArray(user.experience) && user.experience.length > 0 && experience.length === 0) setExperience(user.experience);
            if (Array.isArray(user.projects) && user.projects.length > 0 && projects.length === 0) setProjects(user.projects);
            if (Array.isArray(user.achievements) && user.achievements.length > 0 && achievements.length === 0) {
                setAchievements(user.achievements.map((a: any) => typeof a === 'string' ? a : a.title || ''));
            }
            if (Array.isArray(user.certifications) && user.certifications.length > 0 && certifications.length === 0) {
                setCertifications(user.certifications.map((c: any) => typeof c === 'string' ? c : c.name || c.title || ''));
            }
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            if ((user.country || user.countryId) && !selectedCountry && !selectedCountryId) {
                setSelectedCountry(user.country || "");
                if (user.countryId) setSelectedCountryId(Number(user.countryId));
            }
            if ((user.state || user.stateId) && !selectedState && !selectedStateId) {
                setSelectedState(user.state || "");
                if (user.stateId) setSelectedStateId(Number(user.stateId));
            }
            if ((user.currentCity || user.cityId) && !selectedCity && !selectedCityId) {
                setSelectedCity(user.currentCity || "");
                if (user.cityId) setSelectedCityId(Number(user.cityId));
            }

            if (user.education && user.education.length > 0 && education.length === 0) {
                setEducation(user.education.map(e => ({
                    institution: e.institution || "",
                    degree: e.degree || "",
                    fieldOfStudy: e.fieldOfStudy || "",
                    startDate: e.startDate || "",
                    endDate: e.endDate || "",
                    grade: e.grade || "",
                    description: e.description || "",
                    isCurrent: !!e.isCurrent
                })));
            }
            if (user.experience && user.experience.length > 0 && experience.length === 0) {
                setExperience(user.experience.map(e => ({
                    company: e.company || "",
                    title: e.title || "",
                    location: e.location || "",
                    employmentType: e.employmentType || "Full-time",
                    startDate: e.startDate || "",
                    endDate: e.endDate || "",
                    isCurrent: !!e.isCurrent,
                    description: e.description || ""
                })));
            }
            if (user.projects && user.projects.length > 0 && projects.length === 0) {
                setProjects(user.projects.map(p => ({
                    name: p.name || "",
                    description: p.description || "",
                    url: p.url || "",
                    startDate: p.startDate || "",
                    endDate: p.endDate || ""
                })));
            }
            if (user.achievements && Array.isArray(user.achievements) && achievements.length === 0) {
                setAchievements(user.achievements.map((a: any) => typeof a === 'string' ? a : (a.title || a.name || '')));
            }
            if (user.certifications && Array.isArray(user.certifications) && certifications.length === 0) {
                setCertifications(user.certifications.map((c: any) => typeof c === 'string' ? c : (c.name || c.title || '')));
            }
            if (user.portfolioUrl && !portfolioUrl) {
                setPortfolioUrl(user.portfolioUrl);
            }
            if (user.linkedinUrl && !linkedinUrl) {
                setLinkedinUrl(user.linkedinUrl);
            }
            if (user.githubUrl && !githubUrl) {
                setGithubUrl(user.githubUrl);
            }
        }
    }, [user]);

    const addEducation = () => {
        setEducation(prev => [...prev, {
            institution: "",
            degree: "",
            fieldOfStudy: "",
            startDate: "",
            endDate: "",
            grade: "",
            description: "",
            isCurrent: false
        }]);
    };
    const updateEducation = (index: number, fields: any) => {
        setEducation(prev => prev.map((item, idx) => idx === index ? { ...item, ...fields } : item));
    };
    const removeEducation = (index: number) => {
        setEducation(prev => prev.filter((_, idx) => idx !== index));
    };

    const addExperience = () => {
        setExperience(prev => [...prev, {
            company: "",
            title: "",
            location: "",
            employmentType: "Full-time",
            startDate: "",
            endDate: "",
            isCurrent: false,
            description: ""
        }]);
    };
    const updateExperience = (index: number, fields: any) => {
        setExperience(prev => prev.map((item, idx) => idx === index ? { ...item, ...fields } : item));
    };
    const removeExperience = (index: number) => {
        setExperience(prev => prev.filter((_, idx) => idx !== index));
    };

    const addProject = () => {
        setProjects(prev => [...prev, {
            name: "",
            description: "",
            url: "",
            startDate: "",
            endDate: ""
        }]);
    };
    const updateProject = (index: number, fields: any) => {
        setProjects(prev => prev.map((item, idx) => idx === index ? { ...item, ...fields } : item));
    };
    const removeProject = (index: number) => {
        setProjects(prev => prev.filter((_, idx) => idx !== index));
    };

    const addAchievement = () => {
        setAchievements(prev => [...prev, ""]);
    };
    const updateAchievement = (index: number, val: string) => {
        setAchievements(prev => prev.map((item, idx) => idx === index ? val : item));
    };
    const removeAchievement = (index: number) => {
        setAchievements(prev => prev.filter((_, idx) => idx !== index));
    };

    const addCertification = () => {
        setCertifications(prev => [...prev, ""]);
    };
    const updateCertification = (index: number, val: string) => {
        setCertifications(prev => prev.map((item, idx) => idx === index ? val : item));
    };
    const removeCertification = (index: number) => {
        setCertifications(prev => prev.filter((_, idx) => idx !== index));
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [skillsRes, countriesRes] = await Promise.all([
                    fetch('/api/skills'),
                    fetch('/api/geo?type=countries'),
                ]);
               
                if (skillsRes.ok) setMasterSkills(await skillsRes.json());
                if (countriesRes.ok) {
                    const countriesData = await countriesRes.json();
                    if (Array.isArray(countriesData)) setDbCountries(countriesData);
                }
            } catch (error) {
                console.error("Failed to fetch onboarding data", error);
            }
        };
        fetchData();
    }, []);

    // Cascading fetch: Load states when selectedCountryId changes
    useEffect(() => {
        if (selectedCountryId) {
            setLoadingStates(true);
            fetch(`/api/geo?type=states&countryId=${selectedCountryId}`)
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) setDbStates(data);
                })
                .catch(err => console.error("Failed to load states", err))
                .finally(() => setLoadingStates(false));
        } else {
            setDbStates([]);
        }
    }, [selectedCountryId]);

    // Cascading fetch: Load cities when selectedStateId changes
    useEffect(() => {
        if (selectedStateId) {
            setLoadingCities(true);
            fetch(`/api/geo?type=cities&stateId=${selectedStateId}`)
                .then(res => res.json())
                .then(data => {
                    if (Array.isArray(data)) setDbCities(data);
                })
                .catch(err => console.error("Failed to load cities", err))
                .finally(() => setLoadingCities(false));
        } else {
            setDbCities([]);
        }
    }, [selectedStateId]);

    const handleParseResume = async () => {
        if (!resumeFile) return;
        setIsParsing(true);
        try {
            const formData = new FormData();
            formData.append("file", resumeFile);
            const res = await fetch("/api/resume/parse", {
                method: "POST",
                body: formData,
            });
            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || "Failed to parse resume");
            }
            const data = await res.json();
            
            // 1. Phone number: keep the one given at signup, and split off a
            // leading country code so it isn't prefixed twice on save.
            if (data.phone && phone.replace(/\D/g, "").length < 7) {
                const raw = String(data.phone).trim();
                const matched = raw.match(/^\+(\d{1,3})[\s-]/);
                if (matched) {
                    setCountryCode(`+${matched[1]}`);
                    setPhone(raw.slice(matched[0].length).replace(/\D/g, ''));
                } else {
                    setPhone(raw.replace(/\D/g, ''));
                }
            }
            
            // 3. Social links
            if (data.linkedinUrl) {
                setLinkedinUrl(data.linkedinUrl);
            }
            if (data.githubUrl) {
                setGithubUrl(data.githubUrl);
            }
            if (data.portfolioUrl) {
                setPortfolioUrl(data.portfolioUrl);
            }
            
            // 4. Skills matching against masterSkills
            if (data.skills && data.skills.length > 0 && masterSkills.length > 0) {
                const matchedSkillIds: string[] = [];
                data.skills.forEach((extractedSkillName: string) => {
                    const matched = masterSkills.find(s => s.name.toLowerCase() === extractedSkillName.toLowerCase());
                    if (matched) {
                        matchedSkillIds.push(matched.uuid);
                    } else {
                        // fuzzy check: does it include?
                        const fuzzyMatch = masterSkills.find(s => 
                            s.name.toLowerCase().includes(extractedSkillName.toLowerCase()) || 
                            extractedSkillName.toLowerCase().includes(s.name.toLowerCase())
                        );
                        if (fuzzyMatch && !matchedSkillIds.includes(fuzzyMatch.uuid)) {
                            matchedSkillIds.push(fuzzyMatch.uuid);
                        }
                    }
                });
                if (matchedSkillIds.length > 0) {
                    setSelectedSkillIds(prev => {
                        const merged = [...prev];
                        matchedSkillIds.forEach(id => {
                            if (!merged.includes(id)) merged.push(id);
                        });
                        return merged;
                    });
                }
            }

            // 5. Education
            if (data.education && data.education.length > 0) {
                setEducation(data.education);
            }
            
            // 6. Experience
            if (data.experience && data.experience.length > 0) {
                setExperience(data.experience);
            }

            // 7. Projects
            if (data.projects && data.projects.length > 0) {
                setProjects(data.projects);
            }

            // 8. Achievements & Certifications
            if (data.achievements && data.achievements.length > 0) {
                setAchievements(data.achievements);
            }
            if (data.certifications && data.certifications.length > 0) {
                setCertifications(data.certifications);
            }

            toast({
                title: "Resume Parsed Successfully! ✨",
                description: "We have auto-filled your profile details, education, experience, projects, and skills based on your resume.",
            });
        } catch (error: any) {
            console.error(error);
            toast({
                title: "Parsing Failed",
                description: error.message || "Could not auto-fill details from this document. You can still enter them manually.",
                variant: "destructive",
            });
        } finally {
            setIsParsing(false);
        }
    };

    // Auto-trigger parsing when resume is selected in "upload" mode
    useEffect(() => {
        if (resumeFile && buildMethod === 'upload') {
            handleParseResume();
        }
    }, [resumeFile, buildMethod]);

    // Redirect logic: only allow logged-in job seekers missing essential fields
    useEffect(() => {
        if (!loading) {
            if (!user) {
                router.push('/login');
            } else if (user.role !== 'Job Seeker') {
                router.push('/');
            } else if (isOnboardingComplete(user)) {
                router.push('/');
            }
        }
    }, [user, loading, router]);

    const pickResumeFile = (input: HTMLInputElement) => {
        const file = input.files?.[0];
        input.value = "";
        if (!file) return;
        const ext = file.name.split('.').pop()?.toLowerCase() || "";
        if (!['pdf', 'doc', 'docx'].includes(ext)) {
            toast({ title: "Unsupported file", description: "Please upload a PDF, DOC or DOCX resume.", variant: "destructive" });
            return;
        }
        if (file.size === 0 || file.size > 5 * 1024 * 1024) {
            toast({ title: "File size not allowed", description: "Your resume must be under 5 MB.", variant: "destructive" });
            return;
        }
        setResumeFile(file);
    };

    const toggleSkill = (skillId: string) => {
        setSelectedSkillIds(prev =>
            prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId]
        );
    };

    const filteredSkills = masterSkills.filter(s =>
        s.name.toLowerCase().includes(skillSearch.toLowerCase())
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        const finalCountry = selectedCountry || user.country;
        const finalState = selectedState || user.state;
        const finalCity = selectedCity || user.currentCity;
        const finalCityId = selectedCityId || user.cityId;

        if (!finalCountry) {
            toast({ title: "Country Required", description: "Please select your country.", variant: "destructive" });
            return;
        }
        if (!finalState) {
            toast({ title: "State Required", description: "Please select your state / province.", variant: "destructive" });
            return;
        }
        if (!finalCity && !finalCityId) {
            toast({ title: "City Required", description: "Please select your city.", variant: "destructive" });
            return;
        }

        const inputDigits = (phone || "").replace(/\D/g, "");
        const existingDigits = (user.phone || "").replace(/\D/g, "");
        if (inputDigits.length < 7 && existingDigits.length < 7) {
            toast({ title: "Phone Required", description: "Please enter a valid phone number (minimum 7 digits).", variant: "destructive" });
            return;
        }
        if (!user.resumeUrl && !resumeFile) {
            toast({ title: "Resume Required", description: "Please upload your resume to continue.", variant: "destructive" });
            return;
        }
        if (!user.profileStats?.hasSkills && selectedSkillIds.length === 0) {
            toast({ title: "Skills Required", description: "Please select at least one skill.", variant: "destructive" });
            return;
        }

        setIsSubmitting(true);
        try {
            const { data: sessionData } = await supabase.auth.getSession();
            const token = sessionData?.session?.access_token;
            const authHeaders: Record<string, string> = { "Content-Type": "application/json" };
            if (token) authHeaders["Authorization"] = `Bearer ${token}`;

            // 1. Upload Resume if needed
            let currentResumeUrl = user.resumeUrl || "";
            if (!user.resumeUrl && resumeFile) {
                setUploadProgress(30);

                let uploadedUrl = "";

                // Attempt 1: Get presigned upload URL from our API for direct Cloudflare R2 upload
                try {
                    const presignedResponse = await fetch(`/api/users/${user.uuid}/resume/presigned`, {
                        method: "POST",
                        headers: authHeaders,
                        body: JSON.stringify({ 
                            fileName: resumeFile.name, 
                            contentType: resumeFile.type || 'application/pdf'
                        }),
                    });

                    if (presignedResponse.ok) {
                        const { url, r2Uri } = await presignedResponse.json();
                        setUploadProgress(50);

                        // Direct upload to Cloudflare R2
                        const uploadResponse = await fetch(url, {
                            method: "PUT",
                            body: resumeFile,
                            headers: {
                                "Content-Type": resumeFile.type || 'application/pdf',
                            },
                        });

                        if (uploadResponse.ok) {
                            uploadedUrl = r2Uri;
                        }
                    }
                } catch (presignedErr) {
                    console.warn("Direct R2 presigned upload error, falling back to server proxy upload:", presignedErr);
                }

                // Attempt 2 (Fallback): Upload via server proxy endpoint if direct R2 was not completed
                if (!uploadedUrl) {
                    setUploadProgress(45);
                    const formData = new FormData();
                    formData.append("file", resumeFile);

                    const proxyHeaders: Record<string, string> = {};
                    if (token) proxyHeaders["Authorization"] = `Bearer ${token}`;

                    const proxyResponse = await fetch(`/api/users/${user.uuid}/resume/upload`, {
                        method: "POST",
                        headers: proxyHeaders,
                        body: formData,
                    });

                    if (!proxyResponse.ok) {
                        const errorData = await proxyResponse.json().catch(() => ({}));
                        throw new Error(errorData.error || "Failed to upload resume.");
                    }

                    const proxyData = await proxyResponse.json();
                    uploadedUrl = proxyData.resumeUrl || proxyData.resume_url;
                }

                currentResumeUrl = uploadedUrl;

                const resumeRes = await fetch(`/api/users/${user.uuid}/resume`, {
                    method: "PUT",
                    headers: authHeaders,
                    body: JSON.stringify({ resumeUrl: currentResumeUrl }),
                });
                if (!resumeRes.ok) throw new Error("Failed to save resume URL.");
                setUploadProgress(70);
            }

            // 2. Save Phone, and all other details
            const formattedPhone = phone ? `${countryCode}${phone.replace(/\D/g, '')}` : "";
            const finalPhone = formattedPhone || user.phone || "";
           
            
            // Clean empty entries from education, experience, projects, achievements, certifications
            const finalEducation = education.filter(e => e.institution || e.degree || e.fieldOfStudy);
            const finalExperience = experience.filter(e => e.company || e.title);
            const finalProjects = projects.filter(p => p.name || p.description);
            const finalAchievements = achievements.filter(Boolean);
            const finalCertifications = certifications.filter(Boolean);

            const profileRes = await fetch(`/api/users/${user.uuid}`, {
                method: "PUT",
                headers: authHeaders,
                body: JSON.stringify({ 
                    name: user.name, 
                    email: user.email, 
                    phone: finalPhone, 
                    
                    linkedinUrl: linkedinUrl || user.linkedinUrl,
                    githubUrl: githubUrl || user.githubUrl,
                    portfolioUrl: portfolioUrl || user.portfolioUrl,
                    country: selectedCountry || user.country || undefined,
                    state: selectedState || user.state || undefined,
                    currentCity: selectedCity || user.currentCity || undefined,
                    countryId: selectedCountryId || undefined,
                    stateId: selectedStateId || undefined,
                    cityId: selectedCityId || undefined,
                    education: finalEducation,
                    experience: finalExperience,
                    projects: finalProjects,
                    achievements: finalAchievements,
                    certifications: finalCertifications,
                    metadata: user.metadata,
                    role: user.role
                }),
            });
            if (!profileRes.ok) throw new Error("Failed to save profile info.");

            // 3. Save Skills subcollection if selected
            if (selectedSkillIds.length > 0) {
                setUploadProgress(85);
                const skillsToSave = selectedSkillIds.map(uuid => {
                    const skill = masterSkills.find(s => s.uuid === uuid);
                    return { id: uuid, name: skill?.name || "" };
                });
                const { data: sessionData } = await supabase.auth.getSession();
                const token = sessionData?.session?.access_token;
                const headers: Record<string, string> = { "Content-Type": "application/json" };
                if (token) headers["Authorization"] = `Bearer ${token}`;

                const skillsRes = await fetch(`/api/users/${user.uuid}/skills`, {
                    method: "POST",
                    headers,
                    body: JSON.stringify({ skills: skillsToSave }),
                });
                if (!skillsRes.ok) throw new Error("Failed to save skills.");
            }

            // 4. Auto-join Communities matching selections
            try {
                await fetch('/api/communities/onboarding-autojoin', {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        userUuid: user.uuid,
                        skills: selectedSkillIds,
                        countries: selectedCountries,
                        interests: selectedInterests,
                        goals: selectedGoals
                    })
                });
            } catch (commErr) {
                console.error("Auto-joining communities failed:", commErr);
            }

            setUploadProgress(100);

            // 5. Fetch fresh profile & update context
            const updatedProfileRes = await fetch(`/api/users?uid=${user.uuid}`, { headers: authHeaders });
            const updatedProfile = updatedProfileRes.ok ? await updatedProfileRes.json().catch(() => null) : null;
            // Never replace the signed-in user with an error body.
            if (updatedProfile && updatedProfile.uuid) {
                setUser(updatedProfile);
            }

            toast({ title: "Profile Completed! 🎉", description: "You're all set to explore jobs!" });
            router.push('/');

        } catch (error: any) {
            console.error("Onboarding error:", error);
            toast({ title: "Submission Failed", description: error.message || "An unexpected error occurred.", variant: "destructive" });
        } finally {
            setIsSubmitting(false);
            setUploadProgress(null);
        }
    };

    if (loading || !user) return null;

    const needsPhone = !user.phone || user.phone.trim().replace(/\D/g, "").length < 7;
    const needsResume = !user.resumeUrl || user.resumeUrl.trim() === "";
    const needsSkills = !(
        user.profileStats?.hasSkills ||
        (Array.isArray(user.skills) && user.skills.length > 0) ||
        (Array.isArray((user as any).skill_ids) && (user as any).skill_ids.length > 0) ||
        (Array.isArray((user as any).skillIds) && (user as any).skillIds.length > 0) ||
        (Array.isArray((user as any).jobseeker_skills) && (user as any).jobseeker_skills.length > 0)
    );
    const needsLocation = !(
        (user?.country || user?.countryId) &&
        (user?.state || user?.stateId) &&
        (user?.currentCity || user?.cityId)
    );

    const needsLinkedin = !user.linkedinUrl || user.linkedinUrl.trim() === "";
    const needsGithub = !user.githubUrl || user.githubUrl.trim() === "";
    const needsPortfolio = !user.portfolioUrl || user.portfolioUrl.trim() === "";

    const needsEducation = !user.profileStats?.hasEducation && (!user.education || user.education.length === 0);
    const needsExperience = !user.profileStats?.hasEmployment && (!user.experience || user.experience.length === 0);
    const needsProjects = !user.profileStats?.hasProjects && (!user.projects || user.projects.length === 0);
    const needsAchievements = !(
        (Array.isArray((user as any).jobseekerAchievements) && (user as any).jobseekerAchievements.length > 0) ||
        (Array.isArray((user as any).jobseeker_achievements) && (user as any).jobseeker_achievements.length > 0) ||
        (Array.isArray(user.metadata?.achievements) && user.metadata.achievements.length > 0) ||
        (Array.isArray(user.achievements) && user.achievements.length > 0)
    );
    const needsCertifications = !(
        (Array.isArray((user as any).jobseekerCertifications) && (user as any).jobseekerCertifications.length > 0) ||
        (Array.isArray((user as any).jobseeker_certifications) && (user as any).jobseeker_certifications.length > 0) ||
        (Array.isArray(user.metadata?.certifications) && user.metadata.certifications.length > 0) ||
        (Array.isArray(user.certifications) && user.certifications.length > 0)
    );
    const needsCommunities = !(
        (Array.isArray(user.jobseekerPreferredLocations) && user.jobseekerPreferredLocations.length > 0) ||
        (Array.isArray(user.preferredLocations) && user.preferredLocations.length > 0)
    );

    const hasAnyIncompleteField = needsLocation || needsPhone || needsResume || needsSkills || 
        needsEducation || needsExperience || needsProjects || needsAchievements || 
        needsCertifications || needsLinkedin || needsGithub || needsPortfolio || needsCommunities;

    // Accurate weighted profile completion score (0-100%)
    const calculateProgressPct = () => {
        let score = 0;

        // 1. Phone number (15%)
        const currentPhone = phone || user?.phone || "";
        if (currentPhone.replace(/\D/g, "").length >= 7) {
            score += 15;
        }

        // 2. Location Hierarchy (20%)
        const cName = selectedCountry || user?.country;
        const sName = selectedState || user?.state;
        const ciName = selectedCity || user?.currentCity;
        if (cName && sName && ciName) {
            score += 20;
        } else if (cName && sName) {
            score += 13;
        } else if (cName) {
            score += 7;
        }

        // 3. Resume (20%)
        if (resumeFile || user?.resumeUrl) {
            score += 20;
        }

        // 4. Skills (20%)
        if (selectedSkillIds.length > 0 || user?.profileStats?.hasSkills) {
            score += 20;
        }

        // 5. Education (10%)
        if (education.length > 0 || user?.profileStats?.hasEducation || (user?.education && user.education.length > 0)) {
            score += 10;
        }

        // 6. Work Experience (10%)
        if (experience.length > 0 || user?.profileStats?.hasEmployment || (user?.experience && user.experience.length > 0)) {
            score += 10;
        }

        // 7. Social / Portfolio Links (5%)
        if (linkedinUrl || githubUrl || portfolioUrl || user?.linkedinUrl || user?.githubUrl || user?.portfolioUrl) {
            score += 5;
        }

        return Math.min(100, Math.max(0, score));
    };

    const progressPct = calculateProgressPct();

    // Only the sections the user still has to fill in are rendered, so list those.
    const requiredChecklist = [
        needsLocation && { label: "Country, state and city", done: !!((selectedCountry || user.country) && (selectedState || user.state) && (selectedCity || selectedCityId || user.currentCity)) },
        needsPhone && { label: "Phone number", done: phone.replace(/\D/g, "").length >= 7 },
        needsResume && { label: "Resume", done: !!resumeFile },
        needsSkills && { label: "At least one skill", done: selectedSkillIds.length > 0 },
    ].filter(Boolean) as { label: string; done: boolean }[];

    if (!hasAnyIncompleteField) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-6 lg:p-8 relative z-10 text-center"
                >
                    <div className="w-14 h-14 bg-emerald-600 rounded-md flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-2">
                        Profile Complete
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                        All your profile fields are fully completed. You're ready to explore jobs and apply with your profile.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                            type="button"
                            onClick={() => router.push('/jobs')}
                            className="flex-1 h-11 rounded-md bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors"
                        >
                            Explore Jobs
                            <ChevronRight className="w-4 h-4 ml-1.5" />
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => router.push('/profile')}
                            className="h-11 px-5 rounded-md border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                        >
                            View Profile
                        </Button>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (buildMethod === null) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 lg:p-8 relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full max-w-xl bg-white rounded-lg shadow-sm border border-slate-200 p-6 lg:p-8 relative z-10 text-center"
                >
                    <div className="mb-6 mt-2">
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
                            How would you like to build your profile?
                        </h1>
                        <p className="text-slate-500 text-sm">
                            Choose a method to set up your JobsDart profile and start applying.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {/* Option 1: Upload Resume */}
                        <motion.button
                            type="button"
                            onClick={() => setBuildMethod('upload')}
                            className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 bg-white hover:border-blue-600 transition-colors text-left group"
                        >
                            <div className="w-12 h-12 rounded-md bg-blue-700 text-white flex items-center justify-center shrink-0">
                                <UploadCloud className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-slate-900 mb-0.5 group-hover:text-blue-700 transition-colors">
                                    Upload my Resume
                                </h3>
                                <p className="text-slate-500 text-xs leading-relaxed">
                                    Automatically parse your resume to fill your contact details and skills.
                                </p>
                            </div>
                        </motion.button>

                        {/* Option 2: Fill Manually */}
                        <motion.button
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            type="button"
                            onClick={() => setBuildMethod('manual')}
                            className="flex items-center gap-6 p-6 rounded-3xl border-2 border-slate-100 bg-white hover:border-indigo-500 hover:shadow-lg transition-all text-left group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:scale-110 transition-all">
                                <FileText className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-800 mb-1 group-hover:text-indigo-600 transition-colors">
                                    Fill it Manually
                                </h3>
                                <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                                    Skip the AI auto-fill and enter your phone number, skills, and profile details manually.
                                </p>
                            </div>
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (buildMethod === 'upload' && !resumeFile) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="w-full max-w-xl bg-white rounded-lg shadow-sm border border-slate-200 p-6 lg:p-8 relative z-10"
                >
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setBuildMethod(null)}
                        className="absolute top-6 left-6 text-slate-500 hover:text-slate-800 flex items-center gap-1.5 text-xs font-black uppercase tracking-wider rounded-xl py-2 px-3 hover:bg-slate-50 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Back
                    </Button>

                    <div className="text-center mb-6 mt-4">
                        <div className="w-12 h-12 bg-blue-700 rounded-md flex items-center justify-center mx-auto mb-4">
                            <UploadCloud className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 tracking-tight mb-1.5">Upload your resume</h1>
                        <p className="text-slate-500 text-sm">Extract details from your resume to pre-fill your profile.</p>
                    </div>

                    <div className="space-y-4">
                        <div className="relative group">
                            <div className="absolute inset-0 bg-slate-50 rounded-lg border-2 border-dashed border-slate-300 group-hover:border-blue-500 transition-colors" />
                            <div className="relative px-6 py-12 flex flex-col items-center justify-center text-center cursor-pointer">
                                <UploadCloud className="w-12 h-12 mb-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                                <h3 className="text-base font-bold text-slate-700 mb-1">
                                    Click to upload or drag and drop
                                </h3>
                                <p className="text-xs text-slate-500 max-w-[200px]">
                                    PDF, DOC, or DOCX (max. 5MB)
                                </p>
                                <Input
                                    type="file"
                                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={(e) => pickResumeFile(e.target)}
                                />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-5 sm:p-6 lg:p-8 relative z-10"
            >
                <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                        setBuildMethod(null);
                        setResumeFile(null);
                    }}
                    className="absolute top-4 left-4 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider rounded-md py-1.5 px-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" /> Back
                </Button>

                <div className="text-center mb-6 mt-4">
                    <div className="w-12 h-12 bg-blue-700 rounded-md flex items-center justify-center mx-auto mb-3">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-1.5">Complete your profile</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Add a few details to finalize your professional profile.</p>
                </div>

                {/* Live progress bar */}
                <div className="mb-6 p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-md border border-slate-200 dark:border-slate-800">
                    <div className="flex justify-between items-center text-xs text-slate-600 dark:text-slate-400 mb-2 font-semibold">
                        <span>Profile Completion Rate</span>
                        <span className="font-bold text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded border border-blue-100 dark:border-blue-900">{progressPct}%</span>
                    </div>
                    <Progress value={progressPct} className="h-2 bg-slate-200 dark:bg-slate-700" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Location Hierarchy Selector */}
                    {needsLocation && (
                        <div className="space-y-3 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-md border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-blue-700" />
                                    Your Primary Location <span className="text-rose-500 font-bold">*</span>
                                </label>
                                <span className="text-[11px] font-bold text-rose-500 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-0.5 rounded-full border border-rose-200 dark:border-rose-900/40">
                                    Required
                                </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                                        Country <span className="text-rose-500">*</span>
                                    </label>
                                    <SearchableCombobox
                                        options={dbCountries}
                                        value={selectedCountryId || selectedCountry}
                                        placeholder="Select Country"
                                        emptyText="No countries found."
                                        onSelect={(c) => {
                                            setSelectedCountry(c.name);
                                            setSelectedCountryId(c.id || null);
                                            setSelectedState("");
                                            setSelectedStateId(null);
                                            setSelectedCity("");
                                            setSelectedCityId(null);
                                            setDbStates([]);
                                            setDbCities([]);
                                        }}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                                        State / Province <span className="text-rose-500">*</span>
                                    </label>
                                    <SearchableCombobox
                                        options={dbStates}
                                        value={selectedStateId || selectedState}
                                        placeholder={loadingStates ? "Loading states..." : "Select State"}
                                        disabled={!selectedCountry && !selectedCountryId}
                                        emptyText={(!selectedCountry && !selectedCountryId) ? "Select country first" : (loadingStates ? "Loading states..." : "No states found.")}
                                        onSelect={(s) => {
                                            setSelectedState(s.name);
                                            setSelectedStateId(s.id || null);
                                            setSelectedCity("");
                                            setSelectedCityId(null);
                                            setDbCities([]);
                                        }}
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold text-slate-600 dark:text-slate-400">
                                        City / Metro <span className="text-rose-500">*</span>
                                    </label>
                                    <SearchableCombobox
                                        options={dbCities}
                                        value={selectedCityId || selectedCity}
                                        placeholder={loadingCities ? "Loading cities..." : "Select City"}
                                        disabled={!selectedState && !selectedStateId}
                                        emptyText={(!selectedState && !selectedStateId) ? "Select state first" : (loadingCities ? "Loading cities..." : "No cities found.")}
                                        onSelect={(ci) => {
                                            setSelectedCity(ci.name);
                                            setSelectedCityId(ci.id || null);
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Phone & Contact Details */}
                    {needsPhone && (
                        <div className="space-y-3 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                            <label className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                <Phone className="w-4 h-4 text-emerald-500" />
                                Your Phone Number
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
                                <div className="sm:col-span-1">
                                    <CountryCodeSelect
                                        value={countryCode}
                                        onChange={setCountryCode}
                                        className="h-11 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-bold text-sm"
                                    />
                                </div>
                                <div className="sm:col-span-3">
                                    <Input
                                        type="tel"
                                        maxLength={15}
                                        placeholder="9876543210"
                                        className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm font-medium transition-all"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Social & Portfolio Links */}
                    {(needsLinkedin || needsGithub || needsPortfolio) && (
                        <div className="space-y-4 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                            <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                <Globe className="w-4 h-4 text-indigo-500" />
                                Social & Portfolio Profiles
                            </h3>
                            <div className={cn(
                                "grid grid-cols-1 gap-4",
                                [needsLinkedin, needsGithub, needsPortfolio].filter(Boolean).length === 3 ? "sm:grid-cols-3" :
                                [needsLinkedin, needsGithub, needsPortfolio].filter(Boolean).length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-1"
                            )}>
                                {needsLinkedin && (
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                            <Building2 className="w-3.5 h-3.5 text-blue-500" />
                                            LinkedIn URL
                                        </label>
                                        <Input
                                            placeholder="https://linkedin.com/in/..."
                                            className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            value={linkedinUrl}
                                            onChange={(e) => setLinkedinUrl(e.target.value)}
                                        />
                                    </div>
                                )}
                                {needsGithub && (
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                            <Building2 className="w-3.5 h-3.5 text-slate-800 dark:text-slate-200" />
                                            GitHub URL
                                        </label>
                                        <Input
                                            placeholder="https://github.com/..."
                                            className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            value={githubUrl}
                                            onChange={(e) => setGithubUrl(e.target.value)}
                                        />
                                    </div>
                                )}
                                {needsPortfolio && (
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
                                            <Globe className="w-3.5 h-3.5 text-sky-500" />
                                            Portfolio Website
                                        </label>
                                        <Input
                                            placeholder="https://yourportfolio.com"
                                            className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            value={portfolioUrl}
                                            onChange={(e) => setPortfolioUrl(e.target.value)}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Resume Upload */}
                    {needsResume && (
                        <div className="space-y-3 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                            <label className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-violet-500" />
                                Upload your Resume
                            </label>
                            <div className="relative group">
                                <div className={`absolute inset-0 bg-white dark:bg-slate-800 rounded-md border-2 border-dashed transition-colors ${resumeFile ? 'border-blue-600' : 'border-slate-300 dark:border-slate-700 group-hover:border-blue-500'}`} />
                                <div className="relative px-5 py-6 flex flex-col items-center justify-center text-center cursor-pointer">
                                    <UploadCloud className={`w-8 h-8 mb-2 transition-colors ${resumeFile ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400 group-hover:text-blue-600'}`} />
                                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-1">
                                        {resumeFile ? 'Resume File Attached' : 'Click to upload or drag & drop resume'}
                                    </h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                                        {resumeFile ? resumeFile.name : 'Supported formats: PDF, DOC, DOCX (max. 5MB)'}
                                    </p>
                                    <Input
                                        type="file"
                                        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={(e) => pickResumeFile(e.target)}
                                    />
                                </div>
                            </div>
                            {resumeFile && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleParseResume}
                                    disabled={isParsing}
                                    className="w-full flex items-center justify-center gap-2 border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-md py-2.5 font-semibold text-sm transition-colors"
                                >
                                    <FileText className="w-4 h-4 text-blue-700" />
                                    Auto-fill Form from Resume
                                </Button>
                            )}
                            {uploadProgress !== null && (
                                <div className="space-y-2 mt-4">
                                    <Progress value={uploadProgress} className="h-2 rounded-full bg-slate-200 dark:bg-slate-700" />
                                    <p className="text-xs font-bold text-blue-700 dark:text-blue-400 text-center">
                                        Uploading resume... {Math.round(uploadProgress)}%
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Skills */}
                    {needsSkills && (
                        <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-900/40 rounded-md border border-slate-200 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                                    <Layers className="w-4 h-4 text-blue-700" />
                                    Your Core Skills
                                </label>
                                <span className="text-xs font-semibold text-slate-400">Select all that apply</span>
                            </div>

                            {/* Selected badges */}
                            {selectedSkillIds.length > 0 && (
                                <div className="flex flex-wrap gap-2 p-3 bg-indigo-50/80 dark:bg-indigo-950/40 rounded-xl border border-indigo-100 dark:border-indigo-900">
                                    {selectedSkillIds.map(id => {
                                        const skill = masterSkills.find(s => s.uuid === id);
                                        return skill ? (
                                            <Badge key={id} className="bg-indigo-600 text-white hover:bg-indigo-700 gap-1.5 pr-2 py-1 text-xs font-semibold rounded-lg">
                                                {skill.name}
                                                <button type="button" onClick={() => toggleSkill(id)} className="hover:text-indigo-200 transition-colors">
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </Badge>
                                        ) : null;
                                    })}
                                </div>
                            )}

                            {/* Search filter */}
                            <Input
                                placeholder="Search skills (e.g. React, Node.js, Python)..."
                                value={skillSearch}
                                onChange={e => setSkillSearch(e.target.value)}
                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                            />

                            {/* Skill chips */}
                            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto p-1">
                                {filteredSkills.map(skill => {
                                    const selected = selectedSkillIds.includes(skill.uuid);
                                    return (
                                        <button
                                            key={skill.uuid}
                                            type="button"
                                            onClick={() => toggleSkill(skill.uuid)}
                                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                                                selected
                                                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400 hover:text-indigo-600'
                                            }`}
                                        >
                                            {skill.name}
                                        </button>
                                    );
                                })}
                                {filteredSkills.length === 0 && (
                                    <p className="text-xs text-slate-400 py-2 font-medium">No matching skills found.</p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Education Details */}
                    {needsEducation && (
                        <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                                    Education Details
                                </h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={addEducation}
                                    className="rounded-xl border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold text-xs gap-1.5"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Add Education
                                </Button>
                            </div>
                            {education.map((edu, idx) => (
                                <motion.div 
                                    key={idx} 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                                        <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                                            Education #{idx + 1}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeEducation(idx)}
                                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">School / Institution</label>
                                            <Input
                                                placeholder="e.g. Stanford University"
                                                value={edu.institution || ""}
                                                onChange={(e) => updateEducation(idx, { institution: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Degree</label>
                                            <Input
                                                placeholder="e.g. Bachelor of Science"
                                                value={edu.degree || ""}
                                                onChange={(e) => updateEducation(idx, { degree: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Field of Study</label>
                                            <Input
                                                placeholder="e.g. Computer Science"
                                                value={edu.fieldOfStudy || ""}
                                                onChange={(e) => updateEducation(idx, { fieldOfStudy: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Grade / CGPA</label>
                                            <Input
                                                placeholder="e.g. 3.8/4.0 or 85%"
                                                value={edu.grade || ""}
                                                onChange={(e) => updateEducation(idx, { grade: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Start Date (YYYY-MM)</label>
                                            <Input
                                                placeholder="YYYY-MM (e.g. 2020-09)"
                                                value={edu.startDate || ""}
                                                onChange={(e) => updateEducation(idx, { startDate: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        {!edu.isCurrent && (
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">End Date (YYYY-MM)</label>
                                                <Input
                                                    placeholder="YYYY-MM (e.g. 2024-06)"
                                                    value={edu.endDate || ""}
                                                    onChange={(e) => updateEducation(idx, { endDate: e.target.value })}
                                                    className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-1">
                                        <input
                                            type="checkbox"
                                            id={`edu-current-${idx}`}
                                            checked={!!edu.isCurrent}
                                            onChange={(e) => updateEducation(idx, { isCurrent: e.target.checked, endDate: e.target.checked ? "" : edu.endDate })}
                                            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                        />
                                        <label htmlFor={`edu-current-${idx}`} className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                            I am currently studying here
                                        </label>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Description</label>
                                        <textarea
                                            placeholder="Achievements, coursework, or extra-curricular activities..."
                                            value={edu.description || ""}
                                            onChange={(e) => updateEducation(idx, { description: e.target.value })}
                                            rows={2}
                                            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Work Experience */}
                    {needsExperience && (
                        <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-emerald-600" />
                                    Work Experience
                                </h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={addExperience}
                                    className="rounded-xl border-emerald-200 text-emerald-600 hover:bg-emerald-50 font-bold text-xs gap-1.5"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Add Experience
                                </Button>
                            </div>
                            {experience.map((exp, idx) => (
                                <motion.div 
                                    key={idx} 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                                        <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                                            Experience #{idx + 1}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeExperience(idx)}
                                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Company Name</label>
                                            <Input
                                                placeholder="e.g. Acme Corp"
                                                value={exp.company || ""}
                                                onChange={(e) => updateExperience(idx, { company: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Job Title</label>
                                            <Input
                                                placeholder="e.g. Software Engineer"
                                                value={exp.title || ""}
                                                onChange={(e) => updateExperience(idx, { title: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Location</label>
                                            <Input
                                                placeholder="e.g. Bengaluru, India or Remote"
                                                value={exp.location || ""}
                                                onChange={(e) => updateExperience(idx, { location: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Employment Type</label>
                                            <Select
                                                onValueChange={(val) => updateExperience(idx, { employmentType: val })}
                                                value={exp.employmentType || "Full-time"}
                                            >
                                                <SelectTrigger className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent className="rounded-xl border-slate-200 shadow-xl">
                                                    <SelectItem value="Full-time">Full-time</SelectItem>
                                                    <SelectItem value="Part-time">Part-time</SelectItem>
                                                    <SelectItem value="Contract">Contract</SelectItem>
                                                    <SelectItem value="Internship">Internship</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Start Date (YYYY-MM)</label>
                                            <Input
                                                placeholder="YYYY-MM (e.g. 2021-06)"
                                                value={exp.startDate || ""}
                                                onChange={(e) => updateExperience(idx, { startDate: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        {!exp.isCurrent && (
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">End Date (YYYY-MM)</label>
                                                <Input
                                                    placeholder="YYYY-MM (e.g. 2023-12)"
                                                    value={exp.endDate || ""}
                                                    onChange={(e) => updateExperience(idx, { endDate: e.target.value })}
                                                    className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 pt-1">
                                        <input
                                            type="checkbox"
                                            id={`exp-current-${idx}`}
                                            checked={!!exp.isCurrent}
                                            onChange={(e) => updateExperience(idx, { isCurrent: e.target.checked, endDate: e.target.checked ? "" : exp.endDate })}
                                            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                                        />
                                        <label htmlFor={`exp-current-${idx}`} className="text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                                            I currently work here
                                        </label>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Description</label>
                                        <textarea
                                            placeholder="Describe your achievements, roles, and tech stack used..."
                                            value={exp.description || ""}
                                            onChange={(e) => updateExperience(idx, { description: e.target.value })}
                                            rows={3}
                                            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Projects */}
                    {needsProjects && (
                        <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                            <div className="flex items-center justify-between">
                                <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                    <Layers className="w-5 h-5 text-indigo-600" />
                                    Projects
                                </h3>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={addProject}
                                    className="rounded-xl border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold text-xs gap-1.5"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Add Project
                                </Button>
                            </div>
                            {projects.map((proj, idx) => (
                                <motion.div 
                                    key={idx} 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-4"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800 pb-3">
                                        <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                                            Project #{idx + 1}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => removeProject(idx)}
                                            className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Project Name</label>
                                            <Input
                                                placeholder="e.g. Portfolio Website"
                                                value={proj.name || ""}
                                                onChange={(e) => updateProject(idx, { name: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Project Link / URL</label>
                                            <Input
                                                placeholder="e.g. https://github.com/..."
                                                value={proj.url || ""}
                                                onChange={(e) => updateProject(idx, { url: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Start Date (YYYY-MM)</label>
                                            <Input
                                                placeholder="YYYY-MM (e.g. 2023-01)"
                                                value={proj.startDate || ""}
                                                onChange={(e) => updateProject(idx, { startDate: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 dark:text-slate-300">End Date (YYYY-MM)</label>
                                            <Input
                                                placeholder="YYYY-MM (e.g. 2023-03)"
                                                value={proj.endDate || ""}
                                                onChange={(e) => updateProject(idx, { endDate: e.target.value })}
                                                className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Description</label>
                                        <textarea
                                            placeholder="Describe the project objective, your role, and the tech stack used..."
                                            value={proj.description || ""}
                                            onChange={(e) => updateProject(idx, { description: e.target.value })}
                                            rows={2}
                                            className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {/* Achievements & Certifications */}
                    {(needsAchievements || needsCertifications) && (
                        <div className={cn(
                            "grid grid-cols-1 gap-6 pt-6 border-t border-slate-100 dark:border-slate-800",
                            needsAchievements && needsCertifications ? "md:grid-cols-2" : "md:grid-cols-1"
                        )}>
                            {/* Achievements */}
                            {needsAchievements && (
                                <div className="space-y-4 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                            <Award className="w-4 h-4 text-amber-500" />
                                            Achievements
                                        </h3>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={addAchievement}
                                            className="rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50 font-bold text-xs gap-1"
                                        >
                                            <Plus className="w-3.5 h-3.5" /> Add
                                        </Button>
                                    </div>
                                    <div className="space-y-2.5">
                                        {achievements.map((ach, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <Input
                                                    placeholder="e.g. Won Hackathon 2025"
                                                    value={ach || ""}
                                                    onChange={(e) => updateAchievement(idx, e.target.value)}
                                                    className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium flex-1"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeAchievement(idx)}
                                                    className="p-2.5 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors shrink-0"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Certifications */}
                            {needsCertifications && (
                                <div className="space-y-4 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                                            <Award className="w-4 h-4 text-indigo-500" />
                                            Certifications
                                        </h3>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={addCertification}
                                            className="rounded-xl border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-bold text-xs gap-1"
                                        >
                                            <Plus className="w-3.5 h-3.5" /> Add
                                        </Button>
                                    </div>
                                    <div className="space-y-2.5">
                                        {certifications.map((cert, idx) => (
                                            <div key={idx} className="flex items-center gap-2">
                                                <Input
                                                    placeholder="e.g. AWS Certified Architect"
                                                    value={cert || ""}
                                                    onChange={(e) => updateCertification(idx, e.target.value)}
                                                    className="h-11 rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium flex-1"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => removeCertification(idx)}
                                                    className="p-2.5 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors shrink-0"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Communities Network Setup */}
                    {needsCommunities && (
                        <div className="space-y-5 p-6 bg-slate-50/60 dark:bg-slate-900/40 rounded-2xl border border-slate-200/80 dark:border-slate-800">
                            <div className="space-y-1">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-200 flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-blue-700" />
                                    Communities Network Setup
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Select your target locations, interests, and career goals to automatically connect with relevant hubs.</p>
                            </div>

                            <div className="space-y-4">
                              <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Countries</label>
                                <div className="flex flex-wrap gap-2">
                                  {["India", "USA", "Canada", "Germany", "United Kingdom", "Australia", "Singapore", "UAE"].map(c => {
                                    const active = selectedCountries.includes(c);
                                    return (
                                      <button
                                        key={c}
                                        type="button"
                                        onClick={() => setSelectedCountries(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])}
                                        className={cn(
                                          "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all",
                                          active ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                                        )}
                                      >
                                        {c}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Professional Interests</label>
                                <div className="flex flex-wrap gap-2">
                                  {["React", "Next.js", "Node.js", "Python", "Java", "AI & Machine Learning", "Data Science", "DevOps", "UI/UX Design"].map(i => {
                                    const active = selectedInterests.includes(i);
                                    return (
                                      <button
                                        key={i}
                                        type="button"
                                        onClick={() => setSelectedInterests(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i])}
                                        className={cn(
                                          "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all",
                                          active ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                                        )}
                                      >
                                        {i}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>

                              <div className="space-y-2">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Career Goals</label>
                                <div className="flex flex-wrap gap-2">
                                  {["Resume Reviews", "Mock Interviews", "Career Guidance", "Remote Jobs", "Freelancing"].map(g => {
                                    const active = selectedGoals.includes(g);
                                    return (
                                      <button
                                        key={g}
                                        type="button"
                                        onClick={() => setSelectedGoals(prev => prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g])}
                                        className={cn(
                                          "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all",
                                          active ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-indigo-400"
                                        )}
                                      >
                                        {g}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                        </div>
                    )}

                    {/* Submit */}
                    <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
                        {requiredChecklist.length > 0 && (
                            <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4">
                                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
                                    {requiredChecklist.every(i => i.done) ? "All required details added" : "Required to finish"}
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    {requiredChecklist.map(item => (
                                        <li key={item.label} className={cn("flex items-center gap-2 text-xs font-medium", item.done ? "text-emerald-700 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400")}>
                                            {item.done
                                                ? <CheckCircle2 className="w-4 h-4 shrink-0" />
                                                : <span className="w-4 h-4 shrink-0 rounded-full border-2 border-slate-300 dark:border-slate-600" />}
                                            {item.label}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <Button
                            type="submit"
                            disabled={isSubmitting || uploadProgress !== null}
                            className="w-full h-11 rounded-md bg-blue-700 hover:bg-blue-800 text-white font-semibold text-sm transition-colors disabled:opacity-60"
                        >
                            {isSubmitting ? (
                                <>
                                    <LoaderCircle className="w-5 h-5 mr-3 animate-spin" />
                                    Saving Profile...
                                </>
                            ) : (
                                <>
                                    Complete Profile
                                    <ChevronRight className="w-5 h-5 ml-2" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </motion.div>

            {isParsing && (
                <div className="fixed inset-0 bg-slate-950/60 z-50 flex flex-col items-center justify-center p-4">
                    <motion.div 
                        initial={{ scale: 0.96, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white dark:bg-slate-900 rounded-lg p-6 max-w-sm w-full text-center shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col items-center"
                    >
                        <div className="p-3 bg-blue-50 dark:bg-blue-950/60 rounded-md text-blue-700 dark:text-blue-400 mb-3">
                            <LoaderCircle className="w-6 h-6 animate-spin" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1.5">Analyzing Resume...</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                            Extracting skills, contact information, and work history from your document.
                        </p>
                        <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-semibold text-xs">
                            <span>Processing...</span>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
