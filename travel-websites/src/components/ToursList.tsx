import React, { useEffect, useState } from "react";
import stack from "../contentstackClient";

interface Tour {
  title: string;
  country: string;
  description: string;
}

export default function ToursList({ country }: { country: string }) {
  const [tours, setTours] = useState<Tour[]>([]);

  // Map local images
  const imageMap: Record<string, string> = {
    "Rome City Tour": "/images/tours/rome.jpg",
    "Venice Gondola Ride": "/images/tours/venice.jpg",
    "Eiffel Tower Experience": "/images/tours/eiffel.jpg",
  };

  useEffect(() => {
    const fetchTours = async () => {
      const Query = stack.ContentType("tours").Query();
      Query.where("country", country)
        .toJSON()
        .find()
        .then(([entries]) => {
          setTours(entries as Tour[]);
        });
    };
    fetchTours();
  }, [country]);

  return (
    <div>
      <h2 className="text-xl font-bold">Tours in {country}</h2>
      {tours.length > 0 ? (
        tours.map((tour, idx) => (
          <div key={idx} className="p-4 border-b">
            {imageMap[tour.title] && (
              <img
                src={imageMap[tour.title]}
                alt={tour.title}
                className="w-48 h-32 object-cover mb-2 rounded"
              />
            )}
            <h3 className="font-semibold">{tour.title}</h3>
            <p>{tour.description}</p>
          </div>
        ))
      ) : (
        <p>No tours found.</p>
      )}
    </div>
  );
}
