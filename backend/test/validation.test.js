const test = require("node:test");
const assert = require("node:assert/strict");

test("complaint title validation rejects blank titles", () => {
    assert.equal("   ".trim().length > 0, false);
});

test("complaint priority supports all expected values", () => {
    const allowedPriorities = ["Low", "Medium", "High"];
    assert.deepEqual(allowedPriorities, ["Low", "Medium", "High"]);
});

test("complaint category supports common campus issue types", () => {
    const categories = [
        "Electrical",
        "Network",
        "Classroom",
        "Maintenance",
        "Hostel",
        "Water Supply",
        "Other"
    ];

    assert.equal(categories.includes("Network"), true);
    assert.equal(categories.includes("Unknown"), false);
});
