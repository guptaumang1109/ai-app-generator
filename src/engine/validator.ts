import { z } from 'zod';

export const ComponentSchema: z.ZodType<any> = z.lazy(() =>
  z.object({
    id: z.string().default(() => Math.random().toString(36).substring(7)),
    type: z.string().default('UnknownComponent'),
    label: z.string().optional(),
    props: z.record(z.string(), z.any()).optional().default({}),
    children: z.array(ComponentSchema).optional().default([]),
  })
);

export const AppSchema = z.object({
  appName: z.string().default('Generated AI App'),
  layout: z.enum(['grid', 'flex', 'stack']).default('stack'),
  components: z.array(ComponentSchema).default([]),
});

export function validateConfig(rawJson: any) {
  return AppSchema.parse(rawJson);
}