const { z } = require("zod");

module.exports.reviewSchema = z.object({
    review: z.object({
        user: z
            .string()
            .min(2, "Name must be at least 2 characters")
            .max(30, "Name too long"),

        rating: z.coerce.number()
            .min(1, "Minimum rating is 1")
            .max(5, "Maximum rating is 5"),

        comment: z
            .string()
            .min(5, "Comment must be at least 5 characters")
            .max(300, "Comment too long")
    })
});