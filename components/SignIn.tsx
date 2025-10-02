import React from "react";
import { Button } from "./ui/button";
import { SignInButton } from "@clerk/nextjs";
const SignIn=() =>{
  return (
<SignInButton mode="modal">
     <button className="text-sm font-semibold hover:text-darkColor  text-lightColor hover:cursor-pointer hoverEffect">Sign In</button>


</SignInButton>
  );
};
export default SignIn;