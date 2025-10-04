import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json()); // 👈 parse JSON body

const userProfileSchema = z.object({
  name: z.string().min(1, { message: "Name cannot be empty" }),
  email: z.string().email({ message: "Invalid email format" }),
  age: z.number().min(18, { message: "You must be at least 18 years old" }).optional(),
}).passthrough(); // allow extra fields like password

type UserProfile = z.infer<typeof userProfileSchema>;

app.put("/user", (req, res) => {
  const result = userProfileSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(411).json(result.error.format());
  }

  const updateBody: UserProfile = result.data;
  console.log(updateBody); // typed object with name, email, age

  res.json({ message: "User updated" });
});

app.listen(3000, () => console.log("Server running on port 3000"));
