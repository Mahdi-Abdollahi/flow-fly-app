import z from "zod";

export const ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
export const ID_LENGTH = 21;

export const IdSchema = z
  .string()
  .regex(new RegExp(`^[0-9a-zA-Z]{${ID_LENGTH}}$`), {
    message: `Id must be ${ID_LENGTH} characters long`,
  })
  .transform((val) => val.toLowerCase());

export type Id = z.infer<typeof IdSchema>;

export const BaseModelSchema = z.object({
  id: IdSchema,
  created: z.string(),
  updated: z.string(),
});

export type BaseModel = z.infer<typeof BaseModelSchema>;

export const isNil = (value: unknown): value is null | undefined =>
  value === null || value === undefined;

export const Nullable = <T extends z.ZodTypeAny>(schema: T) => schema.nullish();

export const PaginatedResult = <T extends z.ZodTypeAny>(T: T) =>
  z.object({
    data: z.array(T),
    totalItems: z.number(),
  });

export const EXACT_VERSION_PATTERN = new RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+$");
export const VERSION_PATTERN = new RegExp("^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$");

export const ExactVersionTypeSchema = z
  .string()
  .regex(new RegExp(EXACT_VERSION_PATTERN.source));
export const VersionTypeSchema = z
  .string()
  .regex(new RegExp(VERSION_PATTERN.source));

export type Cursor = string | null;

export type SeekPage<T> = {
  next: Cursor;
  previous: Cursor;
  data: T[];
};

export const SeekPage = <T extends z.ZodTypeAny>(schema: T) =>
  z.object({
    data: z.array(schema),
    next: Nullable(z.string().describe("Cursor to the next page")),
    previous: Nullable(z.string().describe("Cursor to the previous page")),
  });
