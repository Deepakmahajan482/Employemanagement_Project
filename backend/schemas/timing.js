import { z } from "zod";

export const timing = z.object({
  signin: z.string().regex(
    /^([01]\d|2[0-3]):([0-5]\d)$/,
    "Time must be in HH:MM format"
  )
});


export const signoutTiming=z.object({
  signout:z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/,"time must be in the format of HH:MM")
})