"use client";

import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/site-config";
import {
  contactFormSchema,
  OTHER_SERVICE_VALUE,
  type ContactFormValues,
} from "@/lib/validations/contact";

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      phone: "",
      service: "",
      otherServiceDetail: "",
      pickupLocation: "",
      destination: "",
      cargoDescription: "",
      estimatedWeight: "",
      preferredDate: "",
      additionalRequirements: "",
      website: "",
    },
  });

  const selectedService = useWatch({ control, name: "service" });

  async function onSubmit(values: ContactFormValues) {
    setSubmitState("submitting");
    try {
      const { otherServiceDetail, ...rest } = values;
      const payload = {
        ...rest,
        service:
          values.service === OTHER_SERVICE_VALUE
            ? `Other: ${otherServiceDetail}`
            : values.service,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      reset();
    } catch {
      setSubmitState("error");
    }
  }

  if (submitState === "success") {
    return (
      <p role="status" className="rounded-md border bg-muted/30 p-4 text-sm">
        Thanks &mdash; your request has been sent. We&apos;ll get back to you
        shortly.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field: hidden from real users, bots tend to fill every input. */}
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input
          id="website"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="text-sm text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="company">Company</Label>
          <Input id="company" {...register("company")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="text-sm text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            type="tel"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="text-sm text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="service">Service Required *</Label>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="service"
                  className="h-11! w-full text-base md:text-sm"
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.slug} value={service.title}>
                      {service.title}
                    </SelectItem>
                  ))}
                  <SelectItem value={OTHER_SERVICE_VALUE}>
                    Other / not listed
                  </SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.service && (
            <p id="service-error" role="alert" className="text-sm text-destructive">
              {errors.service.message}
            </p>
          )}
          {selectedService === OTHER_SERVICE_VALUE && (
            <div className="space-y-1.5 pt-1.5">
              <Label htmlFor="otherServiceDetail">
                Tell us what you need *
              </Label>
              <Input
                id="otherServiceDetail"
                placeholder="e.g. temperature-controlled transport"
                aria-invalid={!!errors.otherServiceDetail}
                aria-describedby={
                  errors.otherServiceDetail ? "otherServiceDetail-error" : undefined
                }
                {...register("otherServiceDetail")}
              />
              {errors.otherServiceDetail && (
                <p
                  id="otherServiceDetail-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {errors.otherServiceDetail.message}
                </p>
              )}
            </div>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="estimatedWeight">Estimated Cargo Weight</Label>
          <Input id="estimatedWeight" placeholder="e.g. 2 tonnes" {...register("estimatedWeight")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pickupLocation">Pickup Location *</Label>
          <Input
            id="pickupLocation"
            aria-invalid={!!errors.pickupLocation}
            aria-describedby={errors.pickupLocation ? "pickupLocation-error" : undefined}
            {...register("pickupLocation")}
          />
          {errors.pickupLocation && (
            <p id="pickupLocation-error" role="alert" className="text-sm text-destructive">
              {errors.pickupLocation.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="destination">Delivery Destination *</Label>
          <Input
            id="destination"
            aria-invalid={!!errors.destination}
            aria-describedby={errors.destination ? "destination-error" : undefined}
            {...register("destination")}
          />
          {errors.destination && (
            <p id="destination-error" role="alert" className="text-sm text-destructive">
              {errors.destination.message}
            </p>
          )}
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="preferredDate">Preferred Shipment Date</Label>
          <Input id="preferredDate" type="date" {...register("preferredDate")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cargoDescription">Cargo Description *</Label>
        <Textarea
          id="cargoDescription"
          rows={3}
          placeholder="What are you shipping?"
          aria-invalid={!!errors.cargoDescription}
          aria-describedby={errors.cargoDescription ? "cargoDescription-error" : undefined}
          {...register("cargoDescription")}
        />
        {errors.cargoDescription && (
          <p id="cargoDescription-error" role="alert" className="text-sm text-destructive">
            {errors.cargoDescription.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="additionalRequirements">Additional Requirements</Label>
        <Textarea id="additionalRequirements" rows={3} {...register("additionalRequirements")} />
      </div>

      {submitState === "error" && (
        <p role="alert" className="text-sm text-destructive">
          Something went wrong sending your request. Please try again or
          reach us directly.
        </p>
      )}

      <Button type="submit" className="h-12 w-full text-base" disabled={submitState === "submitting"}>
        {submitState === "submitting" ? "Sending..." : "Request a Quote"}
      </Button>
    </form>
  );
}
