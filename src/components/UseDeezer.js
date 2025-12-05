import { useEffect, useState } from "react";

export default function useDeezer(search = "eminem") {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${search}`)
      .then(res => res.json())
      .then(json => setData(json.data || []));
  }, [search]);

  return data;
}
