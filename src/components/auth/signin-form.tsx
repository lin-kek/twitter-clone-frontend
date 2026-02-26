"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Input from "../ui/input";
import Button from "../ui/button";

export default function SigninForm() {
  const router = useRouter();
  const [emailField, setEmailField] = useState("");
  const [passwordField, setPasswordField] = useState("");

  function handleEnterButton() {
    router.replace("/home");
  }

  return (
    <>
      <Input
        placeholder="Enter your email"
        value={emailField}
        onChange={(t) => setEmailField(t)}
      />
      <Input
        placeholder="Enter your password"
        value={passwordField}
        onChange={(t) => setPasswordField(t)}
        password
      />
      <Button onClick={handleEnterButton} label="Enter" size="lg" />
    </>
  );
}
