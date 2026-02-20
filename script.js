const jobs = [
{title:"Frontend Developer", company:"TechSoft", location:"Hyderabad", type:"Full-time", salary:800000},
{title:"Backend Developer", company:"CloudCorp", location:"Bangalore", type:"Full-time", salary:900000},
{title:"UI/UX Designer", company:"DesignPro", location:"Remote", type:"Remote", salary:600000},
{title:"Java Developer", company:"CodeWorks", location:"Pune", type:"Full-time", salary:750000},
{title:"Data Analyst", company:"DataHub", location:"Chennai", type:"Part-time", salary:500000},
{title:"Full Stack Developer", company:"InnovateX", location:"Hyderabad", type:"Full-time", salary:950000},
{title:"React Developer", company:"Webify", location:"Remote", type:"Remote", salary:700000},
{title:"Python Developer", company:"AI Labs", location:"Bangalore", type:"Full-time", salary:850000},
{title:"Mobile App Developer", company:"AppTech", location:"Delhi", type:"Full-time", salary:780000},
{title:"DevOps Engineer", company:"InfraPro", location:"Mumbai", type:"Full-time", salary:1000000},
{title:"QA Engineer", company:"TestRight", location:"Chennai", type:"Part-time", salary:450000},
{title:"Product Manager", company:"NextGen", location:"Hyderabad", type:"Full-time", salary:1100000},
{title:"Digital Marketer", company:"GrowthHub", location:"Remote", type:"Remote", salary:550000},
{title:"Machine Learning Engineer", company:"AI Solutions", location:"Bangalore", type:"Full-time", salary:1200000},
{title:"Cyber Security Analyst", company:"SecureNet", location:"Pune", type:"Full-time", salary:950000},
{title:"Cloud Engineer", company:"SkyTech", location:"Delhi", type:"Full-time", salary:900000},
{title:"Business Analyst", company:"ConsultPro", location:"Mumbai", type:"Full-time", salary:850000},
{title:"System Administrator", company:"NetSecure", location:"Chennai", type:"Full-time", salary:600000},
{title:"Graphic Designer", company:"CreativeLab", location:"Remote", type:"Remote", salary:400000},
{title:"Angular Developer", company:"WebCore", location:"Hyderabad", type:"Full-time", salary:780000},
{title:"Software Tester", company:"BugFree", location:"Bangalore", type:"Part-time", salary:480000},
{title:"Blockchain Developer", company:"CryptoTech", location:"Remote", type:"Remote", salary:1300000},
{title:"Database Administrator", company:"DataSys", location:"Mumbai", type:"Full-time", salary:880000},
{title:"IT Support Engineer", company:"HelpDesk", location:"Delhi", type:"Full-time", salary:450000},
{title:"Network Engineer", company:"ConnectPro", location:"Chennai", type:"Full-time", salary:700000}
];

const container = document.getElementById("jobsContainer");

function displayJobs(list){
container.innerHTML="";
if(list.length===0){
container.innerHTML="<p>No jobs found</p>";
return;
}

list.forEach(job=>{
const div=document.createElement("div");
div.className="job-card";

div.innerHTML=`
<h3>${job.title}</h3>
<p><strong>Company:</strong> ${job.company}</p>
<p><strong>Location:</strong> ${job.location}</p>
<p><strong>Type:</strong> ${job.type}</p>
<p><strong>Salary:</strong> ₹${job.salary.toLocaleString()}</p>
<button class="apply-btn">Apply</button>
`;

container.appendChild(div);
});
}

function applyFilters(){

let filtered=[...jobs];

const searchValue=document.getElementById("searchInput").value.toLowerCase();
const locationValue=document.getElementById("locationInput").value.toLowerCase();
const typeValue=document.getElementById("typeFilter").value;
const sortValue=document.getElementById("sortFilter").value;

filtered=filtered.filter(job=>{
return(
job.title.toLowerCase().includes(searchValue) &&
job.location.toLowerCase().includes(locationValue) &&
(typeValue==="" || job.type===typeValue)
);
});

if(sortValue==="salaryHigh"){
filtered.sort((a,b)=>b.salary-a.salary);
}
if(sortValue==="salaryLow"){
filtered.sort((a,b)=>a.salary-b.salary);
}
if(sortValue==="title"){
filtered.sort((a,b)=>a.title.localeCompare(b.title));
}

displayJobs(filtered);
}

displayJobs(jobs);
