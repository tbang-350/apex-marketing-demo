'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subject: z.string().min(3, "Subject must be at least 3 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type State = {
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
  } | null;
  message?: string | null;
  success: boolean;
};

export async function submitContactForm(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Error: Please check the form fields.',
      success: false,
    };
  }

  // Simulate sending an email and saving to a database
  try {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('New contact form submission:', validatedFields.data);

    return {
      errors: null,
      message: "Thank you for your message! We'll get back to you soon.",
      success: true,
    };
  } catch (error) {
    return {
      errors: null,
      message: 'An unexpected error occurred. Please try again later.',
      success: false,
    };
  }
}