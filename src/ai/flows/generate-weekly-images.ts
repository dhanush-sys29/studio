'use server';

/**
 * @fileOverview Generates a batch of portfolio-appropriate images each week using GenAI.
 *
 * - generateWeeklyImages - A function that handles the image generation process.
 * - GenerateWeeklyImagesInput - The input type for the generateWeeklyImages function.
 * - GenerateWeeklyImagesOutput - The return type for the generateWeeklyImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWeeklyImagesInputSchema = z.object({
  count: z.number().describe('The number of images to generate.'),
  prompt: z.string().describe('The prompt to use for image generation.'),
});
export type GenerateWeeklyImagesInput = z.infer<typeof GenerateWeeklyImagesInputSchema>;

const GenerateWeeklyImagesOutputSchema = z.object({
  imageUrls: z.array(z.string()).describe('The URLs of the generated images.'),
});
export type GenerateWeeklyImagesOutput = z.infer<typeof GenerateWeeklyImagesOutputSchema>;

export async function generateWeeklyImages(input: GenerateWeeklyImagesInput): Promise<GenerateWeeklyImagesOutput> {
  return generateWeeklyImagesFlow(input);
}

const generateWeeklyImagesPrompt = ai.definePrompt({
  name: 'generateWeeklyImagesPrompt',
  input: {schema: GenerateWeeklyImagesInputSchema},
  output: {schema: GenerateWeeklyImagesOutputSchema},
  prompt: `You are a creative AI that generates images for a portfolio.

  Generate a list of image URLs based on the following prompt: {{{prompt}}}.
  The number of images to generate is: {{{count}}}.
  Return the images as a JSON array of URLs.
  Make sure that these images are high quality and suitable for a professional portfolio.
  Ensure that the images are relevant to the prompt and are visually appealing.
  Each image should be unique and contribute to showcasing the skills and experiences of the portfolio owner.
  The portfolio owner is Chalamalla Dhanush Reddy, a B.Tech student at Sri Indu Institute Of Engineering and Technology. His portfolio should highlight his technical skills, certifications, and experiences.
  `,
});

const generateWeeklyImagesFlow = ai.defineFlow(
  {
    name: 'generateWeeklyImagesFlow',
    inputSchema: GenerateWeeklyImagesInputSchema,
    outputSchema: GenerateWeeklyImagesOutputSchema,
  },
  async input => {
    const imageUrls: string[] = [];
    for (let i = 0; i < input.count; i++) {
      const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: input.prompt,
      });
      if (media) {
        imageUrls.push(media.url);
      }
    }
    return {imageUrls};
  }
);
