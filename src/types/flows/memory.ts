import z from "zod";
import { BaseModelSchema } from "../common";

export enum memoryType {
  LIST = "list",
  OBJECT = "object",
  STRING = "string",
}

export const MemorySchema = z.object({
  ...BaseModelSchema.shape,
  name: z.string(),
  flowRunId: z.string(),
  type: z.enum(memoryType),
  shared: z.boolean(),
  data: z.union([z.record(z.string(), z.any()), z.array(z.any()), z.string()]),
});

export type Memory = z.infer<typeof MemorySchema>;
