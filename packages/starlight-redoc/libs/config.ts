import { z } from "zod";

const RedocParameterSchema = z.string().min(1).max(100, {
	message: "Redoc parameter must be between 1 and 100 characters",
});

export const StarlightRedocConfigSchema = z.object({
	redocParameter: RedocParameterSchema,
});

export type StarlightRedocUserConfig = z.infer<
	typeof StarlightRedocConfigSchema
>;
export type StarlightRedocConfig = z.infer<
	typeof StarlightRedocConfigSchema
>;
