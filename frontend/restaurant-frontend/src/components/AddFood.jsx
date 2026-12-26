
import { useState, useEffect } from "react";
import axios from "axios";

function AddFood({
  onFoodAdded,
  selectedFood,
  onCancelEdit,
  authConfig
}) {

  const [selectedImage, setSelectedImage] = useState(null);
  const [uploading, setUploading] = useState(false);

  const [food, setFood] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    available: true
  });

  useEffect(() => {

    if (selectedFood) {
      setFood({
        name: selectedFood.name,
        description: selectedFood.description,
        price: selectedFood.price,
        category: selectedFood.category,
        imageUrl: selectedFood.imageUrl || "",
        available: selectedFood.available
      });
    } else {
      setFood({
        name: "",
        description: "",
        price: "",
        category: "",
        imageUrl: "",
        available: true
      });
    }

    setSelectedImage(null);

  }, [selectedFood]);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFood({
      ...food,
      [name]: value
    });

  };

  // Upload food image
  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const formData = new FormData();

    formData.append("image", file);

    setUploading(true);

    axios.post(
      "http://localhost:8082/api/food/upload-image",
      formData,
      authConfig
    )
      .then((response) => {

        setFood((previousFood) => ({
          ...previousFood,
          imageUrl: response.data
        }));

        setSelectedImage(file);

        alert("Image uploaded successfully!");

      })
      .catch((error) => {

        console.log("Image upload error:", error);
        alert("Image upload failed!");

      })
      .finally(() => {

        setUploading(false);

      });

  };

  // Add or update food
  const handleSubmit = (e) => {

    e.preventDefault();

    if (food.name.trim().length < 2) {
      alert("Food name must contain at least 2 characters!");
      return;
    }

    if (food.description.trim().length < 5) {
      alert("Food description must contain at least 5 characters!");
      return;
    }

    if (food.category.trim().length < 2) {
      alert("Category must contain at least 2 characters!");
      return;
    }

    if (Number(food.price) <= 0 || food.price === "") {
      alert("Price must be greater than zero!");
      return;
    }

    if (uploading) {
      alert("Please wait until image upload finishes!");
      return;
    }

    const foodData = {
      ...food,
      price: Number(food.price)
    };

    // UPDATE FOOD
    if (selectedFood) {

      const confirmUpdate = window.confirm(
        "Are you sure you want to update this food item?"
      );

      if (!confirmUpdate) {
        return;
      }

      axios.put(
        `http://localhost:8082/api/food/${selectedFood.id}`,
        foodData,
        authConfig
      )
        .then(() => {

          alert("Food updated successfully!");

          onFoodAdded();
          onCancelEdit();

          document.getElementById("menu").scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        })
        .catch((error) => {

          console.log("Error updating food:", error);
          alert("Error updating food!");

        });

    }

    // ADD FOOD
    else {

      const confirmAdd = window.confirm(
        "Are you sure you want to add this food item?"
      );

      if (!confirmAdd) {
        return;
      }

      axios.post(
        "http://localhost:8082/api/food",
        foodData,
        authConfig
      )
        .then(() => {

          alert("Food added successfully!");

          onFoodAdded();

          setFood({
            name: "",
            description: "",
            price: "",
            category: "",
            imageUrl: "",
            available: true
          });

          setSelectedImage(null);

        })
        .catch((error) => {

          console.log("Error adding food:", error);
          alert("Error adding food!");

        });

    }

  };

  // Cancel editing
  const handleCancelEdit = () => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel editing?"
    );

    if (confirmCancel) {
      onCancelEdit();
    }

  };

  return (
    <section className="add-food" id="add-food">

      <h2>
        {selectedFood ? "Update Food" : "Add New Food"}
      </h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={food.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Food Description"
          value={food.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={food.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={food.category}
          onChange={handleChange}
          required
        />

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageUpload}
        />

        {uploading && <p>Uploading image...</p>}

        {food.imageUrl && (
          <div>
            <p>Image uploaded successfully!</p>

            <img
              src={
                food.imageUrl.startsWith("/uploads/")
                  ? `http://localhost:8082${food.imageUrl}`
                  : food.imageUrl
              }
              alt="Food preview"
              style={{
                width: "150px",
                height: "120px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />
          </div>
        )}

        <label>
          <input
            type="checkbox"
            name="available"
            checked={food.available}
            onChange={(e) =>
              setFood({
                ...food,
                available: e.target.checked
              })
            }
          />

          Food Available
        </label>

        <button type="submit" disabled={uploading}>
          {selectedFood ? "Update Food" : "Add Food"}
        </button>

        {selectedFood && (
          <button
            type="button"
            onClick={handleCancelEdit}
          >
            Cancel Edit
          </button>
        )}

      </form>

    </section>
  );
}

export default AddFood;
