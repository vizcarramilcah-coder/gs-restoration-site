import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  CheckCircle2,
  Camera,
  Sparkles,
  Landmark,
  ClipboardList,
  DollarSign,
  Phone,
  Mail,
  User,
  Truck,
  Droplets,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const palette = {
  ivory: "#F8F4EC",
  bronze: "#7A5A46",
  brown: "#4A3426",
  gold: "#C9A24B",
  sand: "#E8DDCA",
};

const services = [
  {
    title: "Headstone Cleaning",
    text: "Safe, respectful cleaning for marble, granite, limestone, and other memorial surfaces.",
    icon: Droplets,
  },
  {
    title: "Biological Growth Removal",
    text: "Targeted removal of lichen, moss, algae, and surface buildup without harsh treatment methods.",
    icon: Sparkles,
  },
  {
    title: "Inscription & Lettering Restoration",
    text: "Improved readability for worn lettering where conditions and stone type allow.",
    icon: FileText,
  },
  {
    title: "Historic Gravestone Preservation",
    text: "Preservation-focused care designed for older memorials that require extra caution and documentation.",
    icon: Landmark,
  },
  {
    title: "Memorial Maintenance",
    text: "Scheduled maintenance plans for families, churches, and caretakers who want memorials kept in dignified condition.",
    icon: ClipboardList,
  },
];

const credibilityPoints = [
  "Respect-first restoration approach with preservation-minded methods.",
  "Clear job-stage communication from quote to completion.",
  "Before-and-after photo documentation included with completed work.",
  "Written scope review before restoration begins.",
  "Inspection fee is credited toward approved restoration work.",
];

const statuses = [
  { key: "quote", label: "Quote Received", icon: FileText },
  { key: "scheduled", label: "Appointment Scheduled", icon: Calendar },
  { key: "arrival", label: "Team Member Arriving", icon: Truck },
  { key: "cleaning", label: "Stone Cleaning In Progress", icon: Droplets },
  { key: "complete", label: "Restoration Complete", icon: CheckCircle2 },
];

const beforeAfter = [
  {
    title: "Family Memorial Refresh",
    before:
      "Darkened buildup, moss around base, and faded readability across upper inscription.",
    after:
      "Surface cleaned, growth removed, lettering visibly clearer, and memorial presentation restored.",
  },
  {
    title: "Historic Marker Preservation",
    before:
      "Heavy lichen coverage and age-related staining hiding details of the stone face.",
    after:
      "Preservation-focused cleaning completed with improved legibility and reduced biological growth.",
  },
  {
    title: "Routine Memorial Maintenance",
    before:
      "Weather film, debris accumulation, and dull finish across the monument.",
    after:
      "Clean finish, neat surrounding area, and renewed memorial appearance.",
  },
];

const demoDates = [
  "2026-03-10",
  "2026-03-12",
  "2026-03-13",
  "2026-03-16",
  "2026-03-18",
  "2026-03-19",
  "2026-03-20",
  "2026-03-23",
  "2026-03-25",
  "2026-03-27",
];

function formatDate(dateString) {
  if (!dateString) return "TBD";
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function getStepDetails(form, trackerId) {
  const serviceLabel = form.service || "Restoration review";
  return [
    {
      title: "Quote received",
      description: `Request ${trackerId} logged for ${serviceLabel}. Initial details are now under review.`,
      eta: "Immediate",
    },
    {
      title: "Appointment scheduled",
      description: form.date
        ? `Inspection booked for ${formatDate(form.date)}. A $25.00 inspection and quote fee applies and is credited toward approved restoration work.`
        : "Inspection date pending calendar selection.",
      eta: form.date ? formatDate(form.date) : "Pending",
    },
    {
      title: "Team member arriving",
      description: `Arrival notice sent to ${form.email || "customer contact"} before on-site service begins.`,
      eta: "On service day",
    },
    {
      title: "Stone cleaning process",
      description:
        "Cleaning, biological growth removal, and approved restoration work move forward according to the reviewed scope.",
      eta: "During service window",
    },
    {
      title: "Completion",
      description:
        "Final walkthrough, before-and-after documentation, and completion status recorded in the tracker.",
      eta: "After work is finished",
    },
  ];
}

export default function GSRestorationWebsite() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    cemetery: "",
    service: "Headstone Cleaning",
    date: demoDates[0],
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const [trackerId, setTrackerId] = useState("GS-00000");

  useEffect(() => {
    if (!submitted) return;
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev < statuses.length - 1 ? prev + 1 : prev));
    }, 3500);
    return () => clearInterval(interval);
  }, [submitted]);

  useEffect(() => {
    const saved = localStorage.getItem("gs-restoration-booking");
    if (saved) {
      const parsed = JSON.parse(saved);
      setForm(parsed.form || form);
      setSubmitted(Boolean(parsed.submitted));
      setStatusIndex(parsed.statusIndex || 0);
      setTrackerId(parsed.trackerId || "GS-00000");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "gs-restoration-booking",
      JSON.stringify({ form, submitted, statusIndex, trackerId })
    );
  }, [form, submitted, statusIndex, trackerId]);

  const timeline = useMemo(() => getStepDetails(form, trackerId), [form, trackerId]);

  const submitForm = (e) => {
    e.preventDefault();
    const id = `GS-${Math.floor(10000 + Math.random() * 90000)}`;
    setTrackerId(id);
    setStatusIndex(0);
    setSubmitted(true);
  };

  const resetTracker = () => {
    setSubmitted(false);
    setStatusIndex(0);
    setTrackerId("GS-00000");
  };

  return (
    <div
      className="min-h-screen text-stone-900"
      style={{ background: `linear-gradient(180deg, ${palette.ivory} 0%, #fff 35%, ${palette.ivory} 100%)` }}
    >
      <section className="relative overflow-hidden border-b border-stone-200">
        <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(circle at top right, ${palette.gold} 0%, transparent 35%), radial-gradient(circle at left, ${palette.sand} 0%, transparent 28%)` }} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24">
          <div className="space-y-6">
            <Badge className="rounded-full px-4 py-1 text-sm" style={{ backgroundColor: palette.bronze, color: "white" }}>
              G &amp; S Restoration
            </Badge>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl" style={{ color: palette.brown }}>
                Restoring what time has worn.
              </h1>
              <p className="max-w-xl text-base leading-7 text-stone-700 md:text-lg">
                Professional headstone restoration and memorial care with online booking, before-and-after proof, and a live job-status tracker that keeps families informed from quote to completion.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button className="rounded-2xl px-6" style={{ backgroundColor: palette.gold, color: palette.brown }}>
                Book Inspection
              </Button>
              <Button variant="outline" className="rounded-2xl border-2 px-6" style={{ borderColor: palette.bronze, color: palette.bronze }}>
                View Before &amp; Afters
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                ["$25.00", "Inspection & Quote"],
                ["5 Steps", "Live Status Timeline"],
                ["Photo Proof", "Before & After Delivery"],
              ].map(([value, label]) => (
                <Card key={label} className="rounded-2xl border-stone-200 bg-white/80 shadow-sm backdrop-blur">
                  <CardContent className="p-4">
                    <div className="text-2xl font-semibold" style={{ color: palette.brown }}>{value}</div>
                    <div className="text-sm text-stone-600">{label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="rounded-[28px] border-stone-200 bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl" style={{ color: palette.brown }}>Online Calendar Booking</CardTitle>
                <CardDescription>
                  Lock in an inspection, request a quote, and generate a live tracker instantly.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="grid gap-4" onSubmit={submitForm}>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                        <Input
                          id="name"
                          className="pl-10"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                        <Input
                          id="phone"
                          className="pl-10"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(555) 555-5555"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                        <Input
                          id="email"
                          type="email"
                          className="pl-10"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="cemetery">Cemetery / Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-stone-400" />
                        <Input
                          id="cemetery"
                          className="pl-10"
                          value={form.cemetery}
                          onChange={(e) => setForm({ ...form, cemetery: e.target.value })}
                          placeholder="Memorial site name"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="service">Service Needed</Label>
                      <select
                        id="service"
                        className="h-10 rounded-md border border-stone-300 bg-white px-3 text-sm"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                      >
                        {services.map((service) => (
                          <option key={service.title} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="date">Preferred Appointment Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        min={demoDates[0]}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="details">Stone Details / Request Notes</Label>
                    <Textarea
                      id="details"
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Share condition details, inscription concerns, or access notes."
                      rows={4}
                    />
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-stone-700">
                    A <span className="font-semibold">$25.00 inspection and quote fee</span> is due at booking and is applied toward the final restoration purchase when work is approved.
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button type="submit" className="rounded-2xl px-6" style={{ backgroundColor: palette.bronze }}>
                      Submit Booking &amp; Generate Tracker
                    </Button>
                    {submitted && (
                      <Button type="button" variant="outline" className="rounded-2xl" onClick={resetTracker}>
                        Reset Demo
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Services</p>
            <h2 className="text-3xl font-semibold" style={{ color: palette.brown }}>Care options built around the stone, not guesswork.</h2>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card key={service.title} className="rounded-3xl border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="space-y-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: palette.sand }}>
                    <Icon className="h-6 w-6" style={{ color: palette.bronze }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold" style={{ color: palette.brown }}>{service.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{service.text}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-[1.15fr,0.85fr]">
          <Card className="rounded-[28px] border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl" style={{ color: palette.brown }}>
                <Clock className="h-6 w-6" /> Live Job-Status Tracker
              </CardTitle>
              <CardDescription>
                Connected to form submissions. Each booking creates a five-step restoration timeline.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4 text-sm">
                <Badge className="rounded-full" style={{ backgroundColor: palette.gold, color: palette.brown }}>
                  Tracker ID: {trackerId}
                </Badge>
                <span className="text-stone-600">Client: {form.name || "Awaiting booking"}</span>
                <span className="text-stone-600">Service: {form.service}</span>
              </div>

              <div className="space-y-4">
                {timeline.map((step, index) => {
                  const status = statuses[index];
                  const Icon = status.icon;
                  const isDone = index <= statusIndex && submitted;
                  const isActive = index === statusIndex && submitted;

                  return (
                    <div key={step.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full border-2"
                          style={{
                            borderColor: isDone ? palette.gold : "#D6D3D1",
                            backgroundColor: isDone ? "#FFF7E5" : "white",
                          }}
                        >
                          <Icon className="h-5 w-5" style={{ color: isDone ? palette.bronze : "#A8A29E" }} />
                        </div>
                        {index < timeline.length - 1 && <div className="mt-2 h-16 w-px bg-stone-300" />}
                      </div>
                      <div className="flex-1 rounded-2xl border p-4"
                        style={{
                          borderColor: isActive ? palette.gold : "#E7E5E4",
                          backgroundColor: isActive ? "#FFFDF7" : "white",
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <h3 className="font-semibold" style={{ color: palette.brown }}>{step.title}</h3>
                          <Badge variant="outline" className="rounded-full text-xs">
                            {isDone ? "Updated" : "Queued"}
                          </Badge>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-stone-600">{step.description}</p>
                        <p className="mt-2 text-xs uppercase tracking-wide text-stone-500">ETA: {step.eta}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-[28px] border-stone-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl" style={{ color: palette.brown }}>Booking Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm leading-6 text-stone-700">
                <div className="flex gap-3">
                  <Calendar className="mt-1 h-5 w-5" style={{ color: palette.gold }} />
                  <p>Choose an appointment slot using the online calendar form.</p>
                </div>
                <div className="flex gap-3">
                  <DollarSign className="mt-1 h-5 w-5" style={{ color: palette.gold }} />
                  <p>Pay the $25.00 inspection and quote fee, which is credited toward approved restoration.</p>
                </div>
                <div className="flex gap-3">
                  <ClipboardList className="mt-1 h-5 w-5" style={{ color: palette.gold }} />
                  <p>Receive a written scope, service timeline, and tracker ID after submission.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[28px] border-stone-200 bg-white shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl" style={{ color: palette.brown }}>Credibility</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {credibilityPoints.map((point) => (
                  <div key={point} className="flex gap-3 rounded-2xl bg-stone-50 p-3 text-sm text-stone-700">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" style={{ color: palette.bronze }} />
                    <span>{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Before & After</p>
            <h2 className="text-3xl font-semibold" style={{ color: palette.brown }}>Proof matters. Show the work.</h2>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {beforeAfter.map((item, idx) => (
            <Card key={item.title} className="overflow-hidden rounded-[28px] border-stone-200 bg-white shadow-sm">
              <div className="grid grid-cols-2">
                <div className="flex min-h-[180px] flex-col justify-end p-5" style={{ background: "linear-gradient(180deg, #D6D3D1 0%, #A8A29E 100%)" }}>
                  <Badge className="mb-3 w-fit rounded-full bg-black/50">Before</Badge>
                  <Camera className="mb-2 h-6 w-6 text-white" />
                  <p className="text-sm text-white/90">Weathered condition view</p>
                </div>
                <div className="flex min-h-[180px] flex-col justify-end p-5" style={{ background: `linear-gradient(180deg, ${palette.gold} 0%, ${palette.bronze} 100%)` }}>
                  <Badge className="mb-3 w-fit rounded-full bg-white/20 text-white">After</Badge>
                  <Sparkles className="mb-2 h-6 w-6 text-white" />
                  <p className="text-sm text-white/90">Restored presentation view</p>
                </div>
              </div>
              <CardContent className="space-y-3 p-6">
                <h3 className="text-lg font-semibold" style={{ color: palette.brown }}>{item.title}</h3>
                <div className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-700">
                  <span className="font-semibold">Before:</span> {item.before}
                </div>
                <div className="rounded-2xl p-4 text-sm text-stone-700" style={{ backgroundColor: "#FFF8E8" }}>
                  <span className="font-semibold">After:</span> {item.after}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-[28px] border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ color: palette.brown }}>Pricing Structure</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-stone-700">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="text-lg font-semibold" style={{ color: palette.brown }}>$25.00 Inspection &amp; Quote</div>
                <p className="mt-1 leading-6">Collected at booking and credited toward the final restoration purchase when the job is approved.</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4 rounded-2xl bg-stone-50 p-4">
                  <span>Cleaning-only projects</span>
                  <span className="font-semibold">Custom quote</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl bg-stone-50 p-4">
                  <span>Biological growth removal</span>
                  <span className="font-semibold">Custom quote</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl bg-stone-50 p-4">
                  <span>Lettering restoration</span>
                  <span className="font-semibold">Custom quote</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl bg-stone-50 p-4">
                  <span>Historic preservation work</span>
                  <span className="font-semibold">Site-based quote</span>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-2xl bg-stone-50 p-4">
                  <span>Ongoing memorial maintenance</span>
                  <span className="font-semibold">Monthly / seasonal plan</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[28px] border-stone-200 bg-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl" style={{ color: palette.brown }}>Legal / Disclaimers</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-6 text-stone-700">
              <p>
                Results vary based on stone age, material, prior repairs, environmental damage, and cemetery regulations.
              </p>
              <Separator />
              <p>
                G &amp; S Restoration uses care-focused methods, but no restoration can guarantee full reversal of deterioration, staining, cracking, or lettering loss.
              </p>
              <Separator />
              <p>
                Customer is responsible for confirming cemetery access, permissions, and any site-specific restrictions before service day.
              </p>
              <Separator />
              <p>
                Historic and fragile stones may require preservation-only recommendations instead of aggressive restoration work.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-white/80">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 md:grid-cols-2 md:px-10">
          <div>
            <h3 className="text-2xl font-semibold" style={{ color: palette.brown }}>G &amp; S Restoration</h3>
            <p className="mt-2 text-stone-600">Restoring what time has worn.</p>
          </div>
          <div className="text-sm leading-7 text-stone-600 md:text-right">
            <p>Online calendar booking available</p>
            <p>Live job-status tracker connected to submissions</p>
            <p>Before-and-after proof delivered with completed work</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
