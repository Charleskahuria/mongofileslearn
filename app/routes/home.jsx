import { Link } from "react-router";
import { getElectricals } from "../models/electricals";

export function meta() {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function loader() {
  // try {
  //   let electricals = await getElectricals();
  //   console.log({ electricals });
  //   return { electricals };
  // } catch (error) {
  //   console.error("Error fetching electricals:", error);
  //   throw error;
  // }
  let electricals = await getElectricals();
  // adding an id property with a string value to each product
  let modifiedElectricals = electricals.map((product) => ({
    ...product,
    id: product._id.toString(),
  }));
  console.log({ electricals, modifiedElectricals });

  return modifiedElectricals;
}

export default function Home({ loaderData }) {
  console.log({ loaderData });
  return (
    <main className="max-w5xl mx-auto mt-14">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-3xl">hi there welcome to our store</h1>
        <Link to="/products/new" className="bg-green-400 px-2 py-3 rounded-lg">
          create product
        </Link>
      </div>

      <div className="border-2 border-amber-400">
        {loaderData.length === 0 ? (
          <p>No Products</p>
        ) : (
          <ul className="bg-teal-500 text-xl sm:text-2xl md:grid grid-cols-2">
            {loaderData.map((product) => (
              <li key={product.id}>
                <div className="md:grid grid-cols-2 gap-2 border-2 border-red-400">
                  <div>
                    <img
                      src={product.image}
                      alt={`image of ${product.name}`}
                      className="w-full sm:w-4/5 p-10"
                    />
                  </div>
                  <div>
                    <Link to={`/products/${product.name}`}>
                      <h2 className="text-blue-500 mt-2 mb-2.5 font-bold text-2xl">
                        {product.name}
                      </h2>
                    </Link>

                    <p className="text-md font-light text-gray-800">
                      price stats at ksh{product.price}.
                    </p>
                    <p className="text-sm font-light text-gray-600">
                      {product.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* <div>
        <p>item name : {loaderData[0].name}</p>
        <p>
          item description : {loaderData[0].description}
          {loaderData[0].image}
        </p>
      </div> */}
    </main>
  );
}
