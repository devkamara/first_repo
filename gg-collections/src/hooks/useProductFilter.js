import { useState } from "react";

export function useProductFilter(products) {
  const [searchText, setSearchText] = useState("");
  const [selectedCollections, setSelectedCollections] = useState([]);

  function toggleCollection(collectionName) {
    if (selectedCollections.includes(collectionName)) {
      setSelectedCollections(
        selectedCollections.filter((item) => item !== collectionName)
      );
    } else {
      setSelectedCollections([...selectedCollections, collectionName]);
    }
  }

  const filteredProducts = products.filter((bag) => {
    const matchesSearch =
      bag.name.toLowerCase().includes(searchText.toLowerCase()) ||
      bag.description.toLowerCase().includes(searchText.toLowerCase()) ||
      bag.collection.toLowerCase().includes(searchText.toLowerCase());

    const matchesCollection =
      selectedCollections.length === 0 ||
      selectedCollections.includes(bag.collection);

    return matchesSearch && matchesCollection;
  });

  return {
    searchText,
    setSearchText,
    selectedCollections,
    toggleCollection,
    filteredProducts,
  };
}
