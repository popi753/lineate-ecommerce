import Joi from "joi";

export const registerValidation = Joi.object({
    username: Joi.string().min(3).max(20).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(20).required(),
    password_confirmation: Joi.string().min(8).max(20).required(),
});

export const loginValidation = Joi.object({
    email: Joi.string().min(3).max(20).required(),
    password: Joi.string().min(8).max(20).required(),
});
