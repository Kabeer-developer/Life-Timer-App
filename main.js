let input = document.getElementById("input");
let output = document.getElementById("result");
let add = document.getElementById("submit");

add.onclick = () => {
    const dob = new Date(input.value);
    if (!input.value) {
        output.textContent = "Please select a date first!";
        return;
    }

    const now = new Date();

   
    let years = now.getFullYear() - dob.getFullYear();


    let months = now.getMonth() - dob.getMonth();

   
    let days = now.getDate() - dob.getDate();

    
    if (months < 0 || (months === 0 && days < 0)) {
        years--;
        months += 12;
    }

    if (days < 0) {
     
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }


    const diffMs = now - dob;

    const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
    const seconds = Math.floor((diffMs / 1000) % 60);

    output.textContent =
        `You have lived ${years} years, ${months} months, ${days} days, ` +
        `${hours} hours, ${minutes} minutes, ${seconds} seconds`;
};
