interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Metto Jackson",
    location: "Kenya",
    goals: [
        "become a skilled full-stack software engineer",
        "Improve my programming skills",
        "Develop practical software solutions",
        "Build my career in ICT and cybersecurity"
    ],
    githubUrl: "https://github.com/mettojackson"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
