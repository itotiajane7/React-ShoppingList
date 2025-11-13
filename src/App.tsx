import { useState } from "react";
import styles from "./App.module.css";

interface ShoppingListItem {
  name: string;
  quantity: number;
  pricePerQuantity: number;
}

function ShoppingListItemRow({ name, quantity, pricePerQuantity }: ShoppingListItem) {
  return (
    <div className={styles.shoppingListItem}>
      <p>{name}</p>
      <p>{quantity}</p>
      <p>{pricePerQuantity}</p>
      <p>{quantity * pricePerQuantity}</p>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState<number | "">("");
  const [pricePerQuantity, setPricePerQuantity] = useState<number | "">("");
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>([]);
  const [error, setError] = useState("");

  function handleAddItem(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setError("");

    if (!name) {
      setError("Item name is required");
      return;
    }

    if (!quantity || quantity <= 0) {
      setError("Quantity must be greater than 0");
      return;
    }

    if (!pricePerQuantity || pricePerQuantity <= 0) {
      setError("Price must be greater than 0");
      return;
    }

    const newItem: ShoppingListItem = {
      name,
      quantity: Number(quantity),
      pricePerQuantity: Number(pricePerQuantity),
    };

    setShoppingList([...shoppingList, newItem]);

    
    setName("");
    setQuantity("");
    setPricePerQuantity("");
  }

  const grandTotal = shoppingList.reduce(
    (sum, item) => sum + item.quantity * item.pricePerQuantity,
    0
  );

  return (
    <div id={styles.app}>
      <form className={styles.form} onSubmit={handleAddItem}>
        <input
          type="text"
          placeholder="item e.g., wheat flour"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="quantity e.g., 4"
          className={styles.input}
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value === "" ? "" : Number(e.target.value))
          }
        />

        <input
          type="number"
          placeholder="price per quantity e.g., 160"
          className={styles.input}
          value={pricePerQuantity}
          onChange={(e) =>
            setPricePerQuantity(
              e.target.value === "" ? "" : Number(e.target.value)
            )
          }
        />

        <button className={styles.buttonAdd}>Add Item</button>
      </form>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.list}>
        {shoppingList.map((item, index) => (
          <ShoppingListItemRow
            key={index}
            name={item.name}
            quantity={item.quantity}
            pricePerQuantity={item.pricePerQuantity}
          />
        ))}
      </div>

      <h2 className={styles.total}>Grand Total: {grandTotal}</h2>
    </div>
  );
}

export default App;
