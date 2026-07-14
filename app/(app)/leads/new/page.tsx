"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  leadIntakeSchema,
  type LeadIntakeForm,
  ageFromDob,
  ALL_CARRIERS,
  DECLINED_CARRIERS,
} from "@/features/leads/schema/lead-schema";
import { useCreateLead } from "@/features/leads/hooks/use-create-lead";

export default function NewLeadPage() {
  const router = useRouter();
  const createLead = useCreateLead();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<LeadIntakeForm>({
    resolver: zodResolver(leadIntakeSchema),
    defaultValues: {
      location: "Troy",
      service: "Psychotherapy",
      appointmentType: "Either",
      referralChannel: "Google Ads",
    },
  });

  const dob = watch("dob");
  const referralChannel = watch("referralChannel");
  const carrier = watch("carrier");
  const age = ageFromDob(dob ?? "");
  const isMinor = age !== null && age < 18;
  const isDeclinedCarrier = carrier && DECLINED_CARRIERS.includes(carrier);

  const onSubmit = handleSubmit(async (values) => {
    const lead = await createLead.mutateAsync({
      name: values.name,
      age: age ?? 0,
      zip: values.zip,
      location: values.location,
      service: values.service,
      appointmentType: values.appointmentType,
      referralChannel: values.referralChannel,
      referrerName: values.referrerName,
      carrier: values.carrier,
      ownerId: "sj",
      reason: values.reason,
    });
    router.push(`/leads/${lead.id}`);
  });

  return (
    <div className="max-w-2xl">
      <PageHeader title="New Lead" subtitle="Structured intake — replaces free-text spreadsheet entry" />
      <Card>
        <CardContent>
          <form onSubmit={onSubmit} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="name">Client name</Label>
              <Input id="name" {...register("name")} placeholder="Jordan Michaels" />
              {errors.name && <p className="text-xs text-danger mt-1">{errors.name.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="dob">Date of birth</Label>
                <Input id="dob" type="date" {...register("dob")} />
                {errors.dob && <p className="text-xs text-danger mt-1">{errors.dob.message}</p>}
              </div>
              <div>
                <Label htmlFor="zip">Zip code</Label>
                <Input id="zip" {...register("zip")} placeholder="48083" maxLength={5} />
                {errors.zip && <p className="text-xs text-danger mt-1">{errors.zip.message}</p>}
              </div>
            </div>

            {isMinor && (
              <div className="rounded-md border border-warning/40 bg-warning-soft p-3 flex flex-col gap-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-warning">
                  <AlertTriangle className="h-3.5 w-3.5" /> Client is a minor — guardian contact required
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="guardianName">Guardian name</Label>
                    <Input id="guardianName" {...register("guardianName")} />
                    {errors.guardianName && (
                      <p className="text-xs text-danger mt-1">{errors.guardianName.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="guardianPhone">Guardian phone</Label>
                    <Input id="guardianPhone" {...register("guardianPhone")} />
                    {errors.guardianPhone && (
                      <p className="text-xs text-danger mt-1">{errors.guardianPhone.message}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Location</Label>
                <Controller
                  control={control}
                  name="location"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Troy">Troy</SelectItem>
                        <SelectItem value="Clinton Township">Clinton Township</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              <div>
                <Label>Service requested</Label>
                <Controller
                  control={control}
                  name="service"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Psychotherapy">Psychotherapy</SelectItem>
                        <SelectItem value="Medication Management">Medication Management</SelectItem>
                        <SelectItem value="ADHD Testing">ADHD Testing</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Appointment type</Label>
                <Controller
                  control={control}
                  name="appointmentType"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Virtual">Virtual</SelectItem>
                        <SelectItem value="In-Person">In-Person</SelectItem>
                        <SelectItem value="Either">Either</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              <div>
                <Label>Referral source</Label>
                <Controller
                  control={control}
                  name="referralChannel"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Google Ads">Google Ads</SelectItem>
                        <SelectItem value="Internal">Internal / Returning patient</SelectItem>
                        <SelectItem value="Referral">Referral (named)</SelectItem>
                        <SelectItem value="Psychology Today">Psychology Today</SelectItem>
                        <SelectItem value="Organic Search">Organic Search</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
            </div>

            {referralChannel === "Referral" && (
              <div>
                <Label htmlFor="referrerName">Referrer name</Label>
                <Input id="referrerName" {...register("referrerName")} placeholder="e.g. Dr. Alvarez, or a patient's name" />
                {errors.referrerName && (
                  <p className="text-xs text-danger mt-1">{errors.referrerName.message}</p>
                )}
              </div>
            )}

            <div>
              <Label>Insurance carrier</Label>
              <Controller
                control={control}
                name="carrier"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select carrier" />
                    </SelectTrigger>
                    <SelectContent>
                      {ALL_CARRIERS.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.carrier && <p className="text-xs text-danger mt-1">{errors.carrier.message}</p>}
              {isDeclinedCarrier && (
                <p className="flex items-center gap-1.5 text-xs text-danger mt-1.5 font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5" /> {carrier} is not accepted — lead will need a
                  self-pay conversation before scheduling.
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="reason">Reason seeking treatment</Label>
              <Input id="reason" {...register("reason")} placeholder="e.g. Anxiety, work stress" />
            </div>

            <div className="flex gap-2 mt-1">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Creating…" : "Create Lead"}
              </Button>
              <Button type="button" variant="secondary" onClick={() => router.push("/leads")}>
                Cancel
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
