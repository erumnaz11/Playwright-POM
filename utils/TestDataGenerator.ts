export class TestDataGenerator {
    static generateEmail(): string {
        const uniqueID = Date.now();
        return `student${uniqueID}@example.com`;
    }
}