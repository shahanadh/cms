function login(){
    username=document.getElementById("email").Value;
    pasword=document.getElementById("pasword").Value;
    if(email ==="student" && pasword ==="student123"){
        document.writeln("login successfully");
    }
    else{
            document.writeln("invalid details");
        }
}
const doctors = [
    { name: "Dr. Smith", dept: "Cardiology", exp: "10 Years", status: "Available" },
    { name: "Dr. Adams", dept: "Pediatrics", exp: "5 Years", status: "Available" },
    { name: "Dr. Baker", dept: "Neurology", exp: "8 Years", status: "On Leave" },
    { name: "Dr. Clark", dept: "Cardiology", exp: "12 Years", status: "Available" }
];
 
    
function Doctors() {
    const query = document.getElementById("searchInput").value.toLowerCase();
    const dept = document.getElementById("deptFilter").value;
    
    const filtered = doctors.filter(doc => {
        const matchesName = doc.name.toLowerCase().includes(query);
        const matchesDept = (dept === "All" || doc.dept === dept);
        return matchesName && matchesDept;
    });
    displayDoctors(filtered);
}