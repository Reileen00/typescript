import { z } from "zod";
import express from "express";
const app = express();
const userProfileSchema = z.object({
    name: z.string(),
    age: z.number().min(0).max(120),
    email: z.string().email(),
    password: z.string().min(8),
    confirmPassword: z.string().min(8),
});
app.put("/user", (req, res) => {
    const result = userProfileSchema.safeParse(req.body);
    if (result.success) {
        res.sendStatus(200);
    }
    else {
        res.sendStatus(400);
    }
});
app.listen(3000);
//# sourceMappingURL=main.js.map