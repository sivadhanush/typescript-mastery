// 1. Primitive Types
let age: number = 25;
let fullName: string = "Rahul";
let isActive: boolean = true;
let score: number = 99.5;        // number includes integers & floats

// 2. Special Types
let data: any = "anything";      // disables type checking (avoid as much as possible)
let value: unknown;              // safer than 'any' (we'll cover later)
let nothing: null = null;
let notDefined: undefined = undefined;

// 3. void - used for functions that don't return anything
function logMessage(): void {
    console.log("Hello World");
}

// 4. never - for functions that never return (throw error or infinite loop)
function throwError(): never {
    throw new Error("Something went wrong");
}