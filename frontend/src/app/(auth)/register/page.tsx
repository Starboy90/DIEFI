"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { registerSchema, type RegisterInput } from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";
export default function RegisterPage() {
  const router = useRouter(); const [showPassword, setShowPassword] = useState(false); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });
  const submit = handleSubmit(async values => { setLoading(true); setError(""); try { await authService.register(values); router.replace("/dashboard"); } catch (e) { setError(e instanceof Error ? e.message : "Unable to create your account."); } finally { setLoading(false); } });
  return <AuthFrame mode="register"><div className="form-eyebrow">START YOUR JOURNEY</div><h2>Create your DIEFI account.</h2><p className="auth-subtitle">One account. A more personal way to build healthy habits.</p><form className="auth-form" onSubmit={submit} noValidate>
    <label className="input-label">Full name<div className="input-wrap"><FiUser/><input placeholder="Your name" autoComplete="name" {...register("name")}/></div>{errors.name&&<small className="field-error">{errors.name.message}</small>}</label>
    <label className="input-label">Email address<div className="input-wrap"><FiMail/><input type="email" placeholder="you@example.com" autoComplete="email" {...register("email")}/></div>{errors.email&&<small className="field-error">{errors.email.message}</small>}</label>
    <label className="input-label">Password<div className="input-wrap"><FiLock/><input type={showPassword?"text":"password"} placeholder="At least 10 characters" autoComplete="new-password" {...register("password")}/><button type="button" className="input-action" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>{errors.password&&<small className="field-error">{errors.password.message}</small>}</label>
    <label className="input-label">Confirm password<div className="input-wrap"><FiLock/><input type="password" placeholder="Enter password again" autoComplete="new-password" {...register("confirmPassword")}/></div>{errors.confirmPassword&&<small className="field-error">{errors.confirmPassword.message}</small>}</label>
    {error&&<div className="form-alert">{error}</div>}<button className="auth-submit" disabled={loading}>{loading?"Creating account…":"Create account"}<FiArrowRight/></button>
  </form><div className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></div><div className="auth-demo-note">Password rule: 10+ characters with uppercase, lowercase and a number.</div></AuthFrame>;
}
