function calculateTax(price: number, taxRate: number = 0.1): number {
    const tax = price * taxRate;
    const total = price + tax;
    return total;
}

// This makes calculateTax the DEFAULT export
export default calculateTax;

// NOTE

// DEFAULT EXPORT (what we're doing above):
// - Only ONE per file
// - Import WITHOUT curly braces {}
// - Can rename during import

// NAMED EXPORT (different style):
// - Can have MANY per file  
// - Import WITH curly braces {}
// - Must use exact name (or rename with 'as')