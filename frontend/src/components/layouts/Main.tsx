import {
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { getDogImage } from "../../api/dogs";
import Button from "../primitives/Button";
import { useEffect, useRef, useState } from "react";

type DogResponse = {
  message: string;
  success: string;
};
const useRandomizer = () => {
  const queryClient = useQueryClient();
  const [history, setHistory] = useState<string[]>([]);
  // useRef<string[]>([]);
  const query = useQuery<DogResponse>({
    queryKey: ["dog"],
    queryFn: getDogImage,
    refetchOnMount: true,
  });

  const overrideCurrentImage = (img: string) => {
    queryClient.setQueryData(["dog"], { message: img });
  };

  useEffect(() => {
    if (!query.data) return;
    if (!history.some((x) => x === query.data.message)) {
      setHistory((x) => {
        const newState = [...x, query.data.message];
        if (newState.length > 9) {
          newState.shift();
        }
        console.log(newState);
        return newState;
      });
    }
  }, [query.data]);

  return {
    image: query.data?.message,
    history,
    query,
    overrideCurrentImage,
  };
};

const Randomizer = () => {
  const { image, query } = useRandomizer();
  return (
    <div className="w-10/12 md:w-[600px] px-10 py-5 border border-gray-300 border-solid flex align-center flex-col rounded-md ">
      <h1 className="font-medium text-3xl text-center rounded-md">
        Dog Randomizer
      </h1>
      <div className="w-full h-96 flex justify-center my-4">
        {query.isFetching || !image ? (
          <div className="animate-pulse w-full h-full rounded-md bg-blue-600"></div>
        ) : (
          <img src={image} className="w-full object-cover object-top" />
        )}
      </div>
      <Button variant="secondary" onClick={() => query.refetch()}>
        Randomize!
      </Button>
    </div>
  );
};

const History = () => {
  const { history, overrideCurrentImage, image } = useRandomizer();

  return (
    <div className="w-10/12 md:w-[600px] border border-gray-300 border-solid flex align-center flex-col pb-8 pt-4 rounded-md ">
      <h2 className="font-medium text-3xl text-center rounded-md">
        Dog History
      </h2>
      <div className="flex flex-wrap gap-8 flex-row justify-center mt-8">
        {history.length
          ? history.map((x) => {
              const isActive = image === x;
              return (
                <div
                  key={x}
                  className={`aspect-square w-32 relative transition-all ${isActive ? "border-2 border-green-300" : ""} `}
                  onClick={() => overrideCurrentImage(x)}
                >
                  <img src={x} className="w-full h-full object-cover" />
                  {isActive ? (
                    <div className="w-full h-full absolute bg-linear-120 from-sky-200 to-[#ddddff44] top-0 z-20 "></div>
                  ) : null}
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
};

const Main = () => {
  return (
    <div className="flex flex-col md:flex-row items-stretch justify-center py-20 gap-4 px-2 md:px-8">
      <Randomizer />
      <History />
    </div>
  );
};

export default Main;
