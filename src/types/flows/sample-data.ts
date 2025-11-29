import z from "zod";

export const SampleDataSettingsObjectSchema = z.object({
  sampleDataFileId: z.optional(z.string()),
  currentSelectedData: z.optional(z.any()),
  customizedInputs: z.optional(z.record(z.string(), z.any())),
  lastTestDate: z.optional(z.string()),
});

export type SampleDataSettings = z.infer<typeof SampleDataSettingsObjectSchema>;

export const DEFAULT_SAMPLE_DATA_SETTINGS: SampleDataSettings = {
  currentSelectedData: undefined,
  customizedInputs: undefined,
  lastTestDate: undefined,
};
