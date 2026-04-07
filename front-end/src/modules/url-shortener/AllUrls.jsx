import { useEffect, useState } from "react";

const BASE_URL = "http://localhost:1234/"; // 👈 change here only

export const AllUrls = () => {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const fetchLinks = async () => {
      const res = await fetch(
        `${BASE_URL}links?email=${localStorage.getItem("email")}`
      );
      const data = await res.json();
      setLinks(data.links);
    };

    fetchLinks();
  }, []);

  return (
    <div>
      <h2>My URLs</h2>

      {links.length === 0 ? (
        <p>No links found</p>
      ) : (
        links.map((link) => (
          <div key={link._id}>
            <p><b>Original:</b> {link.bigurl}</p>

            <p>
              <b>Short:</b>{" "}
              <a
                href={`${BASE_URL}small/${link.shortid}`}
                target="_blank"
              >
                {`${BASE_URL}small/${link.shortid}`}
              </a>
            </p>
          </div>
        ))
      )}
    </div>
  );
};