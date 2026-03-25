import { Form, redirect, useNavigate } from "react-router";
import { Input } from "../components/Input";
import {
  deleteProduct,
  getElectricalByTitle,
  updateProduct,
} from "../models/electricals";

export async function loader({ params }) {
  // console.log({ params });
  let { title } = params;
  let product = await getElectricalByTitle(title);
  //   console.log({ product });
  let modifiedProduct = {
    ...product,
    id: product._id.toString(),
  };
  return modifiedProduct;
}

export async function action({ request, params }) {
  let oldName = params.title;
  let formData = await request.formData();

  let action = formData.get("_action");
  console.log({ action });
  switch (action) {
    case "update-product": {
      let name = formData.get("name");
      let price = formData.get("price");
      let description = formData.get("description");
      let image = formData.get("image");

      // TODO: only update what has changed

      await updateProduct(oldName, { name, price, description, image });
      return redirect(`/products/${name}`);
    }
    case "delete-product": {
      let id = formData.get("id");
      // console.log({ id });

      await deleteProduct(id);

      return redirect("/");
    }
  }

  return null;
}

export default function EditProduct({ loaderData }) {
  console.log({ loaderData });
  let navigate = useNavigate();
  return (
    <main className="max-w-5xl mx-auto mt-12">
      <button
        onClick={() => navigate(-1)}
        className="border border-gray-200 px-4 py-2 rounded-lg"
      >
        Back
      </button>
      <h1 className="text-2xl font-bolds">Edit product</h1>
      <Form method="post">
        <div className="">
          <label htmlFor="name">Title</label>
          <Input type="text" name="name" defaultValue={loaderData.name} />
        </div>
        <div>
          <label htmlFor="price"> Price</label>
          <Input type="number" name="price" defaultValue={loaderData.price} />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <Input
            type="text"
            name="description"
            defaultValue={loaderData.description}
          />
        </div>
        <div>
          <label htmlFor="image">Image link</label>
          <Input type="text" name="image" defaultValue={loaderData.image} />
        </div>

        <button
          type="submit"
          name="_action"
          value="update-product"
          className="bg-green-400 px-4 py-3 mt-3 hover:bg-green-500 active:scale-[.97] rounded-full"
        >
          Save
        </button>
      </Form>
      <div className="bg-red-100 p-5 m-4 rounded-lg w-full">
        <p className="text-black">This action is irreversable!</p>
        <button
          type="button"
          command="show-modal"
          commandfor="delete-dialog"
          className="bg-red-600 px-2 py-3 mt-3 hover:bg-red-400 active:scale-[.97] rounded-lg"
        >
          Delete Product
        </button>
        <dialog
          id="delete-dialog"
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-3xl"
        >
          <div className="flex justify-end">
            <button
              command="close"
              commandfor="delete-dialog"
              aria-label="close dialog"
              className="hover:bg-white px-2 py-1 rounded-full"
            >
              ❌
            </button>
          </div>
          <h2 className="mt-4">
            Are you sure you want to elete this item. This action is
            irreversable!
          </h2>

          <Form method="post">
            <input type="hidden" name="id" value={loaderData.id} />
            <button
              type="submit"
              name="_action"
              value="delete-product"
              className="bg-red-600 px-2 py-3 mt-3 hover:bg-red-400 active:scale-[.97] rounded-lg"
            >
              Delete Product
            </button>
          </Form>
        </dialog>
      </div>
    </main>
  );
}
