// s
import { Link, useNavigate } from "react-router";
import { getElectricalByTitle } from "../models/electricals";

export async function loader({ params }) {
  // console.log({ params });
  let { title } = params;
  let product = await getElectricalByTitle(title);
  console.log({ product });

  return product;
}

export default function Product({ loaderData }) {
  let navigate = useNavigate();
  return (
    <main className="bg-gray-800 p-5">
      <button
        onClick={() => navigate(-1)}
        className="border border-gray-200 px-4 py-2 rounded-lg"
      >
        Back
      </button>
      <h1 className="m-7 text-2xl sm:text-3xl font-bold text-gray-200">
        This product is a {loaderData.name}.
      </h1>
      <img
        src={loaderData.image}
        alt="an image of a television screen"
        className="w-full sm:w-4/5 p-10"
      />
      <h2 className="text-xl md:text-2xl text-cyan-300">{loaderData.name}</h2>
      <p className="text-sm sm:text-xl text-gray-300">
        {loaderData.description}
      </p>
      <p>
        the ppicing starts at ksh {loaderData.price} and you are guranteed a
        quaity product
      </p>
      <div className="mt-9">
        <Link
          to={`/products/${loaderData.name}/edit`}
          className="bg-green-400 hover:bg-green-400 active:scale-[.97] px-2 py-3 rounded-lg"
        >
          edit product
        </Link>
      </div>
    </main>
  );
}

//CRUD
