const { MongoClient, ObjectId } = require('mongodb');

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = 'task-1-DB';

async function main() {
    try {
        await client.connect();
        console.log("Connected successfully to server");
        const db = client.db(dbName);
        const users = db.collection('users');
        const user1 = await users.insertOne({ name: "Ahmed", age: 25, city: "Cairo" });
        const user2 = await users.insertOne({ name: "Sara", age: 22, city: "Alex" });
        console.log("1. Inserted IDs:", user1.insertedId, user2.insertedId);
        const manyUsers = await users.insertMany([
            { name: "User1", age: 27, city: "Giza" },
            { name: "User2", age: 27, city: "Giza" },
            { name: "User3", age: 27, city: "Giza" },
            { name: "User4", age: 27, city: "Giza" },
            { name: "User5", age: 27, city: "Giza" },
            { name: "User6", age: 30, city: "Cairo" },
            { name: "User7", age: 31, city: "Alex" },
            { name: "User8", age: 32, city: "Suez" },
            { name: "User9", age: 33, city: "Tanta" },
            { name: "User10", age: 34, city: "Mansoura" },
        ]);
        console.log("2. Inserted Count:", manyUsers.insertedCount);

        // search of all names
        const usersAge27 = await users.find({ age: 27 }).toArray();
        console.log("3. Users with age 27:", usersAge27);

        // 3 names
        const first3Users = await users.find({ age: 27 }).limit(3).toArray();
        console.log("4. First 3 users (age 27):", first3Users);

        // search by id
        const singleUser = await users.findOne({ _id: user1.insertedId });
        console.log("5. Find by ID result:", singleUser);

        // count users age = 27
        const count27 = await users.countDocuments({ age: 27 });
        console.log("6. Number of users aged 27:", count27);

        // update user
        const updateOneResult = await users.updateOne(
            { _id: user2.insertedId },
            { 
                $set: { name: "Sara Updated" },
                $inc: { age: 1 } 
            }
        );
        console.log("7. Modified count (updateOne):", updateOneResult.modifiedCount);

        // +5 to all
        const updateManyResult = await users.updateMany({}, { $inc: { age: 5 } });
        console.log("8. Modified count (updateMany):", updateManyResult.modifiedCount);

        // delete user by id
        const deleteOneResult = await users.deleteOne({ _id: user1.insertedId });
        console.log("9. Deleted count (deleteOne):", deleteOneResult.deletedCount);

        // delete all users age = 32
        const deleteManyResult = await users.deleteMany({ age: 32 });
        console.log("10. Deleted count (deleteMany):", deleteManyResult.deletedCount);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

main();