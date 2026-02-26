"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Input from "../ui/input";
import Button from "../ui/button";

export default function SignupForm() {
  const router = useRouter();
  const [nameField, setNameField] = useState("");
  const [emailField, setEmailField] = useState("");
  const [passwordField, setPasswordField] = useState("");

  function handleEnterButton() {
    router.replace("/home");
  }

  return (
    <>
      <Input
        placeholder="Enter your name"
        value={nameField}
        onChange={(t) => setNameField(t)}
      />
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
      <Button onClick={handleEnterButton} label="Create Account" size="lg" />
    </>
  );
}
