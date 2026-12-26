
import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// Get correct image URL
const getImageUrl = (imageUrl) => {
  if (!imageUrl) {
    return "/images/biryani.jpg";
  }

  // Handle old localhost upload URLs
  if (imageUrl.startsWith("http://localhost:8082/uploads/")) {
    return imageUrl.replace(
      "http://localhost:8082",
      API_URL
    );
  }

  // Handle relative upload URLs
  if (imageUrl.startsWith("/uploads/")) {
    return API_URL + imageUrl;
  }

  // Handle old localhost static image URLs
  if (imageUrl.startsWith("http://localhost:8082/images/")) {
    return imageUrl.replace(
      "http://localhost:8082/images/",
      "/images/"
    );
  }

  if (imageUrl.startsWith("/images/")) {
    return imageUrl;
  }

  return imageUrl;
};


function Menu({
  foodItems,
  onFoodAdded,
  onEditFood,
  isAdmin,
  authConfig
}) {
  const [viewFood, setViewFood] = useState(null);
  const [searchName, setSearchName] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Close popup when Escape key is pressed
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setViewFood(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Fetch all categories
  useEffect(() => {
    axios.get(API_URL + "/api/food/categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log("Error fetching categories:", error);
      });
  }, []);

  // Search food by name
  const handleSearch = () => {
    if (searchName.trim() === "") {
      handleClear();
      return;
    }

    setSelectedCategory("");
    setAvailableOnly(false);
    setSearchLoading(true);

    axios.get(
  API_URL + "/api/food/search?name=" + encodeURIComponent(searchName)
)
      .then((response) => {
        setSearchResults(response.data);
      })
      .catch((error) => {
        console.log("Error searching food:", error);
        alert("Error searching food!");
      })
      .finally(() => {
        setSearchLoading(false);
      });
  };

  // Filter food by category
  const handleCategoryChange = (e) => {
    const category = e.target.value;

    setSelectedCategory(category);
    setSearchName("");
    setAvailableOnly(false);

    if (category === "") {
      setSearchResults(null);
      return;
    }

    setSearchLoading(true);

   axios.get(
  API_URL + "/api/food/category?category=" + encodeURIComponent(category)
)
      .then((response) => {
        setSearchResults(response.data);
      })
      .catch((error) => {
        console.log("Error filtering category:", error);
        alert("Error filtering category!");
      })
      .finally(() => {
        setSearchLoading(false);
      });
  };

  // Filter available food
  const handleAvailable = (e) => {
    const checked = e.target.checked;

    setAvailableOnly(checked);

    if (checked) {
      setSearchName("");
      setSelectedCategory("");
      setSearchLoading(true);

      axios.get(API_URL + "/api/food/available")
        .then((response) => {
          setSearchResults(response.data);
        })
        .catch((error) => {
          console.log("Error fetching available food:", error);
          alert("Error fetching available food!");
        })
        .finally(() => {
          setSearchLoading(false);
        });
    } else {
      setSearchResults(null);
    }
  };

  // Clear all filters
  const handleClear = () => {
    setSearchName("");
    setSelectedCategory("");
    setAvailableOnly(false);
    setSearchResults(null);
    setSearchLoading(false);
  };

  // Delete food
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food item?"
    );

    if (confirmDelete) {
      axios.delete(
  API_URL + "/api/food/" + id,
  authConfig
)
        .then(() => {
          alert("Food deleted successfully!");

          handleClear();
          onFoodAdded();
        })
        .catch((error) => {
          console.log("Error deleting food:", error);
          alert("Error deleting food!");
        });
    }
  };

  // Display filtered food or all food
  const displayedFood = searchResults !== null
    ? searchResults
    : foodItems;

  return (
    <section id="menu" className="menu">
      <h2>Our Menu</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search food by name..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <button onClick={handleSearch} disabled={searchLoading}>
          Search
        </button>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          <option value="">All Categories</option>

          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button onClick={handleClear}>
          Clear
        </button>
      </div>

      <div className="available-filter">
        <label>
          <input
            type="checkbox"
            checked={availableOnly}
            onChange={handleAvailable}
          />
          Available Only
        </label>
      </div>

      <div className="menu-container">
        {searchLoading ? (
          <p className="loading">
            Searching delicious food...
          </p>
        ) : displayedFood.length === 0 ? (
          <p>No food items found.</p>
        ) : (
          displayedFood.map((item) => (
            <div className="menu-card" key={item.id}>
              <img
                src={getImageUrl(item.imageUrl)}
                alt={item.name}
              />

              <h3>{item.name}</h3>

              <p>{item.description}</p>

              <h4>₹{item.price}</h4>

              <span>{item.category}</span>

              <p className={
                item.available ? "available" : "not-available"
              }>
                {item.available ? "Available" : "Not Available"}
              </p>

              <button
                onClick={() => setViewFood(item)}
                className="view-btn"
              >
                View Details
              </button>

              {isAdmin && (
                <>
                  <button
                    onClick={() => {
                      onEditFood(item);

                      document.getElementById("add-food").scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                      });
                    }}
                    className="edit-btn"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>

      {/* View Food Details Popup */}
      {viewFood && (
        <div
          className="food-modal"
          onClick={() => setViewFood(null)}
        >
          <div
            className="food-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-modal"
              onClick={() => setViewFood(null)}
            >
              ×
            </button>

            <img
              src={getImageUrl(viewFood.imageUrl)}
              alt={viewFood.name}
            />

            <h2>{viewFood.name}</h2>

            <p>{viewFood.description}</p>

            <h3>Price: ₹{viewFood.price}</h3>

            <p>Category: {viewFood.category}</p>

            <p className={
              viewFood.available ? "available" : "not-available"
            }>
              {viewFood.available ? "Available" : "Not Available"}
            </p>

            <button onClick={() => setViewFood(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
export default Menu;