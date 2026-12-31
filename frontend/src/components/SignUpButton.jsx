
import { Link } from "react-router-dom";

const  SignUpButton = ({size =  "md" , style = "forHead", color = "forHead"}) =>
    {
      
  
         const sizes ={
          sm: "px-4 py-2 text-sm",
          md: "px-10 py-2.5 text-base",
          lg: "px-12 py-2.5 text-lg",
        };
        const styles ={
          forHead: "bg-[#2B1B12] text-white rounded-lg hover:bg-[#452e20]",
          forForm: "bg-[#2B1B12] text-white rounded-lg hover:bg-[#452e20]",
          forResidence: "bg-[#2B1B12] text-white rounded-lg hover:bg-[#452e20]",
        };
        const colors ={
          forHead: "text-white",
          forForm: "text-white",
          forResidence: "text-white",
        };
    
    
      return (
        <>
     
       <Link to="/signup" className={`${sizes[size]} ${styles[style]} ${colors[color]} font-semibold transition`}>
        Sign Up
      </Link>
       
         </>
      )
      
         }
    
   
  

export default SignUpButton;