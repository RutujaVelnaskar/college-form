function validForm(){
    let full_name=document.getElementById("fullname").value;
   

    let pattern=/^[A-Za-z]+(\s[A-Za-z]+)*$/;
    if (!full_name.match(pattern)){
    return false;

    }

    let mobile_no=document.getElementById("mobileno").value;
    let no_pattern=/^[7-9][0-9]{9}$/;
    if(!mobile_no.match(no_pattern)){
        alert("Start to Number 7,8,9");
        return false;
    }

    let email_id=document.getElementById("email").value;
    let email_pattern=/^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/i;
    if(!email_id.match(email_pattern)){
        alert("give the corrected sequence email");
        return false;
    }
    
    let selectedDate = document.getElementById('select_date').value;
    let today = new Date().toISOString().split('T')[0]; 
    if (selectedDate < today) {
    alert("Please select today or a future date");
    return false;
}

    alert("Form Submit Successfully");
    return true;

}