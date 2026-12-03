import { z } from "zod";

export const USERNAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const RESERVED_USERNAMES = new Set([
  "admin",
  "api",
  "app",
  "auth",
  "cv",
  "dashboard",
  "help",
  "login",
  "me",
  "profile",
  "r",
  "register",
  "settings",
  "support",
  "u",
  "www",
]);

export const profileLinkSchema = z.object({
  label: z.string().trim().max(80),
  url: z.string().trim().url().max(500),
});

export const profileExperienceInputSchema = z.object({
  id: z.string().uuid().optional(),
  company: z.string().trim().max(200),
  title: z.string().trim().max(200),
  location: z.string().trim().max(200),
  startDate: z.string().trim().max(40),
  endDate: z.string().trim().max(40),
  description: z.string().trim().max(4000),
});

export const profileEducationInputSchema = z.object({
  id: z.string().uuid().optional(),
  school: z.string().trim().max(200),
  degree: z.string().trim().max(200),
  location: z.string().trim().max(200),
  startDate: z.string().trim().max(40),
  endDate: z.string().trim().max(40),
  description: z.string().trim().max(4000),
});

export const usernameSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3)
  .max(30)
  .regex(USERNAME_PATTERN, "Invalid username")
  .refine((value) => !RESERVED_USERNAMES.has(value), {
    message: "Username is reserved",
  });

export const upsertPublicProfileSchema = z
  .object({
    username: usernameSchema,
    displayName: z.string().trim().max(120),
    headline: z.string().trim().max(200),
    bio: z.string().trim().max(2000),
    avatarUrl: z
      .union([z.string().trim().url().max(500), z.null()])
      .optional(),
    links: z.array(profileLinkSchema).max(8),
    skills: z.array(z.string().trim().min(1).max(60)).max(40),
    featuredCvId: z.string().uuid().nullable(),
    isPublished: z.boolean(),
    experience: z.array(profileExperienceInputSchema).max(40),
    education: z.array(profileEducationInputSchema).max(20),
  })
  .superRefine((value, ctx) => {
    if (value.isPublished && !value.username) {
      ctx.addIssue({
        code: "custom",
        message: "Username is required to publish",
        path: ["username"],
      });
    }
    if (value.isPublished && !value.displayName.trim()) {
      ctx.addIssue({
        code: "custom",
        message: "Display name is required to publish",
        path: ["displayName"],
      });
    }
  });

export type UpsertPublicProfileInput = z.infer<typeof upsertPublicProfileSchema>;
export type ProfileExperienceInput = z.infer<typeof profileExperienceInputSchema>;
export type ProfileEducationInput = z.infer<typeof profileEducationInputSchema>;
