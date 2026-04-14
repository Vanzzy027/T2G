import { is } from "zod/locales";
import { z } from "zod/v4";

export const CreateSchema = z.object({
    restaurant_id: z.number().optional(),
    name: z.string()
        .min(3, "Name must be at least 3 characters")
        .max(20, "Name cannot exceed 20 characters")
        .trim(),
    description: z.string()
        .min(2, "Description must be at least 2 characters")
        .max(100, "Description cannot exceed 100 characters")
        .trim(),
    address: z.string()
        .min(5, "Address must be at least 5 characters")
        .max(50, "Address cannot exceed 50 characters"),
    city: z.string()
        .min(2, "City must be at least 2 characters")
        .max(30, "City cannot exceed 30 characters")
        .trim(),
        phone_number: z.string()
            .min(10, "Phone number must be at least 10 characters")
            .max(15, "Phone number cannot exceed 15 characters")
            .trim(),
    email: z.email("Please enter a valid email address")
        .toLowerCase()
        .trim(),
    opening_time: z.string()
        .min(5, "Opening time must be at least 5 characters")
        .max(5, "Opening time must be exactly 5 characters")
        .regex(/^(0[0-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, "Opening time must be in the format 'HH:MM AM/PM'")
        .trim(),
    closing_time: z.string()
        .min(5, "Closing time must be at least 5 characters")
        .max(5, "Closing time must be exactly 5 characters")
        .regex(/^(0[0-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, "Closing time must be in the format 'HH:MM AM/PM'")
        .trim(),
    cuisine_type: z.string()
        .min(3, "Cuisine type must be at least 3 characters")
        .max(30, "Cuisine type cannot exceed 30 characters")
        .trim(),

});


// Login schema
export const updateRestaurantSchema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters")
        .max(20, "Name cannot exceed 20 characters")
        .trim(),
    description: z.string()
        .min(2, "Description must be at least 2 characters")
        .max(100, "Description cannot exceed 100 characters")
        .trim(),
    address: z.string()
        .min(5, "Address must be at least 5 characters")
        .max(50, "Address cannot exceed 50 characters"),
    city: z.string()
        .min(2, "City must be at least 2 characters")
        .max(30, "City cannot exceed 30 characters")
        .trim(),
        phone_number: z.string()
            .min(10, "Phone number must be at least 10 characters")
            .max(15, "Phone number cannot exceed 15 characters")
            .trim(),
    email: z.email("Please enter a valid email address")
        .toLowerCase()
        .trim(),
    opening_time: z.string()
        .min(5, "Opening time must be at least 5 characters")
        .max(5, "Opening time must be exactly 5 characters")
        .regex(/^(0[0-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, "Opening time must be in the format 'HH:MM AM/PM'")
        .trim(),
    closing_time: z.string()
        .min(5, "Closing time must be at least 5 characters")
        .max(5, "Closing time must be exactly 5 characters")
        .regex(/^(0[0-9]|1[0-2]):[0-5][0-9] (AM|PM)$/, "Closing time must be in the format 'HH:MM AM/PM'")
        .trim(),
    cuisine_type: z.string()
        .min(3, "Cuisine type must be at least 3 characters")
        .max(30, "Cuisine type cannot exceed 30 characters")
        .trim(),
        is_active: z.boolean().optional(),
});