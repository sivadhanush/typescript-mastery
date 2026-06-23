// Day 1 Practice - Basics

const id: number = 56789;
const fullname: string = "Siva";
const isLoggedIn: boolean = true;

const marks: number[] = [40, 50, 60];

const userInfo: [string, number, boolean] = ["Siva", 18, true];

function printDetails(name: string, age: number): void {
    console.log(name, age);
}

// Test the function
printDetails(fullname, 18);