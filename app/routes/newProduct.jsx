import { Form, redirect, useNavigate, useNavigation } from "react-router";
import { Input } from "../components/Input";
import { createProduct } from "../models/electricals";

// Handle Post, Put, Patch, Delete requests
export async function action({ request }) {
  // Retrieve submited data
  let formData = await request.formData();
  let name = formData.get("name");
  let price = formData.get("price");
  let description = formData.get("description");
  let image = formData.get("image");

  console.log({ name, price, description, image });
  // store the product data in the db
  let res = await createProduct({ name, price, description, image });
  console.log({ res });

  return redirect(`/products/${name}`);
}
export default function NewProduct() {
  let navigate = useNavigate();
  let navigation = useNavigation();

  console.log({ navigation });

  let isSubmitting = navigation.state === "submitting";

  return (
    <main className="max-w-5xl mx-auto mt-12">
      <button
        onClick={() => navigate(-1)}
        className="border border-gray-200 px-4 py-2 rounded-lg"
      >
        Back
      </button>
      <h1 className="text-2xl font-bolds">create new product</h1>
      <Form method="post" className="gap-2">
        <div>
          <label htmlFor="name">Title</label>
          <Input type="text" name="name" />
        </div>
        <div>
          <label htmlFor="price"> Price</label>
          <Input type="number" name="price" />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <Input type="text" name="description" />
        </div>
        <div>
          <label htmlFor="image">Image link</label>
          <Input type="text" name="image" />
        </div>

        <button type="submit" className="bg-green-400 px-2 py-3 rounded-lg">
          {isSubmitting ? "Creating...." : "Create"}
        </button>
      </Form>
    </main>
  );
}
