"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CheckCircle2, Loader2, Disc3 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useRegister from "@/hooks/useRegister";
import emailSendingHandler from "@/services/emailHandler";
import { workshopType } from "@/types/workshop";
import { useWorkshopState } from "@/store/workshopStore";

const experienceOptions = ["Beginner", "Intermediate", "Advanced"] as const;
const roleOptions = ["Student", "Engineer", "Founder", "Designer", "Researcher"] as const;

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter your full name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  city: z.string().min(2, { message: "Tell us where you are joining from." }),
  role: z.enum(roleOptions),
  experienceLevel: z.enum(experienceOptions),
  workshopId: z.string().min(1),
  workshopTitle: z.string().min(2),
  discordInvite: z.string().url(),
});

export type FormValues = z.infer<typeof formSchema>;

function ToggleGroupField<T extends readonly string[]>({
  options,
  value,
  onChange,
}: {
  options: T;
  value: string;
  onChange: (next: T[number]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = value === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={`press-flat rounded-[8px] border px-3 py-1.5 text-xs font-semibold transition-all ${
              active
                ? "border-[#111111] bg-[linear-gradient(135deg,#34A853,#4285F4)] text-white"
                : "border-[#111111] bg-white text-[#2f2f2f]"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function RegistrationForm({ workshop }: { workshop: workshopType }) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [discordOpened, setDiscordOpened] = useState(false);
  const { joinWorkshop } = useWorkshopState();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      city: "",
      role: "Student",
      experienceLevel: "Beginner",
      workshopId: workshop.id,
      workshopTitle: workshop.title,
      discordInvite: workshop.discordInvite,
    },
  });

  const { mutate: register, isPending, error } = useRegister();

  useEffect(() => {
    if (!isRegistered || discordOpened) {
      return;
    }

    const timeout = setTimeout(() => {
      window.open(workshop.discordInvite, "_blank", "noopener,noreferrer");
      setDiscordOpened(true);
    }, 1200);

    return () => clearTimeout(timeout);
  }, [discordOpened, isRegistered, workshop.discordInvite]);

  const mutationErrorMessage = useMemo(() => {
    if (!error || !(error instanceof Error)) {
      return "";
    }

    return error.message;
  }, [error]);

  function onSubmit(values: FormValues) {
    register(values, {
      onSuccess: async () => {
        await emailSendingHandler({
          email: values.email,
          fullName: values.fullName,
          workshopTitle: workshop.title,
          workshopDate: workshop.startAt,
          workshopLocation: workshop.location,
          discordInvite: workshop.discordInvite,
        });

        joinWorkshop(values.workshopId);
        setIsRegistered(true);
        form.reset();
      },
    });
  }

  if (isRegistered) {
    return (
      <div className="surface-soft mt-2 border-[#b8e7c6] bg-[#edf8f0] p-5 text-center">
        <CheckCircle2 className="mx-auto size-14 text-[#34A853]" />
        <h3 className="mt-3 font-title text-2xl text-[#151515]">Registration confirmed</h3>
        <p className="mt-2 text-sm text-[#35503d]">
          Your seat is booked. Join the Discord community to get updates and reminders.
        </p>

        <a
          href={workshop.discordInvite}
          target="_blank"
          rel="noopener noreferrer"
          className="action-primary mt-4 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold"
        >
          <Disc3 className="size-4" />
          Join Discord Community
        </a>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-2 space-y-4">
        <p className="text-sm leading-relaxed text-[#4b4b4b]">
          Fill in your details once. After confirmation, you will be redirected to the Discord community for updates.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#1f1f1f]">Full Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Your full name"
                    className="h-11 rounded-[8px] border-[#111111] bg-white text-[#151515] placeholder:text-[#878787] focus-visible:border-[#111111] focus-visible:ring-[#4285F4]/20"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#1f1f1f]">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="name@email.com"
                    className="h-11 rounded-[8px] border-[#111111] bg-white text-[#151515] placeholder:text-[#878787] focus-visible:border-[#111111] focus-visible:ring-[#4285F4]/20"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#1f1f1f]">City</FormLabel>
              <FormControl>
                <Input
                  placeholder="Constantine"
                  className="h-11 rounded-[8px] border-[#111111] bg-white text-[#151515] placeholder:text-[#878787] focus-visible:border-[#111111] focus-visible:ring-[#4285F4]/20"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem className="surface-soft border-[#111111] p-3">
              <FormLabel className="text-[#1f1f1f]">Role</FormLabel>
              <FormControl>
                <ToggleGroupField
                  options={roleOptions}
                  value={field.value}
                  onChange={(value) => field.onChange(value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="experienceLevel"
          render={({ field }) => (
            <FormItem className="surface-soft border-[#111111] p-3">
              <FormLabel className="text-[#1f1f1f]">Experience</FormLabel>
              <FormControl>
                <ToggleGroupField
                  options={experienceOptions}
                  value={field.value}
                  onChange={(value) => field.onChange(value)}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {mutationErrorMessage ? (
          <p className="rounded-[10px] border border-[#f2c7c0] bg-[#fff0ec] px-3 py-2 text-xs font-semibold text-[#8e3428]">
            {mutationErrorMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          className="action-primary h-11 w-full text-sm font-semibold"
          disabled={isPending}
        >
          {isPending ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Reserving your seat...
            </span>
          ) : (
            "Reserve Seat"
          )}
        </Button>
      </form>
    </Form>
  );
}

export default RegistrationForm;
