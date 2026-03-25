import { client, ObjectId } from "../.server/mongo";

let db = client.db("electricals");
let collection = db.collection("electricals");

export async function getElectricals() {
  return collection.find().toArray();
}
export async function getElectricalByTitle(name) {
  return collection.findOne({ name });
}
export async function createProduct(product) {
  return collection.insertOne(product);
}
export async function updateProduct(oldName, product) {
  return collection.updateOne({ name: oldName }, { $set: product });
}
export async function deleteProduct(id) {
  return collection.deleteOne({
    _id: ObjectId.createFromHexString(id),
  });
}
