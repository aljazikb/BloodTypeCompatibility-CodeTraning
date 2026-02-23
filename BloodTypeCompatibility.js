** start of script.js **

    function canDonate(donor, recipient) {

        if(donor.endsWith("+") && recipient.endsWith("+")) {

            if(donor==recipient || donor.charAt(0)=="O"|| recipient.includes("AB")) return(true);

            else  return(false)    ;
        }

        else if(donor.endsWith("-") && recipient.endsWith("-") || recipient.endsWith("+")) {

            if(donor==recipient || donor.charAt(0)=="O" || recipient.includes("AB")) return(true);

            else  return(false);

        
        }else{
            
            return(false);
        }

       

    }

** end of script.js **

