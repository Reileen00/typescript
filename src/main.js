"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var zod_1 = require("zod");
var express_1 = require("express");
var app = (0, express_1.default)();
var userProfileSchema = zod_1.z.object({
    name: zod_1.z.string(),
    age: zod_1.z.number().min(0).max(120),
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
    confirmPassword: zod_1.z.string().min(8),
});
app.put("/user", function (req, res) {
    var result = userProfileSchema.safeParse(req.body);
    if (result.success) {
        res.sendStatus(200);
    }
    else {
        res.sendStatus(400);
    }
});
app.listen(3000);
