"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { AuthFrame } from "@/components/auth/AuthFrame";
import { loginSchema, type LoginInput } from "@/schemas/auth.schema";
import { authService } from "@/services/auth.service";
export default function LoginPage() {
  const router = useRouter(); const [showPassword, setShowPassword] = useState(false); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });
  const submit = handleSubmit(async values => { setLoading(true); setError(""); try { await authService.login(values); router.replace("/dashboard"); } catch (e) { setError(e instanceof Error ? e.message : "Unable to sign in. Try again."); } finally { setLoading(false); } });
  return <AuthFrame mode="login"><div className="form-eyebrow">WELCOME BACK</div><h2>Sign in to your space.</h2><p className="auth-subtitle">Pick up where you left off. Your goals are waiting.</p><form className="auth-form" onSubmit={submit} noValidate>
    <label className="input-label">Email address<div className="input-wrap"><FiMail/><input type="email" placeholder="you@example.com" autoComplete="email" {...register("email")}/></div>{errors.email&&<small className="field-error">{errors.email.message}</small>}</label>
    <label className="input-label">Password<div className="input-wrap"><FiLock/><input type={showPassword?"text":"password"} placeholder="Enter your password" autoComplete="current-password" {...register("password")}/><button type="button" className="input-action" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword?<FiEyeOff/>:<FiEye/>}</button></div>{errors.password&&<small className="field-error">{errors.password.message}</small>}</label>
    {error&&<div className="form-alert">{error}</div>}<button className="auth-submit" disabled={loading}>{loading?"Signing in…":"Sign in"}<FiArrowRight/></button>
  </form><div className="auth-switch">New to DIEFI? <Link href="/register">Create an account</Link></div><div className="auth-demo-note">Demo mode is enabled by default. Switch it off in <code>frontend/.env.local</code> to use the live API.</div></AuthFrame>;
}
