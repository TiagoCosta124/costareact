import Image from "next/image";
import tecnologiasJson from "@/app/data/tecnologias.json";

export default function Page() {
  const tecnologias = JSON.parse(
    JSON.stringify(tecnologiasJson)
  );

  return (
    <>
      <h2>Tecnologias Exploradas</h2>

      <div className="flex flex-wrap gap-4 justify-center">

        {tecnologias.map((tecnologia: {
          title: string;
          image: string;
          description: string;
          rating: number;
        }) => {
          return (
            <div
              key={tecnologia.title}
              className="bg-white text-black p-4 rounded-xl w-60"
            >
              <h2>{tecnologia.title}</h2>

              <Image
                src={tecnologia.image}
                alt={tecnologia.title}
                width={100}
                height={100}
              />

              <p>{tecnologia.description}</p>

              <p>Rating: {tecnologia.rating}</p>
            </div>
          );
        })}

      </div>
    </>
  );
}