import Image from "next/image";
 import { SignedOut,SignUpButton } from "@clerk/nextjs";

import {Button} from "@/components/ui/button";

export default function Home() {
  return( 
  <div>
    <h1>Home page</h1>
    <SignedOut>
       <SignUpButton> sign up</SignUpButton>

    </SignedOut>

   
    
       
    </div>
      
);
  
}
