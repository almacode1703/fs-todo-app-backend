import {z} from "zod";

export const studentSchema = z.object({
  courseName: z.string(),
  name: z.string(),
  age: z.number(),
  isEnrolled: z.boolean(),
  enrollmentDate: z.coerce.date().optional().nullable(),
});

export type StudentInput = z.infer<typeof studentSchema>;